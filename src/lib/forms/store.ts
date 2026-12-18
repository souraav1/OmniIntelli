import crypto from "node:crypto";
import path from "node:path";
import nodemailer from "nodemailer";
import { getFormDefinition, type FormNumber } from "@/lib/forms/config";
import type { Locale } from "@/lib/cms/types";
import {
  deleteBinaryStore,
  isUsingNetlifyBlobs,
  readJsonStore,
  writeBinaryStore,
  writeJsonStore,
  type LogicalStore,
} from "@/lib/storage";

const CRM_KEY = "crm-leads.json";
const HR_KEY = "hr-vault.json";
const MAIL_LOG_KEY = "inbox-dispatches.json";

export interface UploadedAttachment {
  fieldName: string;
  originalName: string;
  storedFileName: string;
  sizeBytes: number;
  mimeType: string;
  isolatedVault: boolean;
}

export interface CrmSubmissionRecord {
  id: string;
  createdAt: string;
  locale: Locale;
  formNumber: FormNumber;
  formName: string;
  department: string;
  inboxEmail: string;
  industryTag: string;
  shared: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    organisation: string;
    country: string;
    gdprConsent: boolean;
    newsletterOptIn: boolean;
  };
  fields: Record<string, string | string[]>;
  attachments: UploadedAttachment[];
  confirmationPromiseDays: 1 | 2;
  status: "new" | "in_review" | "responded";
}

export interface HrVaultSubmissionRecord {
  id: string;
  createdAt: string;
  locale: Locale;
  formNumber: 11 | 12;
  formName: string;
  inboxEmail: string;
  applicant: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    organisation: string;
    country: string;
    gdprConsent: boolean;
    newsletterOptIn: boolean;
    extendedRetentionConsent: boolean;
  };
  fields: Record<string, string | string[]>;
  attachments: UploadedAttachment[];
  autoDeleteAt: string | null;
  retentionPolicyNote: string;
  status: "new" | "screening" | "archived";
}

export interface DispatchLogRecord {
  id: string;
  createdAt: string;
  submissionId: string;
  direction: "department_inbox" | "applicant_confirmation";
  to: string;
  subject: string;
  bodyPreview: string;
  transport: "smtp" | "local_queue";
}

async function readArrayStore<T>(
  store: LogicalStore,
  key: string
): Promise<T[]> {
  const data = await readJsonStore<T[]>(store, key);
  return Array.isArray(data) ? data : [];
}

export async function saveUploadedFile(
  file: File,
  fieldName: string,
  isHrIsolated: boolean
): Promise<UploadedAttachment> {
  const isServerless =
    process.env.NETLIFY === "true" || isUsingNetlifyBlobs();
  const maxBytes = isServerless ? 4.5 * 1024 * 1024 : 10 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error(
      `Attachment "${file.name}" exceeds ${isServerless ? "4.5 MB" : "10 MB"} limit.`
    );
  }
  const safeExt = path.extname(file.name).replace(/[^a-zA-Z0-9.]/g, "");
  const storedFileName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${safeExt}`;
  const targetStore: LogicalStore = isHrIsolated ? "hr" : "crm";
  const bytes = new Uint8Array(await file.arrayBuffer());
  await writeBinaryStore(targetStore, `attachments/${storedFileName}`, bytes, {
    originalName: file.name,
    mimeType: file.type || "application/octet-stream",
  });

  return {
    fieldName,
    originalName: file.name,
    storedFileName,
    sizeBytes: file.size,
    mimeType: file.type || "application/octet-stream",
    isolatedVault: isHrIsolated,
  };
}

type MailTransporter = ReturnType<typeof nodemailer.createTransport>;

async function deliverEmailItem(
  transporter: MailTransporter | null,
  params: {
    submissionId: string;
    direction: "department_inbox" | "applicant_confirmation";
    to: string;
    subject: string;
    body: string;
  }
): Promise<DispatchLogRecord> {
  let transport: "smtp" | "local_queue" = "local_queue";

  if (transporter) {
    try {
      await transporter.sendMail({
        from:
          process.env.SMTP_FROM ||
          "OmniIntelli Website <no-reply@omniintelli.ai>",
        to: params.to,
        subject: params.subject,
        text: params.body,
      });
      transport = "smtp";
    } catch {
      transport = "local_queue";
    }
  }

  return {
    id: `mail-${crypto.randomUUID().slice(0, 8)}`,
    createdAt: new Date().toISOString(),
    submissionId: params.submissionId,
    direction: params.direction,
    to: params.to,
    subject: params.subject,
    bodyPreview: params.body,
    transport,
  };
}

async function dispatchEmailBatch(
  messages: {
    submissionId: string;
    direction: "department_inbox" | "applicant_confirmation";
    to: string;
    subject: string;
    body: string;
  }[]
): Promise<DispatchLogRecord[]> {
  const transporter =
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
      ? nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || "587"),
          secure: process.env.SMTP_SECURE === "true",
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        })
      : null;

  const [entries, existing] = await Promise.all([
    Promise.all(messages.map((msg) => deliverEmailItem(transporter, msg))),
    readArrayStore<DispatchLogRecord>("crm", MAIL_LOG_KEY),
  ]);

  await writeJsonStore(
    "crm",
    MAIL_LOG_KEY,
    [...entries.slice().reverse(), ...existing].slice(0, 200)
  );
  return entries;
}

export async function recordFormSubmission(input: {
  formNumber: FormNumber;
  locale: Locale;
  shared: CrmSubmissionRecord["shared"] & { extendedRetentionConsent?: boolean };
  fields: Record<string, string | string[]>;
  attachments: UploadedAttachment[];
}) {
  const def = getFormDefinition(input.formNumber);
  const now = new Date();
  const id = `OI-${def.formNumber}-${now.getUTCFullYear()}${String(
    now.getUTCMonth() + 1
  ).padStart(2, "0")}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;

  const industryTag =
    (typeof input.fields.industry === "string" && input.fields.industry) ||
    (typeof input.fields.topic === "string" && input.fields.topic) ||
    def.department;

  const replyText =
    input.locale === "de"
      ? def.replyTimeDays === 1
        ? "Unser Produktsupport antwortet innerhalb eines Arbeitstages."
        : "Unser Team antwortet innerhalb von zwei Arbeitstagen."
      : def.replyTimeDays === 1
        ? "Our product support team will reply within one working day."
        : "The right team will reply within two working days.";

  const confirmationMessage = {
    submissionId: id,
    direction: "applicant_confirmation" as const,
    to: input.shared.email,
    subject:
      input.locale === "de"
        ? `Bestätigung Ihrer Anfrage bei OmniIntelli (${id})`
        : `Confirmation of your OmniIntelli enquiry (${id})`,
    body:
      input.locale === "de"
        ? `Guten Tag ${input.shared.firstName},\n\nvielen Dank für Ihre Übermittlung (${def.title.de}, Referenz ${id}). ${replyText}\n\nMit freundlichen Grüßen\nOmniIntelli`
        : `Hello ${input.shared.firstName},\n\nThank you for contacting OmniIntelli (${def.title.en}, reference ${id}). ${replyText}\n\nBest regards,\nOmniIntelli`,
  };

  let departmentMessage: {
    submissionId: string;
    direction: "department_inbox";
    to: string;
    subject: string;
    body: string;
  };
  let persistVaultPromise: Promise<void>;

  if (def.isHrIsolated && (def.formNumber === 11 || def.formNumber === 12)) {
    const extendedConsent = Boolean(input.shared.extendedRetentionConsent);
    const deleteAt = extendedConsent
      ? null
      : new Date(now.getTime() + 183 * 24 * 60 * 60 * 1000).toISOString();

    const hrRecord: HrVaultSubmissionRecord = {
      id,
      createdAt: now.toISOString(),
      locale: input.locale,
      formNumber: def.formNumber,
      formName: def.title.en,
      inboxEmail: def.inboxEmail,
      applicant: {
        firstName: input.shared.firstName,
        lastName: input.shared.lastName,
        email: input.shared.email,
        phone: input.shared.phone,
        organisation: input.shared.organisation,
        country: input.shared.country,
        gdprConsent: input.shared.gdprConsent,
        newsletterOptIn: input.shared.newsletterOptIn,
        extendedRetentionConsent: extendedConsent,
      },
      fields: input.fields,
      attachments: input.attachments,
      autoDeleteAt: deleteAt,
      retentionPolicyNote: extendedConsent
        ? "Applicant consented to extended HR retention beyond 6 months."
        : "Scheduled for automatic deletion 6 months after submission.",
      status: "new",
    };

    persistVaultPromise = readArrayStore<HrVaultSubmissionRecord>("hr", HR_KEY).then(
      (existingHr) => writeJsonStore("hr", HR_KEY, [hrRecord, ...existingHr])
    );

    departmentMessage = {
      submissionId: id,
      direction: "department_inbox",
      to: def.inboxEmail,
      subject: `[HR Vault | Form ${def.formNumber}] ${def.title.en} — ${input.shared.firstName} ${input.shared.lastName} (${id})`,
      body: `Isolated HR / Recruitment submission ${id}\nInbox: ${def.inboxEmail}\nApplicant: ${input.shared.firstName} ${input.shared.lastName} <${input.shared.email}>\nRetention: ${hrRecord.retentionPolicyNote}\nAttachments stored in isolated HR vault: ${input.attachments.length}`,
    };
  } else {
    const crmRecord: CrmSubmissionRecord = {
      id,
      createdAt: now.toISOString(),
      locale: input.locale,
      formNumber: def.formNumber,
      formName: def.title.en,
      department: def.department,
      inboxEmail: def.inboxEmail,
      industryTag,
      shared: {
        firstName: input.shared.firstName,
        lastName: input.shared.lastName,
        email: input.shared.email,
        phone: input.shared.phone,
        organisation: input.shared.organisation,
        country: input.shared.country,
        gdprConsent: input.shared.gdprConsent,
        newsletterOptIn: input.shared.newsletterOptIn,
      },
      fields: input.fields,
      attachments: input.attachments,
      confirmationPromiseDays: def.replyTimeDays,
      status: "new",
    };

    persistVaultPromise = readArrayStore<CrmSubmissionRecord>("crm", CRM_KEY).then(
      (existingCrm) => writeJsonStore("crm", CRM_KEY, [crmRecord, ...existingCrm])
    );

    departmentMessage = {
      submissionId: id,
      direction: "department_inbox",
      to: def.inboxEmail,
      subject: `[CRM | Form ${def.formNumber} | ${def.department}] ${def.title.en} (${id})`,
      body: `Department: ${def.department}\nIndustry / Tag: ${industryTag}\nFrom: ${input.shared.firstName} ${input.shared.lastName} <${input.shared.email}> (${input.shared.organisation || "No organisation"}, ${input.shared.country})\nFields: ${JSON.stringify(input.fields, null, 2)}`,
    };
  }

  const [, dispatchEntries] = await Promise.all([
    persistVaultPromise,
    dispatchEmailBatch([departmentMessage, confirmationMessage]),
  ]);

  return {
    id,
    formNumber: def.formNumber,
    department: def.department,
    inboxEmail: def.inboxEmail,
    replyTimeDays: def.replyTimeDays,
    isHrIsolated: def.isHrIsolated,
    confirmationId: dispatchEntries[1].id,
  };
}

export async function getCrmSubmissions(): Promise<CrmSubmissionRecord[]> {
  return readArrayStore<CrmSubmissionRecord>("crm", CRM_KEY);
}

export async function getHrVaultSubmissions(): Promise<
  HrVaultSubmissionRecord[]
> {
  return readArrayStore<HrVaultSubmissionRecord>("hr", HR_KEY);
}

export async function getInboxDispatches(): Promise<DispatchLogRecord[]> {
  return readArrayStore<DispatchLogRecord>("crm", MAIL_LOG_KEY);
}

export async function purgeExpiredHrSubmissions(): Promise<{
  purgedCount: number;
  remainingCount: number;
}> {
  const existing = await readArrayStore<HrVaultSubmissionRecord>("hr", HR_KEY);
  const nowMs = Date.now();
  const kept: HrVaultSubmissionRecord[] = [];
  let purgedCount = 0;

  for (const record of existing) {
    if (record.autoDeleteAt && Date.parse(record.autoDeleteAt) <= nowMs) {
      purgedCount += 1;
      for (const att of record.attachments) {
        await deleteBinaryStore("hr", `attachments/${att.storedFileName}`);
      }
    } else {
      kept.push(record);
    }
  }

  if (purgedCount > 0) {
    await writeJsonStore("hr", HR_KEY, kept);
  }
  return { purgedCount, remainingCount: kept.length };
}

export async function updateCrmSubmissionStatus(
  id: string,
  status: CrmSubmissionRecord["status"]
): Promise<boolean> {
  const existing = await readArrayStore<CrmSubmissionRecord>("crm", CRM_KEY);
  const idx = existing.findIndex((r) => r.id === id);
  if (idx === -1) return false;
  existing[idx] = { ...existing[idx], status };
  await writeJsonStore("crm", CRM_KEY, existing);
  return true;
}

export async function updateHrSubmissionStatus(
  id: string,
  status: HrVaultSubmissionRecord["status"]
): Promise<boolean> {
  const existing = await readArrayStore<HrVaultSubmissionRecord>("hr", HR_KEY);
  const idx = existing.findIndex((r) => r.id === id);
  if (idx === -1) return false;
  existing[idx] = { ...existing[idx], status };
  await writeJsonStore("hr", HR_KEY, existing);
  return true;
}

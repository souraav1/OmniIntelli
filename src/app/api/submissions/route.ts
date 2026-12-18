import { NextResponse } from "next/server";
import { FORM_DEFINITIONS, type FormNumber } from "@/lib/forms/config";
import {
  recordFormSubmission,
  saveUploadedFile,
  type UploadedAttachment,
} from "@/lib/forms/store";
import { normalizeLocale } from "@/lib/i18n";

const ALLOWED_FORMS = new Set<FormNumber>([1, 2, 3, 4, 5, 6, 7, 10, 11, 12]);

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    // Spam honeypot check
    const hp = String(formData.get("website_url_hp") || "").trim();
    if (hp.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Spam check triggered." },
        { status: 400 }
      );
    }

    // Privacy-friendly math challenge verification
    const challengeA = Number(formData.get("_challengeA"));
    const challengeB = Number(formData.get("_challengeB"));
    const challengeAnswer = Number(
      String(formData.get("spamChallenge") || "").trim()
    );
    if (
      !Number.isFinite(challengeA) ||
      !Number.isFinite(challengeB) ||
      challengeAnswer !== challengeA + challengeB
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please answer the anti-spam verification question correctly.",
        },
        { status: 400 }
      );
    }

    const rawFormNumber = Number(formData.get("formNumber")) as FormNumber;
    if (!ALLOWED_FORMS.has(rawFormNumber)) {
      return NextResponse.json(
        { ok: false, error: "Unsupported form identifier." },
        { status: 400 }
      );
    }

    const def = FORM_DEFINITIONS[rawFormNumber];
    const locale = normalizeLocale(String(formData.get("locale") || "en"));

    const firstName = String(formData.get("firstName") || "").trim();
    const lastName = String(formData.get("lastName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const organisation = String(formData.get("organisation") || "").trim();
    const country = String(formData.get("country") || "").trim();
    const gdprConsent = formData.get("gdprConsent") === "true";
    const newsletterOptIn = formData.get("newsletterOptIn") === "true";
    const extendedRetentionConsent =
      formData.get("extendedRetentionConsent") === "true";

    if (!firstName || !lastName || !email || !country) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required contact fields." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!gdprConsent) {
      return NextResponse.json(
        { ok: false, error: "GDPR consent is required to submit this form." },
        { status: 400 }
      );
    }

    const extraValues: Record<string, string | string[]> = {};
    const attachments: UploadedAttachment[] = [];

    for (const field of def.extraFields) {
      if (field.type === "file") {
        const entry = formData.get(field.name);
        if (entry instanceof File && entry.size > 0) {
          const saved = await saveUploadedFile(
            entry,
            field.name,
            def.isHrIsolated
          );
          attachments.push(saved);
          extraValues[field.name] = saved.originalName;
        } else if (field.required) {
          return NextResponse.json(
            {
              ok: false,
              error: `Required file missing: ${field.label[locale]}`,
            },
            { status: 400 }
          );
        }
      } else if (field.type === "multiselect") {
        const values = formData
          .getAll(field.name)
          .map((v) => String(v).trim())
          .filter(Boolean);
        if (field.required && values.length === 0) {
          return NextResponse.json(
            {
              ok: false,
              error: `Please select at least one option for ${field.label[locale]}.`,
            },
            { status: 400 }
          );
        }
        extraValues[field.name] = values;
      } else {
        const val = String(formData.get(field.name) || "").trim();
        if (field.required && !val) {
          return NextResponse.json(
            {
              ok: false,
              error: `Required field missing: ${field.label[locale]}.`,
            },
            { status: 400 }
          );
        }
        extraValues[field.name] = val;
      }
    }

    const result = await recordFormSubmission({
      formNumber: rawFormNumber,
      locale,
      shared: {
        firstName,
        lastName,
        email,
        phone,
        organisation,
        country,
        gdprConsent,
        newsletterOptIn,
        extendedRetentionConsent,
      },
      fields: extraValues,
      attachments,
    });

    return NextResponse.json({
      ok: true,
      submission: result,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to submit enquiry.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}

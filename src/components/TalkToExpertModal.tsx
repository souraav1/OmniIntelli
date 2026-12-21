"use client";

import React, { useEffect } from "react";
import { MessageSquare, X } from "lucide-react";
import { SmartForm } from "@/components/SmartForm";
import { useSiteContext } from "@/components/SiteContext";
import { getUiDictionary } from "@/lib/i18n";

export function TalkToExpertWidget() {
  const {
    locale,
    expertModalOpen,
    expertTopicPrefill,
    openExpertModal,
    closeExpertModal,
  } = useSiteContext();
  const dict = getUiDictionary(locale);

  useEffect(() => {
    if (!expertModalOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeExpertModal();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expertModalOpen, closeExpertModal]);

  return (
    <>
      {/* Persistent floating Talk to an expert button on every page */}
      <button
        type="button"
        onClick={() => openExpertModal()}
        aria-label={dict.talkToExpertAria}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#94a8d1]/50 bg-[#192f59] px-4 py-3 text-sm font-semibold text-white shadow-xl hover:bg-[#005eab] hover:border-[#005eab] transition-colors cursor-pointer"
      >
        <MessageSquare className="h-4 w-4 text-[#94a8d1]" aria-hidden="true" />
        <span>{dict.talkToExpert}</span>
      </button>

      {/* General Enquiry Modal (Form 1) */}
      {expertModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#192f59]/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="talk-to-expert-title"
        >
          <div className="w-full max-w-2xl rounded border border-[#e6e6e6] bg-white p-6 sm:p-8 text-[#192f59] shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#005eab]">
                  OmniIntelli Front Desk · info@omniintelli.ai
                </p>
                <h2
                  id="talk-to-expert-title"
                  className="font-display text-2xl font-bold text-[#192f59]"
                >
                  {dict.talkToExpert}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeExpertModal}
                aria-label={dict.cookies.close}
                className="rounded-sm p-2 text-[#3e3e3e] hover:bg-[#f3f3f3] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <SmartForm
              formNumber={1}
              locale={locale}
              compact
              prefill={
                expertTopicPrefill ? { topic: expertTopicPrefill } : undefined
              }
            />
          </div>
        </div>
      )}
    </>
  );
}

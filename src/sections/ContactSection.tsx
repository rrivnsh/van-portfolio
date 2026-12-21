import { useState } from "react";
import { contactData, socialLinks } from "@/config";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, FileDown, Copy, Check, Send } from "lucide-react";
import { useJakartaTime } from "@/hooks";
import { ActionButton } from "@/components/ActionButton";

import cvEn from "@/assets/cv/CV_M Rivan Sahronie.pdf";
import cvId from "@/assets/cv/CV_Muhamad Rivan Sahronie.pdf";

export const ContactSection = () => {
  const { t, i18n } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [selectedIntent, setSelectedIntent] = useState<string>("fulltime");
  const jakartaTime = useJakartaTime();

  const cvUrl = i18n.language === "en" ? cvEn : cvId;
  const cvFileName =
    i18n.language === "en"
      ? "CV_M_Rivan_Sahronie.pdf"
      : "CV_Muhamad_Rivan_Sahronie.pdf";

  const intents = [
    {
      id: "fulltime",
      label: t("contact.intent_fulltime_label", "Job / Full-Time Role"),
      subject: t(
        "contact.intent_fulltime_subject",
        "Web Development / IT Role Opportunity"
      ),
      body: t(
        "contact.intent_fulltime_body",
        "Hi Rivan, I reviewed your portfolio and CV and would like to discuss a role opportunity with our team."
      ),
    },
    {
      id: "project",
      label: t("contact.intent_project_label", "Web Development Project"),
      subject: t(
        "contact.intent_project_subject",
        "Web Development Project Inquiry"
      ),
      body: t(
        "contact.intent_project_body",
        "Hi Rivan, we are looking for help with a web development project and would like to share the scope with you."
      ),
    },
    {
      id: "chat",
      label: t("contact.intent_chat_label", "General Contact"),
      subject: t(
        "contact.intent_chat_subject",
        "Hello Rivan - Connecting from your portfolio"
      ),
      body: t(
        "contact.intent_chat_body",
        "Hi Rivan, I came across your portfolio and wanted to connect regarding your web development work."
      ),
    },
  ];

  const currentIntent =
    intents.find((i) => i.id === selectedIntent) || intents[0];

  const mailtoHref = `mailto:${contactData.email}?subject=${encodeURIComponent(
    currentIntent.subject
  )}&body=${encodeURIComponent(currentIntent.body)}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="w-full space-y-10 scroll-mt-28 pt-12 border-t border-(--color-hairline)"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="font-display text-4xl sm:text-6xl font-normal text-(--color-fg) leading-tight">
          {t("contact.heading_line1", "Get in Touch")}
        </h2>

        <p className="max-w-md text-sm sm:text-base text-(--color-muted) leading-relaxed">
          {t(
            "contact.heading_line2",
            "Open to web development roles, IT Support opportunities, and web project inquiries."
          )}
        </p>
      </div>

      {/* Contact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Email Draft Composer */}
        <div className="lg:col-span-7 rounded-2xl bg-(--color-surface) p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-mono text-(--color-subtle) block">
              {t("contact.step1_title", "01 · Select Inquiry Topic")}
            </span>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Inquiry topic"
            >
              {intents.map((intent) => {
                const isSelected = selectedIntent === intent.id;
                return (
                  <button
                    key={intent.id}
                    type="button"
                    onClick={() => setSelectedIntent(intent.id)}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-2.5 rounded-lg text-xs font-mono transition-colors min-h-[44px] ${
                      isSelected
                        ? "bg-(--color-primary-bg) text-(--color-primary-fg) font-semibold"
                        : "bg-(--color-chip) text-(--color-body) hover:text-(--color-fg) hover:bg-(--color-chip-hover)"
                    }`}
                  >
                    {intent.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-(--color-surface-raised) space-y-2">
            <p className="text-xs font-mono text-(--color-accent-emerald) font-medium">
              {currentIntent.subject}
            </p>
            <p className="font-mono text-xs sm:text-sm text-(--color-body) leading-relaxed">
              &ldquo;{currentIntent.body}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <ActionButton
              as="a"
              href={mailtoHref}
              variant="primary"
              className="w-full sm:w-auto"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{t("contact.launch_mail", "Open Email Client")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </ActionButton>

            <ActionButton
              variant="secondary"
              onClick={handleCopyEmail}
              className="w-full sm:w-auto font-mono text-xs"
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check
                    className="w-4 h-4 text-(--color-accent-emerald)"
                    aria-hidden="true"
                  />
                  <span className="text-(--color-accent-emerald) font-medium">
                    {t("contact.copied", "Email Copied")}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-(--color-muted)" aria-hidden="true" />
                  <span>{t("contact.copy_email", "Copy Email")}</span>
                </>
              )}
            </ActionButton>

            <ActionButton
              as="a"
              href={cvUrl}
              download={cvFileName}
              variant="ghost"
              className="w-full sm:w-auto font-mono text-xs"
            >
              <FileDown
                className="w-4 h-4 text-(--color-accent-emerald)"
                aria-hidden="true"
              />
              <span>
                {t("hero.cta_cv", "Download CV")} ({i18n.language.toUpperCase()})
              </span>
            </ActionButton>
          </div>
        </div>

        {/* Right: Single Unified Contact Info Panel */}
        <div className="lg:col-span-5 rounded-2xl bg-(--color-surface) p-6 sm:p-8 divide-y divide-(--color-hairline)">
          <div className="pb-5 space-y-1.5">
            <span className="text-xs font-mono text-(--color-subtle) block">
              {t("contact.direct_email", "Direct Email")}
            </span>
            <a
              href={`mailto:${contactData.email}`}
              className="font-mono text-sm sm:text-base font-medium text-(--color-fg) hover:text-(--color-accent-emerald) transition-colors block break-all"
            >
              {contactData.email}
            </a>
            <span className="text-xs font-mono text-(--color-subtle) block">
              {t("contact.response_guarantee", "Usually replies within 24 hours")}
            </span>
          </div>

          <div className="py-5 space-y-3 text-xs font-mono">
            <div className="flex items-center justify-between">
              <span className="text-(--color-subtle)">
                {t("contact.base_location", "Location")}
              </span>
              <span className="text-(--color-fg)">
                {t("hero.location", "Bandung, West Java")}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-(--color-subtle)">
                {t("contact.local_time", "Local Time")}
              </span>
              <span className="text-(--color-fg) tabular-nums">
                {jakartaTime || "14:30"} WIB
              </span>
            </div>
          </div>

          <div className="pt-5 space-y-2">
            <span className="text-xs font-mono text-(--color-subtle) block pb-1">
              {t("contact.professional_profiles", "Profiles")}
            </span>
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2.5 px-3 -mx-3 rounded-lg hover:bg-(--color-chip) text-xs font-mono text-(--color-body) hover:text-(--color-fg) transition-colors min-h-[44px]"
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-(--color-subtle)" aria-hidden="true">
                    {link.icon}
                  </span>
                  <span>{link.label}</span>
                </span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-(--color-subtle)"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

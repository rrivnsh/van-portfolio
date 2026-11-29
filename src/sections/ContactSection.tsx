import { useState } from "react";
import { contactData, socialLinks } from "@/config";
import { useTranslation } from "react-i18next";
import {
  ArrowUpRight,
  FileDown,
  Copy,
  Check,
  Send,
  Sparkles,
  MapPin,
  Clock,
  MessageSquare,
  Terminal,
} from "lucide-react";
import { useJakartaTime } from "@/hooks";
import { FadeContent, StarBorder } from "@/components/bits";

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
      label: t("contact.intent_fulltime_label", "Full-Time Engineering Role"),
      subject: t("contact.intent_fulltime_subject", "Inquiry: Software Engineering Opportunity"),
      body: t("contact.intent_fulltime_body", "Hi Rivan, I came across your portfolio and would like to discuss an engineering role with our team."),
    },
    {
      id: "architecture",
      label: t("contact.intent_project_label", "Web Development Project"),
      subject: t("contact.intent_project_subject", "Project Inquiry: Web Development"),
      body: t("contact.intent_project_body", "Hi Rivan, we are looking for a developer to help build a responsive web application."),
    },
    {
      id: "collaboration",
      label: t("contact.intent_chat_label", "Open Collaboration & Chat"),
      subject: t("contact.intent_chat_subject", "Hello from your portfolio"),
      body: t("contact.intent_chat_body", "Hi Rivan, wanted to connect regarding your recent software engineering work."),
    },
  ];

  const currentIntent = intents.find((i) => i.id === selectedIntent) || intents[0];

  const mailtoHref = `mailto:${contactData.email}?subject=${encodeURIComponent(
    currentIntent.subject
  )}&body=${encodeURIComponent(currentIntent.body)}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section-cv w-full space-y-12 sm:space-y-16 scroll-mt-28 relative">
      {/* Header Deck */}
      <FadeContent effect="fade" duration={0.6} trigger="mount">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-mono tracking-wider font-semibold">
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>{t("contact.label", "START A CONVERSATION")}</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-white tracking-normal">
              {t("contact.heading_line1", "Have an idea or project in mind?")}
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--color-surface-raised) text-xs font-mono text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{t("contact.response_badge", "Quick Response within 24 Hours")}</span>
          </div>
        </div>
      </FadeContent>

      {/* Redesigned Dual Studio & Channels Grid (Balanced, Rich, Borderless) */}
      <FadeContent effect="fade" duration={0.6} trigger="mount">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Interactive Project Inquiry Studio */}
          <div className="lg:col-span-7 rounded-3xl bg-(--color-surface)/88 lg:bg-(--color-surface)/40 lg:backdrop-blur-xl p-6 sm:p-10 space-y-7 sm:space-y-8 shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              {/* Step 01: Inquiry Topic Selection */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-(--color-muted)">
                  <span className="uppercase tracking-wider font-semibold">
                    {t("contact.step1_title", "01 · Select Inquiry Topic")}
                  </span>
                  <span className="opacity-60">{t("contact.step1_subtitle", "Interactive Generator")}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {intents.map((intent) => {
                    const isSelected = selectedIntent === intent.id;
                    return (
                      <button
                        key={intent.id}
                        onClick={() => setSelectedIntent(intent.id)}
                        className={`px-4 py-2.5 rounded-2xl text-xs font-mono transition-all cursor-pointer ${
                          isSelected
                            ? "bg-(--color-fg) text-(--color-bg) font-semibold shadow-xs"
                            : "bg-(--color-surface-raised) text-(--color-muted) hover:text-(--color-fg) hover:bg-(--color-surface-raised)/80"
                        }`}
                      >
                        {intent.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 02: Message Draft Preview Box */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-(--color-muted)">
                  <span className="uppercase tracking-wider font-semibold">
                    {t("contact.step2_title", "02 · Message Preview / Note")}
                  </span>
                  <span className="opacity-60 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>{t("contact.step2_subtitle", "Direct mailto generator")}</span>
                  </span>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-(--color-surface-raised)/90 lg:bg-(--color-surface-raised)/70 lg:backdrop-blur-md space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="font-semibold">{currentIntent.subject}</span>
                  </div>
                  <p className="font-mono text-xs sm:text-sm text-(--color-fg)/90 leading-relaxed font-light">
                    "{currentIntent.body}"
                  </p>
                </div>
              </div>
            </div>

            {/* Step 03: Primary & Secondary Actions */}
            <div className="pt-5 space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                {/* Launch Mail Client */}
                <StarBorder
                  as="a"
                  href={mailtoHref}
                  color="#38bdf8"
                  trailColor="#818cf8"
                  radius={9999}
                  duration={3.5}
                  stars={1}
                  glow={0.5}
                  hover="brighten"
                  clickPulse={true}
                  backgroundColor="#ffffff"
                  textColor="#000000"
                  className="w-full sm:w-auto justify-center font-semibold text-xs sm:text-sm px-7 py-3.5 shadow-md active:scale-[0.98] transition-transform duration-200"
                >
                  <Send className="w-4 h-4 text-black" />
                  <span>{t("contact.launch_mail", "Launch Mail Client")}</span>
                  <ArrowUpRight className="w-4 h-4 text-black" />
                </StarBorder>

                {/* Copy Address */}
                <StarBorder
                  as="button"
                  onClick={handleCopyEmail}
                  color="#10b981"
                  trailColor="#059669"
                  radius={9999}
                  duration={4}
                  stars={1}
                  glow={0.4}
                  hover="lap"
                  clickPulse={true}
                  backgroundColor="rgba(255, 255, 255, 0.05)"
                  borderColor="rgba(255, 255, 255, 0.12)"
                  textColor="#ffffff"
                  className="w-full sm:w-auto justify-center text-xs font-mono px-5 py-3.5 lg:backdrop-blur-md active:scale-[0.98] transition-transform duration-200"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">{t("contact.copied", "Copied to Clipboard!")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-(--color-muted)" />
                      <span>{t("contact.copy_email", "Copy Address")}</span>
                    </>
                  )}
                </StarBorder>
              </div>

              <div className="pt-2">
                <StarBorder
                  as="a"
                  href={cvUrl}
                  download={cvFileName}
                  color="#a78bfa"
                  trailColor="#6366f1"
                  radius={9999}
                  duration={4.5}
                  stars={1}
                  glow={0.3}
                  hover="reveal"
                  clickPulse={true}
                  backgroundColor="transparent"
                  borderColor="rgba(255, 255, 255, 0.06)"
                  textColor="#9ca3af"
                  className="w-full sm:w-auto justify-center text-xs font-mono font-semibold tracking-wider px-4 py-2.5 hover:text-white transition-colors duration-200"
                >
                  <FileDown className="w-4 h-4 text-emerald-400" />
                  <span>{t("hero.cta_cv", "Download CV")} ({i18n.language.toUpperCase()})</span>
                </StarBorder>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Channels & Engineering Presence Dock */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            {/* Direct Email Card */}
            <div className="rounded-3xl bg-(--color-surface)/88 lg:bg-(--color-surface)/40 lg:backdrop-blur-xl p-6 sm:p-8 space-y-3 shadow-sm">
              <span className="text-[10px] font-mono uppercase tracking-widest text-(--color-muted) block">
                {t("contact.direct_email", "Direct Contact Email")}
              </span>
              <a
                href={`mailto:${contactData.email}`}
                className="font-mono text-sm sm:text-base font-semibold text-(--color-fg) hover:text-emerald-400 transition-colors block break-all"
              >
                {contactData.email}
              </a>
              <span className="text-xs font-mono text-(--color-muted) block">
                {t("contact.response_guarantee", "Guaranteed response within 24 hours")}
              </span>
            </div>

            {/* Base Location & Real-Time Status */}
            <div className="rounded-3xl bg-(--color-surface)/88 lg:bg-(--color-surface)/40 lg:backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-(--color-muted)">
                  <MapPin className="w-3.5 h-3.5 text-(--color-fg)" />
                  <span>{t("contact.base_location", "Base Location")}</span>
                </div>
                <span className="font-semibold text-(--color-fg)">{t("hero.location", "Bandung, Indonesia")}</span>
              </div>

              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-(--color-muted)">
                  <Clock className="w-3.5 h-3.5 text-(--color-fg)" />
                  <span>{t("contact.local_time", "Local Time")}</span>
                </div>
                <span className="font-semibold text-(--color-fg)">{jakartaTime || "14:30"} WIB</span>
              </div>

              <div className="pt-2 border-t border-(--color-border)/20 flex items-center gap-2 text-xs font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{t("contact.status_available", "Available for select opportunities")}</span>
              </div>
            </div>

            {/* Professional Networks */}
            <div className="rounded-3xl bg-(--color-surface)/88 lg:bg-(--color-surface)/40 lg:backdrop-blur-xl p-6 sm:p-8 space-y-3.5 shadow-sm">
              <span className="text-[10px] font-mono uppercase tracking-widest text-(--color-muted) block">
                {t("contact.professional_profiles", "Professional Profiles")}
              </span>

              <div className="space-y-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-2xl bg-(--color-surface-raised)/60 hover:bg-(--color-surface-raised) text-xs font-mono text-(--color-fg) transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-(--color-muted) group-hover:text-(--color-fg) transition-colors">
                        {link.icon}
                      </span>
                      <span>{link.label}</span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-(--color-muted) group-hover:text-(--color-fg) transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FadeContent>
    </section>
  );
};

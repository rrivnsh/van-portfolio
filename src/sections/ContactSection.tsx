import { useState } from "react";
import { useTranslation } from "react-i18next";
import { EMAIL, SOCIAL_LINKS } from "@/config";
import { useCv, useJakartaTime } from "@/hooks";

const INTENTS = ["fulltime", "project", "chat"];

export const ContactSection = () => {
  const { t } = useTranslation();
  const cv = useCv();
  const time = useJakartaTime();
  const [intent, setIntent] = useState(INTENTS[0]);
  // null until the visitor edits the sample message
  const [draft, setDraft] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const subject = t(`contact.intent_${intent}_subject`);
  const body = draft ?? t(`contact.intent_${intent}_body`);
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    setTimeout(() => setCopyState("idle"), 2500);
  };

  return (
    <section id="contact" className="sheet tone-ink">
      <div className="px-(--gutter) pt-20 lg:pt-32 pb-28 lg:pb-40 grid lg:grid-cols-2 gap-x-16 gap-y-12">
        <div>
          <h2 className="title-lg max-w-[13ch]">{t("contact.heading")}</h2>
          <p className="mt-5 lg:mt-8 lg:text-lg text-muted max-w-[38ch]">{t("contact.intro")}</p>
          <ul className="mt-6 lg:mt-10 flex flex-wrap gap-x-6">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a {...cv} className="link">
                {t("hero.cta_cv")}
              </a>
            </li>
          </ul>
          <p className="mt-4 text-muted tabular-nums">{t("contact.local_time", { time })}</p>
        </div>

        <div className="letter tone-sand">
          <div role="group" aria-label={t("contact.about")} className="flex flex-wrap gap-1.5">
            {INTENTS.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={intent === id}
                onClick={() => {
                  setIntent(id);
                  setDraft(null);
                }}
                className="choice"
              >
                {t(`contact.want_${id}`)}
              </button>
            ))}
          </div>

          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            <dt className="text-muted">{t("contact.to")}</dt>
            <dd className="break-all">{EMAIL}</dd>
            <dt className="text-muted">{t("contact.subject")}</dt>
            <dd>{subject}</dd>
          </dl>

          <label htmlFor="message" className="block mt-6 text-muted">
            {t("contact.message")}
          </label>
          <textarea
            id="message"
            rows={6}
            value={body}
            onChange={(e) => setDraft(e.target.value)}
            className="mt-2 block w-full resize-y rounded-2xl bg-[#fff3e1] p-4 lg:p-5 leading-relaxed"
          />

          <div className="mt-5 flex flex-wrap gap-3">
            <a href={mailto} className="btn">
              {t("contact.launch_mail")}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="btn btn-secondary"
              aria-live="polite"
            >
              {t(`contact.copy_${copyState}`)}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

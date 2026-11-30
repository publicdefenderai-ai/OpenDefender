import { useEffect, useState } from "react";
import { Link, useParams, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import { VerificationGuard } from "@/components/attorney/verification-guard";
import { SessionTimer } from "@/components/attorney/session-timer";
import { TemplateWizard } from "@/components/attorney/template-wizard";
import { fetchTemplate } from "@/lib/attorney-api";
import { attorneyWizardDesign } from "@/locales/attorney-wizard-design";
import type { DocumentTemplate } from "@shared/templates/schema";
import "./document-wizard.css";

function DocumentWizardContent() {
  useScrollToTop();
  const { i18n } = useTranslation();
  const language = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const copy = attorneyWizardDesign[language === "es" || language === "zh" ? language : "en"];
  const { templateId } = useParams<{ templateId: string }>();
  const [, setLocation] = useLocation();
  const [template, setTemplate] = useState<DocumentTemplate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    setTemplate(null);
    fetchTemplate(templateId || "").then(result => {
      if (!active) return;
      if (result.success && result.template) setTemplate(result.template);
      else setError(true);
    }).catch(() => { if (active) setError(true); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [templateId, attempt]);

  return <><Header /><div className="attorney-wizard-page" data-skip-content tabIndex={-1}>
    <div className="attorney-wizard-top"><Link href="/attorney/documents">{copy.back}</Link><SessionTimer variant="inline" /></div>
    {loading ? <p role="status" className="attorney-wizard-status">{copy.loading}</p> : error || !template ? <div className="attorney-wizard-status"><p role="alert">{copy.error}</p><button onClick={() => setAttempt(attempt + 1)}>{copy.retry}</button></div> : <>
      <div className="attorney-wizard-heading" lang="en"><h1>{template.name}</h1><p>{template.description}</p></div>
      {language !== "en" && <p className="attorney-wizard-language">{copy.english}</p>}
      <TemplateWizard key={template.id} template={template} onComplete={() => setLocation("/attorney/documents")} />
    </>}
  </div><Footer /></>;
}

export default function DocumentWizard() {
  return <VerificationGuard><DocumentWizardContent /></VerificationGuard>;
}

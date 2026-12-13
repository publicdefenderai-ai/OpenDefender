import { buildLetter, letterCopy, letterTypes } from '@shared/neutral-letter-templates';
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { BrandShieldIcon } from "@/components/brand-logo";
import {
  ChevronLeft,
  Copy,
  Check,
  Printer,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";


// ── Types ─────────────────────────────────────────────────────────────────────

type LetterType =
  | "employer-court-dates"
  | "employer-explain-absence"
  | "employer-record-disclosure"
  | "landlord-payment-plan"
  | "landlord-situation-notice"
  | "utility-hardship";

type FieldType = "select";

/** Fixed choices assembled locally; no narrative or identifying input. */
interface FieldDef {
  key: string;
  type: FieldType;
  i18nKey: string;
  optionCount?: number;
  optional?: boolean;
}

interface LetterTypeDef {
  id: LetterType;
  i18nKey: string;
  fields: FieldDef[];
}

type PageState = "select" | "intake" | "loading" | "result";

// ── Letter type definitions (structural — text comes from i18n) ───────────────

const LETTER_TYPES: LetterTypeDef[] = letterTypes.map((id, index) => ({ id, i18nKey: ['employerCourtDates', 'employerExplainAbsence', 'employerRecordDisclosure', 'landlordPaymentPlan', 'landlordSituationNotice', 'utilityHardship'][index], fields: [{ key: 'response', type: 'select', i18nKey: 'response', optionCount: 2 }] }));
function useLetterCopy() {
  const { i18n } = useTranslation();
  return letterCopy[i18n.language.startsWith('es') ? 'es' : i18n.language.startsWith('zh') ? 'zh' : 'en'];
}

// ── Selection card ────────────────────────────────────────────────────────────

function TypeCard({
  def,
  onSelect,
}: {
  def: LetterTypeDef;
  onSelect: (id: LetterType) => void;
}) {
  const { t } = useTranslation();
  const copy = useLetterCopy();
  return (
    <button
      onClick={() => onSelect(def.id)}
      className="letter-purpose"
      data-testid={`letter-type-${def.id}`}
    >
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-foreground text-base mb-2">{copy.titles[letterTypes.indexOf(def.id)]}</p>

        </div>
      </div>
    </button>
  );
}

// ── Field renderer ────────────────────────────────────────────────────────────

function IntakeField({
  typeKey,
  field,
  value,
  onChange,
}: {
  typeKey: string;
  field: FieldDef;
  value: string;
  onChange: (key: string, value: string) => void;
}) {
  const copy = useLetterCopy();
  const { t } = useTranslation();
  return <div><label htmlFor="letter-response" className="block text-sm font-medium mb-2">{copy.label}</label>
    <select id="letter-response" value={value || ''} onChange={e => onChange('response', e.target.value)} className="w-full min-h-[44px] rounded-md border border-input bg-background px-3 py-2">
      <option value="">{t('letterGenerator.selectPlaceholder')}</option>
      <option value="written">{copy.options[0]}</option><option value="conversation">{copy.options[1]}</option>
    </select></div>;
}

// ── Intake form ───────────────────────────────────────────────────────────────

function IntakeForm({
  def,
  answers,
  onChange,
  onSubmit,
  onBack,
  loading,
}: {
  def: LetterTypeDef;
  answers: Record<string, string>;
  onChange: (key: string, value: string) => void;
  onSubmit: () => void;
  onBack: () => void;
  loading: boolean;
}) {
  const { t } = useTranslation();
  const copy = useLetterCopy();
  const requiredFields = def.fields.filter((f) => !f.optional);
  const allRequiredFilled = requiredFields.every(
    (f) => answers[f.key] && answers[f.key].trim()
  );

  const isDisclosure = def.id === "employer-record-disclosure";
  const isEmployerLetter = def.id.startsWith("employer-");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={onBack}
          data-testid="letter-back"
          className="min-h-[44px] flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          {t("letterGenerator.back")}
        </button>
        <div className="min-w-0 flex items-center gap-2">
            <h2 data-letter-heading tabIndex={-1} className="font-semibold text-foreground">{copy.titles[letterTypes.indexOf(def.id)]}</h2>
        </div>
      </div>

      {isDisclosure ? (
        <Alert className="border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-700">
          <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <AlertDescription className="text-amber-800 dark:text-amber-200 text-sm">
            {copy.tip}
          </AlertDescription>
        </Alert>
      ) : (
        <Alert className="border-border bg-muted">
          <AlertDescription className="text-foreground text-sm">
            <strong>{t("letterGenerator.generalNoteBold")}</strong> {copy.tip}
          </AlertDescription>
        </Alert>
      )}

      {isEmployerLetter && (
        <Alert className="border-orange-200 bg-orange-50 dark:bg-orange-900/20 dark:border-orange-700">
          <AlertTriangle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          <AlertDescription className="text-orange-800 dark:text-orange-200 text-sm">
            <strong>{t("letterGenerator.employerHandbookBold")}</strong> {t("letterGenerator.employerHandbookRest")}
          </AlertDescription>
        </Alert>
      )}

      <div className="space-y-4">
        {def.fields.map((field) => (
          <IntakeField
            key={field.key}
            typeKey={def.i18nKey}
            field={field}
            value={answers[field.key]}
            onChange={onChange}
          />
        ))}
      </div>

      <Button
        onClick={onSubmit}
        data-testid="letter-generate"
        disabled={!allRequiredFilled || loading}
        className="w-full gap-2"
      >
        {t("letterGenerator.generateButton")}
      </Button>
    </div>
  );
}

// ── Result display ────────────────────────────────────────────────────────────

function LetterResult({
  subject,
  letter,
  tips,
  onReset,
}: {
  subject?: string;
  letter: string;
  tips: string[];
  onReset: () => void;
}) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const subjectLabelText = t("letterGenerator.result.subjectLabel");
  const fullText = subject ? `${subjectLabelText} ${subject}\n\n${letter}` : letter;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullText);
    } catch {
      const el = document.createElement("textarea");
      el.value = fullText;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    const escapeText = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const win = window.open("", "_blank");
    if (win) {
      const printTitle = t("letterGenerator.result.printTitle");
      const printNote = t("letterGenerator.result.printNote");
      win.document.write(`<html><head><title>${escapeText(printTitle)}</title>
        <style>body{font-family:Arial,sans-serif;padding:40px;max-width:700px;margin:0 auto;line-height:1.6}
        .subject{font-weight:bold;margin-bottom:20px}
        .body{white-space:pre-wrap}
        .note{font-size:12px;color:#666;margin-top:24px;border-top:1px solid #ddd;padding-top:12px;font-style:italic}
        </style></head><body>
        ${subject ? `<p class="subject">${escapeText(subjectLabelText)} ${escapeText(subject)}</p>` : ""}
        <div class="body">${escapeText(letter)}</div>
        <p class="note">${escapeText(printNote)}</p>
        ${tips.map(tip => `<p class="note">${escapeText(tip)}</p>`).join('')}
        </body></html>`);
      win.document.close();
      win.print();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 data-letter-heading tabIndex={-1} className="min-w-0 font-semibold text-foreground">{t("letterGenerator.result.title")}</h2>
        <button
          onClick={onReset}
          data-testid="letter-reset"
          className="min-h-[44px] flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          {t("letterGenerator.result.writeAnother")}
        </button>
      </div>

      {subject && (
        <div className="rounded-lg border border-border bg-muted/30 px-4 py-2.5">
          <span className="text-sm font-semibold text-muted-foreground mr-2">
            {t("letterGenerator.result.subjectLabel")}
          </span>
          <span className="text-sm text-foreground">{subject}</span>
        </div>
      )}

      <div className="letter-sheet">
        <pre className="whitespace-pre-wrap text-base text-foreground font-sans leading-relaxed" data-testid="letter-draft">
          {letter}
        </pre>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button data-testid="letter-copy" onClick={handleCopy} variant="outline" size="sm" className="gap-2">
          {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
          {copied ? t("letterGenerator.result.copiedButton") : t("letterGenerator.result.copyButton")}
        </Button>
        <Button data-testid="letter-print" onClick={handlePrint} variant="outline" size="sm" className="gap-2">
          <Printer className="h-4 w-4" />
          {t("letterGenerator.result.printButton")}
        </Button>
      </div>

      {tips.length > 0 && (
        <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-2">
          <p className="text-sm font-semibold text-foreground">
            {t("letterGenerator.result.beforeYouSend")}
          </p>
          <ul className="space-y-1.5">
            {tips.map((tip, i) => (
              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-foreground font-semibold flex-shrink-0">{i + 1}.</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Alert className="border-border bg-muted/50">
        <AlertDescription className="text-xs text-muted-foreground">
          {t("letterGenerator.result.disclaimer")}
        </AlertDescription>
      </Alert>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function LetterGenerator() {
  const copy = useLetterCopy();
  useScrollToTop();
  const { t, i18n } = useTranslation();

  const [state, setState] = useState<PageState>("select");
  const workspace = useRef<HTMLDivElement>(null);
  const previousState = useRef(state);
  useEffect(() => {
    if (previousState.current !== state && state !== "loading") workspace.current?.querySelector<HTMLElement>('[data-letter-heading]')?.focus();
    previousState.current = state;
  }, [state]);
  const [selectedType, setSelectedType] = useState<LetterType | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{
    letter: string;
    subject?: string;
    tips: string[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedDef = LETTER_TYPES.find((t) => t.id === selectedType) ?? null;

  const handleSelect = (id: LetterType) => {
    setSelectedType(id);
    setAnswers({});
    setError(null);
    setState("intake");
  };

  const handleChange = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    if (!selectedType) return;
    setError(null);
    try {
      const language = i18n.language.startsWith('es') ? 'es' : i18n.language.startsWith('zh') ? 'zh' : 'en';
      setResult(buildLetter({ letterType: selectedType, answers, language }));
      setState("result");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("letterGenerator.genericError"));
      setState("intake");
    }
  };

  const handleReset = () => {
    setSelectedType(null);
    setAnswers({});
    setResult(null);
    setError(null);
    setState("select");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="editorial-page-intro document-tool-intro">
        <div className="document-tool-width">
          <p className="document-tool-label">{t("letterGenerator.hero.badge")}</p>
          <h1>{t("design.letterHeadline")}</h1>
          <p className="document-tool-description">{t("design.letterDescription")}</p>
          <aside className="document-tool-advisory" aria-label={t("design.beforeSharing")}>
            <strong>{t("design.beforeSharing")}</strong>
            <p>{t("letterGenerator.result.disclaimer")}</p>
          </aside>
        </div>
      </section>

      <section className="document-tool-width document-tool-workspace letter-workspace" data-state={state}>
        <div ref={workspace}>
          <div className="flex items-start gap-2.5 mb-8">
            <BrandShieldIcon size={16} className="flex-shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground">{t("letterGenerator.privacyNotice.bold")}</strong> {copy.privacy}
            </p>
          </div>

          {/* State: select */}
          {state === "select" && (
            <>
              <h2 data-letter-heading tabIndex={-1} className="text-xl font-semibold text-foreground mb-3">
                {t("letterGenerator.select.title")}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                {t("letterGenerator.select.templatesPre")}{" "}
                <a href="/support/housing" className="underline underline-offset-2 font-medium text-foreground hover:text-foreground/80">
                  {t("letterGenerator.select.templatesHousingLink")}
                </a>{" "}
                {t("letterGenerator.select.templatesMid")}{" "}
                <a href="/support/employment" className="underline underline-offset-2 font-medium text-foreground hover:text-foreground/80">
                  {t("letterGenerator.select.templatesEmploymentLink")}
                </a>{" "}
                {t("letterGenerator.select.templatesPost")}
              </p>
              <div className="letter-purpose-list">
                {LETTER_TYPES.map((def) => (
                  <TypeCard key={def.id} def={def} onSelect={handleSelect} />
                ))}
              </div>
            </>
          )}

          {/* State: intake */}
          {(state === "intake" || (state === "loading" && selectedDef)) && selectedDef && (
            <>
              <div className="letter-intake">
                  {error && (
                    <Alert className="mb-4 border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                      <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
                      <AlertDescription className="text-red-800 dark:text-red-200 text-sm">
                        {error}
                      </AlertDescription>
                    </Alert>
                  )}
                  <IntakeForm
                    def={selectedDef}
                    answers={answers}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    onBack={handleReset}
                    loading={state === "loading"}

                  />
              </div>
            </>
          )}

          {/* State: loading */}
          {state === "loading" && !selectedDef && (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mx-auto mb-4" />
              <p className="text-sm text-muted-foreground">{t("letterGenerator.writingLetter")}</p>
            </div>
          )}

          {/* Generating overlay when selectedDef exists */}
          {state === "loading" && selectedDef && (
            <div className="mt-4 text-center" role="status">
              <p className="text-sm text-muted-foreground animate-pulse">{t("letterGenerator.writingLetter")}</p>
            </div>
          )}

          {/* State: result */}
          {state === "result" && result && (
            <>
              <LetterResult
                subject={result.subject}
                letter={result.letter}
                tips={result.tips}
                onReset={handleReset}
              />
            </>
          )}
        </div>
      </section>

      <div className="document-tool-width letter-retention text-sm text-muted-foreground">
        <strong>{t("letterGenerator.privacyFooter.bold")}</strong> {t("letterGenerator.privacyFooter.rest")}
      </div>
      <nav className="document-tool-width document-tool-related" aria-label={t("design.summaryRelated")}>
        <Link href="/legal-aid">{t("design.summaryLegalHelp")}</Link>
        <Link href="/document-library">{t("design.summaryExplainers")}</Link>
        <Link href="/directory">{t("design.summaryAllResources")}</Link>
      </nav>
      <Footer />
    </div>
  );
}

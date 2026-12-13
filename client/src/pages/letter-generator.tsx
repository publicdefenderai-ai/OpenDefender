import { buildLetter, letterCopy, letterTypes, type LetterType } from '@shared/neutral-letter-templates';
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

type PageState = "select" | "intake" | "result";
const fieldStyle = "w-full min-w-0 min-h-[44px] rounded-md border border-input bg-background px-3 py-2 text-sm";
const hasDate = (type: LetterType, choice: string) =>
  type === 'employer-explain-absence' || (type === 'employer-court-dates' && choice === '0');

function useLetterCopy() {
  const { i18n } = useTranslation();
  return letterCopy[i18n.language.startsWith('es') ? 'es' : i18n.language.startsWith('zh') ? 'zh' : 'en'];
}

// ── Selection card ────────────────────────────────────────────────────────────

function TypeCard({
  def,
  onSelect,
}: {
  def: LetterType;
  onSelect: (id: LetterType) => void;
}) {
  const { t } = useTranslation();
  const copy = useLetterCopy();
  return (
    <button
      onClick={() => onSelect(def)}
      className="letter-purpose"
      data-testid={`letter-type-${def}`}
    >
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-foreground text-base mb-2">{copy.titles[letterTypes.indexOf(def)]}</p>

        </div>
      </div>
    </button>
  );
}

// ── Field renderer ────────────────────────────────────────────────────────────

function IntakeForm({
  def,
  answers,
  onChange,
  onSubmit,
  onBack,
}: {
  def: LetterType;
  answers: Record<string, string>;
  onChange: (key: string, value: string) => void;
  onSubmit: () => void;
  onBack: () => void;
}) {
  const { t } = useTranslation();
  const copy = useLetterCopy();
  const choices = copy.choices[letterTypes.indexOf(def)];
  const employer = def.startsWith('employer-');
  const fields = [
    ['recipient', copy.recipient],
    ...(employer ? [['employer', copy.employer]] : []),
    ...(hasDate(def, answers.choice) ? [['date', copy.date]] : []),
  ];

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
            <h2 data-letter-heading tabIndex={-1} className="font-semibold text-foreground">{copy.titles[letterTypes.indexOf(def)]}</h2>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">{copy.request}
          <select id="letter-request" className={fieldStyle} value={answers.choice ?? ''} onChange={e => onChange('choice', e.target.value)}>
            <option value="">{t('letterGenerator.selectPlaceholder')}</option>
            {choices.map((option, index) => <option key={index} value={index}>{option.label}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium">{copy.label}
          <select id="letter-response" className={fieldStyle} value={answers.response ?? ''} onChange={e => onChange('response', e.target.value)}>
            <option value="">{t('letterGenerator.selectPlaceholder')}</option>
            <option value="written">{copy.options[0]}</option>
            <option value="conversation">{copy.options[1]}</option>
          </select>
        </label>
      </div>
      <fieldset className="min-w-0 space-y-3">
        <legend className="font-semibold">{copy.optional}</legend>
        <p className="text-sm text-muted-foreground">{copy.hint}</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {fields.map(([key, label]) => <label key={key} className="grid min-w-0 gap-2 text-sm font-medium">{label}
            <input id={'letter-' + key} autoComplete="off" spellCheck={false} className={fieldStyle}
              type={key === 'date' ? 'date' : 'text'} maxLength={60}
              value={answers[key] ?? ''} onChange={e => onChange(key, e.target.value)} />
          </label>)}
        </div>
      </fieldset>
      {employer && def !== 'employer-record-disclosure' && <p className="text-sm text-muted-foreground">
        <strong>{t('letterGenerator.employerHandbookBold')}</strong> {t('letterGenerator.employerHandbookRest')}
      </p>}
      <Button
        onClick={onSubmit}
        data-testid="letter-generate"
        disabled={!answers.choice || !answers.response}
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
    if (previousState.current !== state) workspace.current?.querySelector<HTMLElement>('[data-letter-heading]')?.focus();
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

  const selectedDef = selectedType;

  const handleSelect = (id: LetterType) => {
    setSelectedType(id);
    setAnswers({});
    setError(null);
    setState("intake");
  };

  const handleChange = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, ...(key === 'choice' ? { date: '' } : {}), [key]: value }));
  };

  const handleSubmit = () => {
    if (!selectedType) return;
    setError(null);
    try {
      const language = i18n.language.startsWith('es') ? 'es' : i18n.language.startsWith('zh') ? 'zh' : 'en';
      const draft = buildLetter({
        letterType: selectedType, answers: { response: answers.response }, language,
      }, Number(answers.choice));
      // Personal details are inserted only here, after resolving the fixed template.
      const date = hasDate(selectedType, answers.choice) && answers.date
        ? new Intl.DateTimeFormat(language, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(answers.date))
        : '';
      const letter = draft.letter
        .replace(/\[(DATE|FECHA|日期)\]/g, original => date || original)
        .replace(/\[(RECIPIENT|DESTINATARIO|收件人)\]/, original => answers.recipient?.trim() || original);
      const employer = selectedType.startsWith('employer-') && answers.employer?.trim();
      setResult({ ...draft, letter: employer ? employer + '\n\n' + letter : letter });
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
              {copy.privacy}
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
                {letterTypes.map((def) => (
                  <TypeCard key={def} def={def} onSelect={handleSelect} />
                ))}
              </div>
            </>
          )}

          {/* State: intake */}
          {state === "intake" && selectedDef && (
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


                  />
              </div>
            </>
          )}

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

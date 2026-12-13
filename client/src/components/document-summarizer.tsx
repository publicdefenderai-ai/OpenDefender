import { documentPrivacyCopy } from '@shared/document-privacy-copy';
/**
 * Document Summarizer Component
 *
 * Allows users to upload legal documents and receive AI-powered summaries.
 *
 * PRIVACY FEATURES:
 * - Documents are processed in temporary server memory, not a persistent document library
 * - Summaries are session-based only
 * - Clear disclosure before document upload
 * - Download option for summaries
 */

import { useState, useRef, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { TurnstileCaptcha, useCaptcha } from "@/components/captcha/turnstile";
import { useAIAvailability } from "@/hooks/use-legal-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Upload,
  FileText,
  Download,
  AlertTriangle,
  Loader2,
  CheckCircle,
  XCircle,
  Calendar,
  BookOpen,
  AlertCircle,
  ListChecks,
  Clock,
  Info,
} from "lucide-react";
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from "framer-motion";
import { BrandShieldIcon } from "@/components/brand-logo";

interface DocumentSummary {
  summary: string;
  keyPoints: string[];
  importantDates: Array<{
    date: string;
    description: string;
    isDeadline: boolean;
  }>;
  legalTermsExplained: Array<{
    term: string;
    explanation: string;
  }>;
  potentialConcerns: string[];
  recommendedActions: string[];
  documentType: string;
  pageCount?: number;
  extractedText?: string;
  usageMetrics: {
    inputTokens: number;
    outputTokens: number;
    estimatedCost: number;
  };
}

interface DocumentSummarizerProps {
  presentation?: "embedded" | "page";
  /** Whether this is being used in the attorney tools section */
  isAttorneyMode?: boolean;
  /** Callback when user wants to close/cancel */
  onClose?: () => void;
}

type Step = 'disclosure' | 'upload' | 'processing' | 'result';

const SUPPORTED_TYPES = [
  { ext: 'PDF', mime: 'application/pdf', maxSize: '10MB' },
  { ext: 'DOCX', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', maxSize: '10MB' },
  { ext: 'TXT', mime: 'text/plain', maxSize: '1MB' },
  { ext: 'PNG', mime: 'image/png', maxSize: '5MB' },
  { ext: 'JPEG', mime: 'image/jpeg', maxSize: '5MB' },
  { ext: 'WebP', mime: 'image/webp', maxSize: '5MB' },
];

const DOCUMENT_TYPES = ['notice', 'charging_document', 'court_order', 'police_report', 'unsure'];

export function DocumentSummarizer({ isAttorneyMode = false, onClose, presentation = "embedded" }: DocumentSummarizerProps) {
  const { t, i18n } = useTranslation();
  const privacyCopy = documentPrivacyCopy[i18n.language.startsWith('es') ? 'es' : i18n.language.startsWith('zh') ? 'zh' : 'en'];
  const [permittedConfirmed, setPermittedConfirmed] = useState(false);
  const reducedMotion = useReducedMotion();
  const selectedLanguage: 'en' | 'es' | 'zh' = i18n.language.startsWith('es')
    ? 'es'
    : i18n.language.startsWith('zh')
      ? 'zh'
      : 'en';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<Step>('disclosure');
  const [consentGiven, setConsentGiven] = useState(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [documentType, setDocumentType] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragCounter = useRef(0);

  const [summary, setSummary] = useState<DocumentSummary | null>(null);
  const { token: captchaToken, setToken: setCaptchaToken, isRequired: captchaRequired, reset: resetCaptcha } = useCaptcha();
  // AI availability
  const { data: aiStatus } = useAIAvailability();
  const aiUnavailable = aiStatus && aiStatus.available === false;

  const handleConsentContinue = () => {
    setStep('upload');
  };

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const isSupported = SUPPORTED_TYPES.some(t => t.mime === file.type);
      if (!isSupported) {
        setError(`Unsupported file type. Please upload: ${SUPPORTED_TYPES.map(t => t.ext).join(', ')}`);
        return;
      }

      // Match the server's per-format limits.
      const limitMB = file.type.startsWith('image/') ? 5 : file.type === 'text/plain' ? 1 : 10;
      if (file.size > limitMB * 1024 * 1024) {
        setError(`File is too large. Maximum size is ${limitMB}MB.`);
        return;
      }

      if (selectedFile) setPermittedConfirmed(false);
      setSelectedFile(file);
      setError(null);
    }
  }, [selectedFile]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    dragCounter.current = 0;
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const isSupported = SUPPORTED_TYPES.some(t => t.mime === file.type);
      if (!isSupported) {
        setError(`Unsupported file type. Please upload: ${SUPPORTED_TYPES.map(t => t.ext).join(', ')}`);
        return;
      }
      const limitMB = file.type.startsWith('image/') ? 5 : file.type === 'text/plain' ? 1 : 10;
      if (file.size > limitMB * 1024 * 1024) {
        setError(`File is too large. Maximum size is ${limitMB}MB.`);
        return;
      }
      if (selectedFile) setPermittedConfirmed(false);
      setSelectedFile(file);
      setError(null);
    }
  }, [selectedFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Ensure dragging state stays true while hovering
    if (!isDragging) {
      setIsDragging(true);
    }
  }, [isDragging]);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current++;
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current--;
    if (dragCounter.current === 0) {
      setIsDragging(false);
    }
  }, []);

  const handleSubmit = async () => {
    if (!selectedFile || !documentType || documentType === 'unsure' || !permittedConfirmed) return;

    // Check CAPTCHA if required
    if (captchaRequired && !captchaToken) {
      setError('Please complete the verification before submitting.');
      return;
    }

    setIsProcessing(true);
    setStep('processing');
    setError(null);

    try {
      const formData = new FormData();
      formData.append('document', selectedFile);
      formData.append('consentGiven', 'true');
      formData.append('permittedDocumentConfirmed', String(permittedConfirmed));
      formData.append('language', selectedLanguage);
      formData.append('summaryType', documentType);
      if (captchaToken && captchaToken !== 'not-required') {
        formData.append('captchaToken', captchaToken);
      }

      const endpoint = isAttorneyMode
        ? '/api/attorney/document-summary/summarize'
        : '/api/document-summary/summarize';

      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to summarize document');
      }

      setSummary(data.summary);
      setStep('result');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setStep('upload');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadSummary = () => {
    if (!summary) return;

    const content = generateSummaryText(summary);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `document-summary-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setSelectedFile(null);
    setSummary(null);
    setError(null);
    setStep('disclosure');
    setDocumentType('');
    setPermittedConfirmed(false);
    setConsentGiven(false);
    setIsDragging(false);
    dragCounter.current = 0;
  };

  const generateSummaryText = (s: DocumentSummary): string => {
    let text = `DOCUMENT SUMMARY\n`;
    text += `Generated: ${new Date().toLocaleString()}\n`;
    text += `Document Type: ${s.documentType}\n`;
    if (s.pageCount) text += `Pages: ${s.pageCount}\n`;
    text += `\n${'='.repeat(50)}\n\n`;

    text += `SUMMARY\n${'-'.repeat(30)}\n${s.summary}\n\n`;

    if (s.keyPoints.length > 0) {
      text += `KEY POINTS\n${'-'.repeat(30)}\n`;
      s.keyPoints.forEach((p, i) => text += `${i + 1}. ${p}\n`);
      text += '\n';
    }

    if (s.importantDates.length > 0) {
      text += `IMPORTANT DATES\n${'-'.repeat(30)}\n`;
      s.importantDates.forEach(d => {
        text += `${d.isDeadline ? '[DEADLINE] ' : ''}${d.date}: ${d.description}\n`;
      });
      text += '\n';
    }

    if (s.legalTermsExplained.length > 0) {
      text += `LEGAL TERMS EXPLAINED\n${'-'.repeat(30)}\n`;
      s.legalTermsExplained.forEach(term => {
        text += `${term.term}: ${term.explanation}\n\n`;
      });
    }

    if (s.potentialConcerns.length > 0) {
      text += `POTENTIAL CONCERNS\n${'-'.repeat(30)}\n`;
      s.potentialConcerns.forEach((c, i) => text += `${i + 1}. ${c}\n`);
      text += '\n';
    }

    if (s.recommendedActions.length > 0) {
      text += `RECOMMENDED ACTIONS\n${'-'.repeat(30)}\n`;
      s.recommendedActions.forEach((a, i) => text += `${i + 1}. ${a}\n`);
      text += '\n';
    }

    const exportDisclosure = i18n.language.startsWith('es')
      ? [
          'AVISO: Este resumen fue generado por IA a partir del documento que usted proporcionó.',
          'Es información educativa general, no asesoramiento legal, y puede omitir o interpretar mal detalles importantes.',
          'Verifique fechas, citas y consecuencias con un abogado y fuentes oficiales.',
          'Aviso completo: https://opendefender.ai/disclaimers',
          'Privacidad: https://opendefender.ai/privacy-policy',
        ]
      : i18n.language.startsWith('zh')
        ? [
            '提示：本摘要由 AI 根据您提供的文件生成。',
            '这只是一般教育信息，并非法律建议，可能遗漏或误解重要细节。',
            '请向律师和官方来源核实日期、引证和法律后果。',
            '完整通知：https://opendefender.ai/disclaimers',
            '隐私政策：https://opendefender.ai/privacy-policy',
          ]
        : [
            'NOTICE: This summary was generated by AI from the document you provided.',
            'It is general educational information, not legal advice, and may omit or misread important details.',
            'Verify dates, citations, and consequences with an attorney and official sources.',
            'Full notice: https://opendefender.ai/disclaimers',
            'Privacy: https://opendefender.ai/privacy-policy',
          ];

    text += `\n${'='.repeat(50)}\n`;
    text += `${exportDisclosure.join('\n')}\n`;
    text += `\nGenerated by OpenDefender - https://opendefender.ai\n`;

    return text;
  };

  return (
    <MotionConfig reducedMotion="user">
    <Card className={`document-summarizer w-full max-w-3xl mx-auto${presentation === "page" ? " document-summarizer-page" : ""}`} data-step={step}>
      {presentation !== "page" && <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex items-start gap-3">
            <FileText className="h-6 w-6 text-primary" />
            <div>
              <CardTitle>{t('privacyPolicy.documentSummarizer.tool.title')}</CardTitle>
              <CardDescription>
                {t('privacyPolicy.documentSummarizer.tool.description')}
              </CardDescription>
            </div>
          </div>
          {onClose && (
            <Button variant="ghost" className="min-h-[44px] shrink-0" onClick={onClose}>
              {t('privacyPolicy.documentSummarizer.tool.close')}
            </Button>
          )}
        </div>
      </CardHeader>}

      <CardContent className={presentation === "page" ? "p-0" : undefined}>
        {/* AI Unavailable Banner */}
        {aiUnavailable && (
          <Alert className="mb-4 border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <AlertDescription className="text-amber-800 dark:text-amber-200">
              {aiStatus?.reason || 'AI features are temporarily unavailable due to high usage today. They will be restored at midnight UTC.'}
            </AlertDescription>
          </Alert>
        )}

        <AnimatePresence mode="wait">
          {/* Disclosure Step */}
          {step === 'disclosure' && (
            <motion.div
              key="disclosure"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <Alert className="summary-disclosure">
                <AlertDescription className="space-y-3">
                  <div className="flex items-center gap-3">
                    <BrandShieldIcon size={16} className="flex-shrink-0" />
                    <p><strong>{t('privacyPolicy.documentSummarizer.tool.consentHeading')}</strong></p>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-sm">
                    <li>{privacyCopy.memory}</li>
                    <li>
                      {t('privacyPolicy.documentSummarizer.tool.providerRetention')} <a className="underline" href="https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data" target="_blank" rel="noopener noreferrer">{privacyCopy.more}</a>
                    </li>
                    <li>
                      {t('privacyPolicy.documentSummarizer.tool.courtProceedings')}
                    </li>
                    <li>
                      {t('privacyPolicy.documentSummarizer.tool.notLegalAdvice')}
                    </li>
                    <li>
                      {t('privacyPolicy.documentSummarizer.tool.reviewLinks')}{" "}
                      <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline">
                        {t('privacyPolicy.documentSummarizer.tool.privacyLink')}
                      </a>{" · "}
                      <a href="/disclaimers" target="_blank" rel="noopener noreferrer" className="underline">
                        {t('privacyPolicy.documentSummarizer.tool.disclosureLink')}
                      </a>
                    </li>
                  </ul>
                </AlertDescription>
              </Alert>

              <div className="summary-consent flex items-start gap-3 p-4 bg-muted rounded-lg border border-border">
                <Checkbox
                  id="consent"
                  checked={consentGiven}
                  onCheckedChange={(checked) => setConsentGiven(checked === true)}
                />
                <Label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer text-foreground">
                  {t('privacyPolicy.documentSummarizer.tool.consentAgreement')}
                </Label>
              </div>

              <Button
                data-testid="summary-consent-continue"
                onClick={handleConsentContinue}
                disabled={!consentGiven}
                className="w-full min-h-[44px]"
              >
                {t('privacyPolicy.documentSummarizer.tool.continue')}
              </Button>
            </motion.div>
          )}

          {/* Upload Step */}
          {step === 'upload' && (
            <motion.div
              key="upload"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {error && (
                <Alert variant="destructive">
                  <XCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <p className="text-sm text-muted-foreground" data-testid="summary-image-text-note">{t('privacyPolicy.documentSummarizer.tool.imageTextNote')}</p>
              {/* Document Type Selection */}
              <div className="space-y-2">
                <Label htmlFor="summary-category">{privacyCopy.choose}</Label>
                <Select value={documentType} onValueChange={value => { setDocumentType(value); setPermittedConfirmed(false); setSelectedFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}>
                  <SelectTrigger id="summary-category" data-testid="summary-document-type">
                    <SelectValue placeholder={privacyCopy.choose} />
                  </SelectTrigger>
                  <SelectContent>
                    {DOCUMENT_TYPES.map((type, index) => (
                      <SelectItem key={type} value={type}>
                          {privacyCopy.categories[index]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {documentType === 'unsure' ? <p><a href="/document-library" className="underline">{privacyCopy.help}</a></p> : <div className="rounded-lg bg-muted p-4 text-sm space-y-3">
                <strong>{privacyCopy.avoid}</strong>
                <ul className="list-disc pl-5 space-y-1">{privacyCopy.excluded.map(item => <li key={item}>{item}</li>)}</ul>
                <p>{privacyCopy.police}</p>
                <label className="flex items-start gap-2 font-medium"><input className="mt-1" type="checkbox" checked={permittedConfirmed} onChange={e => setPermittedConfirmed(e.target.checked)} />{privacyCopy.confirm}</label></div>}
              {documentType !== 'unsure' && <>
              {/* File Drop Zone */}
              <div
                onClick={(event) => {
                  if (!(event.target as HTMLElement).closest('button,input,label')) fileInputRef.current?.click();
                }}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                className={`summary-upload border-2 border-dashed rounded-lg p-8 text-center transition-colors ${selectedFile || isDragging ? 'border-primary bg-muted' : 'border-border hover:border-primary'}`}
              >
                <input
                  id="summary-document-file"
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.txt,.png,.jpg,.jpeg,.webp"
                  onChange={handleFileSelect}
                  className="sr-only"
                  aria-label={t('privacyPolicy.documentSummarizer.tool.clickOrDrag')}
                />

                {selectedFile ? (
                  <div className="space-y-2">
                    <CheckCircle className="h-12 w-12 text-primary mx-auto" />
                    <p className="font-medium text-primary">{selectedFile.name}</p>
                    <p className="text-sm text-primary">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPermittedConfirmed(false);
                        setSelectedFile(null);
                      }}
                    >
                      {t('privacyPolicy.documentSummarizer.tool.chooseDifferent')}
                    </Button>
                  </div>
                ) : isDragging ? (
                  <div className="space-y-3">
                    <Upload className="h-12 w-12 text-primary mx-auto animate-bounce" />
                    <div>
                      <p className="font-medium text-primary">{t('privacyPolicy.documentSummarizer.tool.dropHere')}</p>
                      <p className="text-sm text-primary mt-1">
                        {t('privacyPolicy.documentSummarizer.tool.release')}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                    <div>
                      <label htmlFor="summary-document-file" className="font-medium cursor-pointer">{t('privacyPolicy.documentSummarizer.tool.clickOrDrag')}</label>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t('privacyPolicy.documentSummarizer.tool.fileTypes')}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              </>}
              {/* Supported formats info */}
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-muted-foreground">{t('privacyPolicy.documentSummarizer.tool.supported')}</span>
                {SUPPORTED_TYPES.map(type => (
                  <Badge key={type.ext} variant="secondary" className="text-xs">
                    {type.ext}
                  </Badge>
                ))}
              </div>

              {/* CAPTCHA verification */}
              <TurnstileCaptcha onVerify={setCaptchaToken} size="normal" />

              <div className="flex flex-col gap-3 sm:flex-row">
                {!isAttorneyMode && (
                  <Button variant="outline" data-testid="summary-reset" onClick={handleReset} className="min-h-[44px] flex-1">
                    {t('privacyPolicy.documentSummarizer.tool.back')}
                  </Button>
                )}
                <Button
                  data-testid="summary-submit"
                  onClick={handleSubmit}
                  disabled={!documentType || documentType === 'unsure' || !permittedConfirmed || !selectedFile || (captchaRequired && !captchaToken) || !!aiUnavailable}
                  className="min-h-[44px] flex-1"
                >
                  {t('privacyPolicy.documentSummarizer.tool.summarize')}
                </Button>
              </div>
            </motion.div>
          )}

          {/* Processing Step */}
          {step === 'processing' && (
            <motion.div
              key="processing"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 text-center space-y-4"
            >
              <Loader2 className="h-12 w-12 text-primary mx-auto animate-spin" />
              <div>
                <p className="font-medium text-lg">{t('privacyPolicy.documentSummarizer.tool.analyzing')}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {t('privacyPolicy.documentSummarizer.tool.processingTime')}
                </p>
              </div>
              <div className="max-w-xs mx-auto">
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: '60%' }} />
                </div>
              </div>
            </motion.div>
          )}

          {/* Result Step */}
          {step === 'result' && summary && (
            <motion.div
              key="result"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Document Info Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 p-4 bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800 rounded-lg">
                <div className="min-w-0 flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="font-medium text-green-800 dark:text-green-200">Summary Generated</p>
                    <p className="text-sm text-green-600 dark:text-green-400">
                      {summary.documentType}
                      {summary.pageCount && ` - ${summary.pageCount} page${summary.pageCount > 1 ? 's' : ''}`}
                    </p>
                  </div>
                </div>
                <Button onClick={handleDownloadSummary} variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>

              {/* Summary Section */}
              <div className="space-y-2">
                <h3 className="font-semibold flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Summary
                </h3>
                <p className="text-sm leading-relaxed bg-muted border border-border p-4 rounded-lg text-foreground">
                  {summary.summary}
                </p>
              </div>

              <Separator />

              {/* Key Points */}
              {summary.keyPoints.length > 0 && (
                <div className="space-y-2">
                  <h3 className="font-semibold flex items-center gap-2">
                    <ListChecks className="h-4 w-4" />
                    Key Points
                  </h3>
                  <ul className="space-y-2">
                    {summary.keyPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="bg-muted text-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Important Dates */}
              {summary.importantDates.length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Important Dates
                    </h3>
                    <div className="space-y-2">
                      {summary.importantDates.map((date, i) => (
                        <div
                          key={i}
                          className={`p-3 rounded-lg text-sm ${
                            date.isDeadline
                              ? 'bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800'
                              : 'bg-muted border border-border'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {date.isDeadline && (
                              <Badge variant="destructive" className="text-xs">
                                DEADLINE
                              </Badge>
                            )}
                            <span className="font-medium">{date.date}</span>
                          </div>
                          <p className="mt-1 text-muted-foreground">{date.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Legal Terms Explained */}
              {summary.legalTermsExplained.length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      Legal Terms Explained
                    </h3>
                    <div className="grid gap-3">
                      {summary.legalTermsExplained.map((term, i) => (
                        <div key={i} className="p-3 bg-muted border border-border rounded-lg text-sm">
                          <p className="font-medium text-foreground">{term.term}</p>
                          <p className="mt-1 text-muted-foreground">{term.explanation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Potential Concerns */}
              {summary.potentialConcerns.length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2 text-amber-700 dark:text-amber-400">
                      <AlertCircle className="h-4 w-4" />
                      Potential Concerns
                    </h3>
                    <ul className="space-y-2">
                      {summary.potentialConcerns.map((concern, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 p-3 rounded-lg text-foreground">
                          <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                          <span>{concern}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {/* Recommended Actions */}
              {summary.recommendedActions.length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Info className="h-4 w-4" />
                      Suggested Next Steps
                    </h3>
                    <ul className="space-y-2">
                      {summary.recommendedActions.map((action, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {/* Disclaimer */}
              <Alert className="mt-6">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>{t('privacyPolicy.documentSummarizer.tool.disclaimerTitle')}</AlertTitle>
                <AlertDescription className="text-sm">
                  {t('privacyPolicy.documentSummarizer.tool.disclaimerBody')}
                </AlertDescription>
              </Alert>

              {/* Privacy Confirmation */}
              <div className="p-4 bg-muted border border-border rounded-lg text-sm">
                <div className="flex items-center gap-2 mb-2 text-foreground">
                  <BrandShieldIcon size={16} />
                  <span className="font-medium">{t('privacyPolicy.documentSummarizer.tool.privacyTitle')}</span>
                </div>
                <p className="text-muted-foreground">
                  {t('privacyPolicy.documentSummarizer.tool.privacyBody')}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button onClick={handleDownloadSummary} variant="outline" className="min-h-[44px] flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  {t('privacyPolicy.documentSummarizer.tool.downloadSummary')}
                </Button>
                <Button data-testid="summary-reset" onClick={handleReset} className="min-h-[44px] flex-1">
                  {t('privacyPolicy.documentSummarizer.tool.another')}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>

    </Card>
    </MotionConfig>
  );
}

export default DocumentSummarizer;

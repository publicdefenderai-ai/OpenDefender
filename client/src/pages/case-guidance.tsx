import {
  GUIDANCE_RECOVERY_STORAGE_KEY, RECOVERY_TTL_MS, clearStoredGuidanceRecovery,
  notifyOtherTabsOfClear, publicSessionCleared, readStoredGuidanceRecovery, scheduleRecoveryExpiry, type StoredGuidanceRecovery,
} from '@/lib/guidance-recovery-storage';
import { BrandShieldIcon } from "@/components/brand-logo";
import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import { 
  AlertTriangle,
  AlertCircle,
  Clock,
  Phone,
  Scale,
  RefreshCw,
  BookOpen,
  ClipboardList,
  HelpCircle,
  MapPin,
  Navigation,
  Search,
  Mail,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Link, useSearch } from "wouter";
import { searchPublicDefenderOffices, PublicDefenderOffice } from "@/lib/public-defender-services";
import { searchLegalAidOrganizations, LegalAidOrganization } from "@/lib/legal-aid-services";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { QAFlow } from "@/components/legal/qa-flow";
import { currentUrgency } from "@shared/guidance-urgency";
import { supportCopy } from "@/locales/guidance-support";
import { reopenedTopics, supportTopics } from "@/lib/guidance-support";
import type { SupportTopic } from "@/locales/guidance-support";
import { BrowserSupport } from "@/components/legal/guidance-support";
import { GuidanceDashboard } from "@/components/legal/guidance-dashboard";
import { useLegalGuidance, useAIAvailability } from "@/hooks/use-legal-data";
import { legalDataApi } from "@/lib/legal-data";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import { guidanceExportNotice } from "@/lib/guidance-export-error";
import { requiresOhioChargeConfirmation } from "@/lib/ohio-guidance-output";
import { hasHeldTexasBaseline } from "@shared/texas-baseline-hold";
import { generateGuidancePDF } from "@/lib/pdf-generator";
import { requiresNewYorkReselection, hasHeldNewYorkPlaceholder } from "@shared/new-york-placeholder-hold";
import { normalizeGuidance, type GuidanceViewModel } from "@shared/guidance-view-model";
import { useNavigationGuard } from "@/contexts/navigation-guard";
import { useToast } from "@/hooks/use-toast";
import { TurnstileCaptcha } from "@/components/captcha/turnstile";
import {
  buildGuidanceRetryPayload,
  isGuidanceRequestActive,
  type GuidanceRetryMode,
} from "@/lib/case-guidance-retry";

type EnhancedGuidanceResult = GuidanceViewModel & { browserTopics?: SupportTopic[] };

function PublicDefenderOfficeCard({ office }: { office: PublicDefenderOffice }) {
  const { t } = useTranslation();
  
  return (
    <Card className="hover:shadow-md transition-all duration-200">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h4 className="font-semibold text-lg mb-1">{office.name}</h4>
            <div className="flex flex-wrap gap-2">
              {office.county && (
                <span className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                  {office.county} {t('home.publicDefenderSearch.county')}
                </span>
              )}
              <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                {office.distance} {t('home.publicDefenderSearch.milesAway')}
              </span>
            </div>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-sm text-muted-foreground">{t('home.publicDefenderSearch.address')}</div>
              <div className="text-sm font-medium break-words">{office.address}</div>
            </div>
          </div>

          {office.phone && (
            <div className="flex items-start gap-2">
              <Phone className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-sm text-muted-foreground">{t('home.publicDefenderSearch.phone')}</div>
                <a href={`tel:${office.phone}`} className="text-sm font-medium hover:text-blue-600">
                  {office.phone}
                </a>
              </div>
            </div>
          )}

          {office.email && (
            <div className="flex items-start gap-2">
              <Mail className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-sm text-muted-foreground">{t('home.publicDefenderSearch.email')}</div>
                <a href={`mailto:${office.email}`} className="text-sm font-medium hover:text-blue-600">
                  {office.email}
                </a>
              </div>
            </div>
          )}

          {office.hours && (
            <div className="flex items-start gap-2">
              <Clock className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-sm text-muted-foreground">{t('home.publicDefenderSearch.hours')}</div>
                <div className="text-sm font-medium">{office.hours}</div>
              </div>
            </div>
          )}

          <div>
            <div className="text-sm text-muted-foreground mb-2">{t('home.publicDefenderSearch.services')}</div>
            <div className="flex flex-wrap gap-1">
              {office.services.map((service) => (
                <span key={service} className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                  {service}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => window.open(`https://maps.google.com/maps?daddr=${encodeURIComponent(office.address)}`, '_blank')}
            >
              <Navigation className="h-3 w-3 mr-1" />
              {t('home.publicDefenderSearch.directions')}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function LegalAidOrganizationCard({ organization }: { organization: LegalAidOrganization }) {
  const { t } = useTranslation();
  
  return (
    <Card className="hover:shadow-md transition-all duration-200">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h4 className="font-semibold text-lg mb-1">{organization.name}</h4>
            <div className="flex flex-wrap gap-2">
              {organization.county && (
                <span className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                  {organization.county} {t('home.publicDefenderSearch.county')}
                </span>
              )}
              <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">
                {organization.distance} {t('home.publicDefenderSearch.milesAway')}
              </span>
              <span className="text-xs bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">
                {organization.organizationType}
              </span>
            </div>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-sm text-muted-foreground">{t('home.publicDefenderSearch.address')}</div>
              <div className="text-sm font-medium">{organization.address}</div>
            </div>
          </div>

          {organization.phone && (
            <div className="flex items-start gap-2">
              <Phone className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-sm text-muted-foreground">{t('home.publicDefenderSearch.phone')}</div>
                <a href={`tel:${organization.phone}`} className="text-sm font-medium hover:text-green-600">
                  {organization.phone}
                </a>
              </div>
            </div>
          )}

          {organization.email && (
            <div className="flex items-start gap-2">
              <Mail className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-sm text-muted-foreground">{t('home.publicDefenderSearch.email')}</div>
                <a href={`mailto:${organization.email}`} className="text-sm font-medium hover:text-green-600">
                  {organization.email}
                </a>
              </div>
            </div>
          )}

          {organization.hours && (
            <div className="flex items-start gap-2">
              <Clock className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-sm text-muted-foreground">{t('home.publicDefenderSearch.hours')}</div>
                <div className="text-sm font-medium">{organization.hours}</div>
              </div>
            </div>
          )}

          <div>
            <div className="text-sm text-muted-foreground mb-2">{t('home.legalAidSearch.servicesOffered')}</div>
            <div className="flex flex-wrap gap-1">
              {organization.services.map((service) => (
                <span key={service} className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                  {service}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => window.open(`https://maps.google.com/maps?daddr=${encodeURIComponent(organization.address)}`, '_blank')}
            >
              <Navigation className="h-3 w-3 mr-1" />
              {t('home.publicDefenderSearch.directions')}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function CaseGuidance() {
  return <CaseGuidanceExperience />;
}

export function CaseGuidanceExperience({ presentation = "form", onExit, onGuidanceComplete }: { presentation?: "form" | "conversation"; onExit?: () => void; onGuidanceComplete?: () => void } = {}) {
  useScrollToTop();
  const { t, i18n } = useTranslation();
  const { toast } = useToast();
  const [storedGuidanceRecovery, setStoredGuidanceRecovery] = useState(readStoredGuidanceRecovery);
  const [formGeneration, setFormGeneration] = useState(0);
  const recoveryDeadline = useRef(storedGuidanceRecovery?.expiresAt);
  const [showQAFlow, setShowQAFlow] = useState(
    () => presentation === "conversation" || storedGuidanceRecovery?.reviewingTimedOutAnswers === true,
  );
  const [guidanceResult, setGuidanceResult] = useState<EnhancedGuidanceResult | null>(null);
  const [guidanceMode, setGuidanceMode] = useState<'ai' | 'rules'>('ai');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamProgress, setStreamProgress] = useState(0);
  const [pendingGuidanceData, setPendingGuidanceData] = useState<any | null>(
    () => storedGuidanceRecovery?.pendingGuidanceData ?? null,
  );
  const [guidanceTimedOut, setGuidanceTimedOut] = useState(
    () => storedGuidanceRecovery?.guidanceTimedOut === true,
  );
  const [guidanceRecoveryError, setGuidanceRecoveryError] = useState(
    () => storedGuidanceRecovery?.guidanceRecoveryError === true,
  );
  const [guidanceRecoveryOffline, setGuidanceRecoveryOffline] = useState(
    () => storedGuidanceRecovery?.guidanceRecoveryOffline === true,
  );
  const [reviewingTimedOutAnswers, setReviewingTimedOutAnswers] = useState(
    () => storedGuidanceRecovery?.reviewingTimedOutAnswers === true,
  );
  const [retryCaptchaToken, setRetryCaptchaToken] = useState<string | null>(null);
  const [retryCaptchaAttempt, setRetryCaptchaAttempt] = useState(0);
  const abortControllerRef = useRef<AbortController | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestIdRef = useRef(0);
  const guidanceAttemptInFlightRef = useRef(false);
  const { deleteGuidance } = useLegalGuidance();
  const { data: aiStatus } = useAIAvailability();
  const aiUnavailable = aiStatus && aiStatus.available === false;
  const { registerGuard, unregisterGuard } = useNavigationGuard();

  // Keep timeout recovery in the current browser tab so a full reload does
  // not discard edited answers. It is cleared as soon as recovery is no
  // longer active, preserving the session-only privacy boundary.
  useEffect(() => {
    if (!pendingGuidanceData || (!guidanceTimedOut && !reviewingTimedOutAnswers)) {
      // Keep the previous recovery record while a retry is in flight. If the
      // rules request fails (or the tab reloads before it finishes), the
      // answers must still be available for recovery.
      if (guidanceAttemptInFlightRef.current && pendingGuidanceData) return;
      recoveryDeadline.current = undefined;
      clearStoredGuidanceRecovery();
      return;
    }

    try {
      // Editing or retrying an expired recovery must not grant it another six hours.
      recoveryDeadline.current ??= Date.now() + RECOVERY_TTL_MS;
      if (recoveryDeadline.current <= Date.now()) {
        clearStoredGuidanceRecovery();
        return;
      }
      window.sessionStorage.setItem(
        GUIDANCE_RECOVERY_STORAGE_KEY,
        JSON.stringify({
          expiresAt: recoveryDeadline.current,
          pendingGuidanceData,
          guidanceTimedOut,
          guidanceRecoveryError,
          guidanceRecoveryOffline,
          reviewingTimedOutAnswers,
        } satisfies StoredGuidanceRecovery),
      );
      scheduleRecoveryExpiry();
    } catch {
      // Session storage may be unavailable in privacy-restricted browsers.
    }
  }, [
    pendingGuidanceData,
    guidanceTimedOut,
    guidanceRecoveryError,
    guidanceRecoveryOffline,
    reviewingTimedOutAnswers,
  ]);

  // Exit warning state
  const [showExitWarning, setShowExitWarning] = useState(false);
  const [hasExported, setHasExported] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<(() => void) | null>(null);

  // Clear session confirmation state
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [isClearingSession, setIsClearingSession] = useState(false);

  // Session-expired state — set when a bookmarked sessionId no longer matches the browser session
  const [sessionExpired, setSessionExpired] = useState(false);
  const searchString = useSearch();

  // A blocked plan cannot be exported. Warn only for an actionable export.
  const [verifiedOhioPlan, setVerifiedOhioPlan] = useState<GuidanceViewModel | null>(null);
  const warnBeforeLeaving = !!guidanceResult && !hasExported &&
    !hasHeldNewYorkPlaceholder(guidanceResult) && !hasHeldTexasBaseline(guidanceResult) &&
    (!requiresOhioChargeConfirmation(guidanceResult) || verifiedOhioPlan === guidanceResult);

  // Navigation guard callbacks - memoized to prevent recreation
  const shouldBlockNavigation = useCallback(() => {
    return warnBeforeLeaving;
  }, [warnBeforeLeaving]);

  const onBlockNavigation = useCallback((navigateFn: () => void) => {
    setPendingNavigation(() => navigateFn);
    setShowExitWarning(true);
  }, []);

  // Register navigation guard only when there's unexported guidance
  useEffect(() => {
    if (warnBeforeLeaving) {
      registerGuard({
        shouldBlock: shouldBlockNavigation,
        onBlock: onBlockNavigation
      });
      
      return () => {
        unregisterGuard();
      };
    } else {
      // Unregister guard if no unexported guidance
      unregisterGuard();
    }
  }, [warnBeforeLeaving, shouldBlockNavigation, onBlockNavigation, registerGuard, unregisterGuard]);

  // Public Defender search state
  const [showPublicDefenderModal, setShowPublicDefenderModal] = useState(false);
  const [pdZipCode, setPdZipCode] = useState("");
  const [pdSearching, setPdSearching] = useState(false);
  const [pdOffices, setPdOffices] = useState<PublicDefenderOffice[]>([]);
  const [pdError, setPdError] = useState("");

  // Legal Aid Organizations search state
  const [showLegalAidModal, setShowLegalAidModal] = useState(false);
  const [laZipCode, setLaZipCode] = useState("");
  const [laSearching, setLaSearching] = useState(false);
  const [laOrganizations, setLaOrganizations] = useState<LegalAidOrganization[]>([]);
  const [laError, setLaError] = useState("");

  // Browser beforeunload warning for unsaved guidance
  useEffect(() => {
    if (warnBeforeLeaving) {
      const handleBeforeUnload = (e: BeforeUnloadEvent) => {
        e.preventDefault();
        e.returnValue = '';
      };
      window.addEventListener('beforeunload', handleBeforeUnload);
      return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }
  }, [warnBeforeLeaving]);

  // URL-based session restoration: if the URL contains ?session=<id>, attempt to
  // retrieve existing guidance. A SESSION_EXPIRED response means the express-session
  // cookie has rotated and the case is no longer accessible — show a helpful prompt.
  useEffect(() => {
    const params = new URLSearchParams(searchString);
    const urlSessionId = params.get('session');
    if (!urlSessionId || guidanceResult || sessionExpired) return;

    legalDataApi.getLegalGuidance(urlSessionId).then((data) => {
      if (data.success && data.guidance) {
        const guidance = data.guidance as any;
        // Older sessions can carry their Ohio jurisdiction and selected IDs only on the saved case.
        const savedCase = data.case;
        const savedState = String(savedCase?.jurisdiction ?? '').trim().toUpperCase();
        const ohioCase = savedState === 'OH' || savedState === 'OHIO';
        const savedCharges = Array.isArray(savedCase?.charges) ? savedCase.charges.join(', ') : savedCase?.charges;
        const restored = normalizeGuidance({
          ...guidance, sessionId: urlSessionId,
          newYorkReselectionRequired: requiresNewYorkReselection(guidance, savedCase),
        }, ohioCase ? {
          jurisdiction: savedState,
          charges: [...new Set([savedCharges, guidance.caseData?.charges].filter(Boolean))].join(', '),
        } : undefined) as EnhancedGuidanceResult;
        setGuidanceResult({...restored, browserTopics: reopenedTopics(restored.caseData)});
      }
    }).catch((err: Error & { code?: string }) => {
      if (err.code === 'SESSION_EXPIRED') {
        setSessionExpired(true);
      }
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchString]);

  // Source checks intentionally run after the core roadmap is returned. Refresh
  // the saved session briefly so optional results become visible without making
  // initial guidance wait on an external provider.
  const pendingEnrichmentSessionId = guidanceResult?.validation?.sourceEnrichment?.status === 'pending'
    ? guidanceResult.sessionId
    : null;
  useEffect(() => {
    if (!pendingEnrichmentSessionId) return;

    let stopped = false;
    let attempts = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const refreshEnrichment = async () => {
      if (stopped || attempts >= 10) return;
      attempts += 1;
      try {
        const data = await legalDataApi.getLegalGuidance(pendingEnrichmentSessionId);
        // An enrichment response may omit the original saved case. The existing
        // hold survives the merge below because unheld models omit the flag.
        const refreshed = normalizeGuidance({
          ...data.guidance,
          newYorkReselectionRequired: requiresNewYorkReselection(data.guidance ?? {}, data.case),
        });
        const status = refreshed.validation?.sourceEnrichment?.status;
        if (!stopped && status && status !== 'pending') {
          setGuidanceResult(current => current ? {
            ...current,
            ...refreshed,
            sessionId: current.sessionId,
          } as EnhancedGuidanceResult : current);
          return;
        }
      } catch {
        // The initial response remains usable if the optional refresh fails.
      }
      if (!stopped && attempts < 10) {
        timer = setTimeout(refreshEnrichment, 1_200);
      }
    };

    timer = setTimeout(refreshEnrichment, 1_200);
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
    };
  }, [pendingEnrichmentSessionId]);

  // Handler for attempting to close/navigate away from guidance
  const handleAttemptClose = (navigationAction?: () => void) => {
    if (warnBeforeLeaving) {
      setPendingNavigation(() => navigationAction || (() => setGuidanceResult(null)));
      setShowExitWarning(true);
    } else {
      if (navigationAction) {
        navigationAction();
      } else {
        setGuidanceResult(null);
      }
    }
  };

  // Handler for proceeding without export
  const handleProceedWithoutExport = () => {
    setShowExitWarning(false);
    if (pendingNavigation) {
      pendingNavigation();
    } else {
      setGuidanceResult(null);
    }
    setPendingNavigation(null);
  };

  // Handler for export from warning dialog - exports PDF and stays on page
  const handleExportFromWarning = async () => {
    if (guidanceResult) {
      try {
        // Generate the PDF directly
        await generateGuidancePDF(guidanceResult, i18n.language, guidanceResult.browserTopics);
        setHasExported(true);
      } catch (error) {
        console.error('[PDF export error]', error);
        toast({
          title: t('case.export.errorTitle', 'Export failed'),
          description: guidanceExportNotice(error, i18n.language) ?? t('case.export.errorMessage', 'PDF export failed. Please try again or use your browser\'s print function (Ctrl+P / Cmd+P).'),
          variant: "destructive",
        });
      }
    }
    // Close dialog and clear pending navigation - user stays on guidance page after export
    setShowExitWarning(false);
    setPendingNavigation(null);
  };

  // Simulated slow-advance ticker — keeps the bar moving during Claude's
  // pre-generation "thinking" phase when no real chunks have arrived yet.
  useEffect(() => {
    if (!isStreaming) return;
    const interval = setInterval(() => {
      setStreamProgress(prev => {
        // Only advance the simulated ticker while real progress hasn't kicked in.
        // Once real chunks drive progress above 8%, stop simulating.
        if (prev >= 8) return prev;
        return Math.min(prev + 1, 8);
      });
    }, 600);
    return () => clearInterval(interval);
  }, [isStreaming]);

  const GUIDANCE_TIMEOUT_MS = 120_000;

  const handleCancel = useCallback(() => {
    requestIdRef.current += 1;
    guidanceAttemptInFlightRef.current = false;
    abortControllerRef.current?.abort('user_cancelled');
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
    abortControllerRef.current = null;
    setIsStreaming(false);
    setStreamProgress(0);
  }, []);

  // Clear the tab before attempting server cleanup. Remount the form so that
  // its own state cannot restore or re-save the previous answers while offline.
  const clearLocalAnswers = useCallback(() => {
    handleCancel();
    clearStoredGuidanceRecovery();
    recoveryDeadline.current = undefined;
    setStoredGuidanceRecovery(null);
    setPendingGuidanceData(null);
    setGuidanceTimedOut(false);
    setGuidanceRecoveryError(false);
    setGuidanceRecoveryOffline(false);
    setReviewingTimedOutAnswers(false);
    setRetryCaptchaToken(null);
    setFormGeneration(value => value + 1);
  }, [handleCancel]);

  const endRecovery = useCallback(() => {
    clearLocalAnswers();
    toast({ title: t('case.sessionExpired.answersCleared') });
  }, [clearLocalAnswers, t, toast]);

  const expireRecovery = useCallback(() => {
    const deadline = recoveryDeadline.current;
    if (deadline === undefined || Date.now() < deadline) return false;
    endRecovery();
    return true;
  }, [endRecovery]);

  // The tab-wide watcher still removes stored answers at the deadline.
  // Expiry closes the retry window, but a request accepted inside that window
  // may finish. Failure and timeout still use the original deadline.
  useEffect(() => {
    const deadline = recoveryDeadline.current;
    if (deadline === undefined || isStreaming || expireRecovery()) return;
    let timer: number | undefined;
    const expireIdleRecovery = () => {
      window.clearTimeout(timer);
      // Never re-arm a successful retry's stale timer or interrupt an accepted request.
      if (guidanceAttemptInFlightRef.current || recoveryDeadline.current !== deadline) return;
      if (!expireRecovery()) {
        timer = window.setTimeout(expireIdleRecovery, Math.max(0, deadline - Date.now()));
      }
    };
    expireIdleRecovery();
    window.addEventListener('pageshow', expireIdleRecovery);
    document.addEventListener('visibilitychange', expireIdleRecovery);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pageshow', expireIdleRecovery);
      document.removeEventListener('visibilitychange', expireIdleRecovery);
    };
  }, [isStreaming, pendingGuidanceData, guidanceTimedOut, reviewingTimedOutAnswers, expireRecovery]);

  const handleQAComplete = async (answers: any) => {
    if (guidanceAttemptInFlightRef.current || expireRecovery()) return;
    const data = {...answers, civilUrgency: currentUrgency(answers.civilUrgency ?? {}, answers.selectedConcerns ?? [])};
    guidanceAttemptInFlightRef.current = true;

    const requestId = ++requestIdRef.current;
    const mode: 'ai' | 'rules' = data.guidanceMode === 'rules' ? 'rules' : 'ai';
    const { captchaToken: _submittedCaptchaToken, ...caseData } = data;
    setPendingGuidanceData(caseData);
    setGuidanceTimedOut(false);
    setGuidanceRecoveryError(false);
    setGuidanceRecoveryOffline(false);
    setReviewingTimedOutAnswers(false);
    setRetryCaptchaToken(null);
    setGuidanceMode(mode);
    setIsStreaming(true);
    setStreamProgress(0);

    // Retire any timed-out controller before starting a replacement request.
    abortControllerRef.current?.abort('superseded');
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    // Auto-cancel after 120 seconds on bad connections
    timeoutRef.current = setTimeout(() => {
      if (!isGuidanceRequestActive(requestIdRef.current, requestId) || expireRecovery()) return;
      controller.abort('timeout');
      setGuidanceTimedOut(true);
      setGuidanceRecoveryError(false);
      setIsStreaming(false);
      setStreamProgress(0);
      guidanceAttemptInFlightRef.current = false;
      setRetryCaptchaToken(null);
      setRetryCaptchaAttempt((attempt) => attempt + 1);
    }, GUIDANCE_TIMEOUT_MS);

    try {
      let result: any;

      if (mode === 'rules') {
        // Rules-based path: standard fetch, no streaming, brief artificial delay
        // so the transition doesn't feel jarring
        const [response] = await Promise.all([
          fetch('/api/legal-guidance/rules', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            signal: controller.signal,
          }),
          new Promise(resolve => setTimeout(resolve, 600)),
        ]);
        result = await response.json();
      } else {
        // AI path: streaming flow with abort signal
        result = await legalDataApi.streamLegalGuidance(data, (_chars, progress) => {
          if (isGuidanceRequestActive(requestIdRef.current, requestId)) {
            setStreamProgress(progress);
          }
        }, controller.signal);
      }

      if (!isGuidanceRequestActive(requestIdRef.current, requestId)) return;

      if (result?.code === 'SESSION_EXPIRED') {
        endRecovery();
        return;
      }
      if (result && result.success) {
        // Wait a tick to ensure the API response is fully processed
        // This prevents partial rendering of guidance data
        await new Promise(resolve => setTimeout(resolve, 0));
        
        if (!isGuidanceRequestActive(requestIdRef.current, requestId)) return;

        // The guidance is directly the EnhancedGuidance object
        const guidance = result.guidance;
        
        // Build the complete guidance data object synchronously
        const guidanceData = normalizeGuidance(
          { ...guidance, sessionId: result.sessionId },
          {
            ...data,
            charges: Array.isArray(data.charges) ? data.charges.join(', ') : data.charges,
          },
        );
        
        // Close the QA flow first
        setShowQAFlow(false);
        
        // Then set the complete guidance result in one atomic update
        // This ensures the guidance dashboard receives complete, stable data
        // Derive these only on success, after the final answers are known. A
        // new or restored plan never inherits a previous submission’s topics.
        setGuidanceResult({ ...guidanceData, browserTopics: supportTopics(data) });
        onGuidanceComplete?.();
        // A successful retry has completed recovery; do not let a later reload
        // reopen the obsolete timeout state with the old answers.
        recoveryDeadline.current = undefined;
        clearStoredGuidanceRecovery();
        setStoredGuidanceRecovery(null);
        setPendingGuidanceData(null);
        // Reset export state for new guidance session
        setHasExported(false);
      } else {
        if (!isGuidanceRequestActive(requestIdRef.current, requestId) || expireRecovery()) return;
        console.error("API returned unsuccessful result:", result);
        setGuidanceTimedOut(true);
        setGuidanceRecoveryError(true);
        setGuidanceRecoveryOffline(typeof navigator !== 'undefined' && !navigator.onLine);
        setRetryCaptchaToken(null);
        setRetryCaptchaAttempt((attempt) => attempt + 1);
        toast({
          title: t('caseGuidance.errors.generationFailed', 'Generation Failed'),
          description: t('caseGuidance.errors.tryAgain', 'Failed to generate guidance. Please try again.'),
          variant: "destructive",
        });
      }
    } catch (error: any) {
      if (!isGuidanceRequestActive(requestIdRef.current, requestId) || expireRecovery()) return;
      if (error?.code === 'SESSION_EXPIRED') {
        endRecovery();
        return;
      }
      // Abort errors are either user-initiated cancels or the timeout handler
      // (which shows its own toast). Suppress the generic error toast for both.
      const isAbort = error?.name === 'AbortError' || controller.signal.aborted;
      if (!isAbort) {
        console.error("Failed to generate guidance:", error);
        setGuidanceTimedOut(true);
        setGuidanceRecoveryError(true);
        setGuidanceRecoveryOffline(typeof navigator !== 'undefined' && !navigator.onLine);
        setRetryCaptchaToken(null);
        setRetryCaptchaAttempt((attempt) => attempt + 1);
        toast({
          title: t('caseGuidance.errors.errorOccurred', 'Error'),
          description: t('caseGuidance.errors.tryAgain', 'An error occurred while generating guidance. Please try again.'),
          variant: "destructive",
        });
      }
    } finally {
      if (isGuidanceRequestActive(requestIdRef.current, requestId)) {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
        abortControllerRef.current = null;
        setIsStreaming(false);
        setStreamProgress(0);
        guidanceAttemptInFlightRef.current = false;
      }
    }
  };

  const handleRetryGuidance = (mode: GuidanceRetryMode) => {
    if (!pendingGuidanceData) return;
    if (mode === 'ai' && !retryCaptchaToken) return;
    void handleQAComplete(
      buildGuidanceRetryPayload(pendingGuidanceData, mode, retryCaptchaToken),
    );
  };

  const handleReviewTimedOutAnswers = () => {
    if (expireRecovery()) return;
    setGuidanceTimedOut(false);
    setGuidanceRecoveryError(false);
    setGuidanceRecoveryOffline(false);
    setReviewingTimedOutAnswers(true);
    setShowQAFlow(true);
  };

  const handleTimedOutAnswersChange = useCallback((data: any) => {
    setPendingGuidanceData(data);
  }, []);

  const handleCancelQAFlow = () => {
    const wasReviewingTimedOutAnswers = reviewingTimedOutAnswers;

    setShowQAFlow(false);
    setReviewingTimedOutAnswers(false);
    onExit?.();

    if (wasReviewingTimedOutAnswers) {
      setPendingGuidanceData(null);
      setGuidanceTimedOut(false);
      setGuidanceRecoveryError(false);
      setGuidanceRecoveryOffline(false);
      setRetryCaptchaToken(null);
      clearStoredGuidanceRecovery();
    }
  };

  const handleNewSession = async () => {
    if (isClearingSession) return;
    setIsClearingSession(true);
    clearLocalAnswers();
    try {
      if (guidanceResult?.sessionId) {
        try {
          await deleteGuidance.mutateAsync(guidanceResult.sessionId);
        } catch (error) {
          if ((error as { code?: string })?.code !== 'NO_ACTIVE_RECORDS') throw error;
          toast({
            title: t('case.clearSession.localTitle'),
            description: t('case.clearSession.localMessage'),
          });
        }
      }
      setGuidanceResult(null);
      setRetryCaptchaAttempt((attempt) => attempt + 1);
      setShowQAFlow(true);
    } catch (error) {
      console.error('Failed to delete guidance before starting a new session:', error);
      toast({
        title: t('case.clearSession.errorTitle'),
        description: t('case.clearSession.errorMessage'),
        variant: 'destructive',
      });
    } finally {
      setIsClearingSession(false);
    }
  };

  const handleStartQA = () => {
    setPendingGuidanceData(null);
    setGuidanceTimedOut(false);
    setGuidanceRecoveryError(false);
    setGuidanceRecoveryOffline(false);
    setReviewingTimedOutAnswers(false);
      setRetryCaptchaToken(null);
    setShowQAFlow(true);
  };

  // Clear session handlers
  const handleClearSession = () => {
    setShowClearConfirm(true);
  };

  const confirmClearSession = async () => {
    if (isClearingSession) return;
    setIsClearingSession(true);
    clearLocalAnswers();
    try {
      notifyOtherTabsOfClear();
      // Explicit clear covers every case owned by the browser, even if this
      // tab was looking at an old link that no longer belongs to it.
      // A browser session can have local answers without ever
      // submitting an intake. Only an explicit empty result can end it locally.
      let localOnly = false;
      try {
        await legalDataApi.clearSession();
      } catch (error) {
        if ((error as { code?: string })?.code !== 'NO_ACTIVE_RECORDS') throw error;
        localOnly = true;
      }
      setGuidanceResult(null);
      setShowQAFlow(false);
      setHasExported(false);
      setShowClearConfirm(false);
      onExit?.();
      // Resetting chat closes this dialog. Leave it open for retry if offline.
      window.dispatchEvent(new Event(publicSessionCleared));
      toast(localOnly ? {
        title: t('case.clearSession.localTitle'),
        description: t('case.clearSession.localMessage'),
      } : {
        title: t('case.clearSession.successTitle'),
        description: t('case.clearSession.successMessage'),
      });
    } catch (error) {
      console.error('Failed to clear session:', error);
      toast({
        title: t('case.clearSession.errorTitle'),
        description: t('case.clearSession.errorMessage'),
        variant: 'destructive',
      });
    } finally {
      setIsClearingSession(false);
    }
  };

  const handlePDSearch = async () => {
    if (!pdZipCode || pdZipCode.length !== 5) {
      setPdError("Please enter a valid 5-digit ZIP code");
      return;
    }
    setPdSearching(true);
    setPdError("");
    try {
      const results = await searchPublicDefenderOffices(pdZipCode);
      setPdOffices(results);
      if (results.length === 0) {
        setPdError("No public defender offices found in this area");
      }
    } catch (error) {
      setPdError("Error searching for public defenders. Please try again.");
    } finally {
      setPdSearching(false);
    }
  };

  const handleLASearch = async () => {
    if (!laZipCode || laZipCode.length !== 5) {
      setLaError("Please enter a valid 5-digit ZIP code");
      return;
    }
    setLaSearching(true);
    setLaError("");
    try {
      const results = await searchLegalAidOrganizations(laZipCode);
      setLaOrganizations(results);
      if (results.length === 0) {
        setLaError("No legal aid organizations found in this area");
      }
    } catch (error) {
      setLaError("Error searching for legal aid organizations. Please try again.");
    } finally {
      setLaSearching(false);
    }
  };

  // Show streaming progress while generating guidance
  if (isStreaming) {
    const isSourceCheckPhase = guidanceMode === 'ai' && streamProgress >= 70;
    const stage = guidanceMode === 'rules'
      ? t('case.loading.rulesPhase', 'Preparing the rules-based roadmap...')
      : isSourceCheckPhase
        ? t('case.loading.sourceCheckPhase', 'Checking legal sources...')
        : t('case.loading.generationPhase', 'Building your case roadmap...');

    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div data-skip-content tabIndex={-1} className="case-state-workspace" data-testid="guidance-loading">
          <Card className="case-state-surface">
            <CardContent className="pt-6 pb-5">
              <div className="case-loading-content space-y-5">
                <div className="case-loading-symbol">
                  <div className="case-loading-ring" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h1 className="case-state-title">
                    {t('case.loading.title', 'Generating Your Case Roadmap')}
                  </h1>
                  <p className="text-sm text-muted-foreground" role="status" aria-live="polite">{stage}</p>
                </div>
                {guidanceMode === 'ai' && (
                  <div className="w-full space-y-2 text-left" aria-label={t('case.loading.phaseLabel', 'Guidance generation phases')}>
                    <div className={`flex items-center gap-2 text-sm ${!isSourceCheckPhase ? 'font-semibold text-primary' : 'text-muted-foreground'}`}>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current text-xs">1</span>
                      {t('case.loading.generationPhase', 'Building your case roadmap')}
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${isSourceCheckPhase ? 'font-semibold text-primary' : 'text-muted-foreground'}`}>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current text-xs">2</span>
                      {t('case.loading.sourceCheckPhase', 'Checking legal sources')}
                    </div>
                  </div>
                )}
                <div className="w-full space-y-1">
                  <div className="case-loading-progress">
                    <div
                      className="case-loading-progress-fill"
                      style={{ width: `${Math.max(2, streamProgress)}%` }}
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={streamProgress}
                      aria-label={stage}
                    />
                  </div>
                </div>
                {/* Keep cancellation readable and keyboard accessible. */}
                <button
                  onClick={recoveryDeadline.current !== undefined ? clearLocalAnswers : handleCancel}
                  className="case-state-cancel" data-testid="button-cancel-guidance-request"
                >
                  {t('case.loading.cancel', 'Cancel')}
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  if (guidanceTimedOut) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div data-skip-content tabIndex={-1} className="case-state-workspace">
          <Card className="case-state-surface">
            <CardContent className="pt-8 pb-8 px-8">
              <div className="space-y-6">
                <Alert
                  role="alert"
                  aria-live="assertive"
                  className="case-recovery-notice" data-testid="guidance-recovery-notice"
                >
                  {guidanceRecoveryError || guidanceRecoveryOffline ? <AlertCircle className="h-5 w-5" aria-hidden="true" /> : <Clock className="h-5 w-5" aria-hidden="true" />}
                  <h1 className="case-state-title">
                    {guidanceRecoveryOffline
                      ? t('case.loading.offlineRecoveryTitle', 'You appear to be offline')
                      : guidanceRecoveryError
                      ? t('case.loading.retryFailedTitle', 'That retry could not be completed')
                      : t('case.loading.timedOutTitle', 'Taking longer than usual')}
                  </h1>
                  <AlertDescription className="mt-4 text-muted-foreground">
                    {guidanceRecoveryOffline
                      ? t('case.loading.offlineRecovery', "We couldn't complete that recovery because your device is offline. Reconnect to the internet, then try again. Your answers are still here.")
                      : guidanceRecoveryError
                      ? t('case.loading.retryFailed', 'That attempt could not be completed. Your answers are still here, so you can try again with a new verification.')
                      : t('case.loading.timedOut', 'The guidance request took too long to finish. Your answers are still here, so you can try again without starting over.')}
                  </AlertDescription>
                </Alert>

                <div className="space-y-2">
                  <h2 className="text-xl font-semibold">
                    {t('case.loading.recoveryTitle', 'Choose how to continue')}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {t('case.loading.recoveryDescription', 'You can retry the personalized guidance, switch to a faster rules-based roadmap, or review your answers first.')}
                  </p>
                </div>

                <div className="case-recovery-actions grid gap-3">
                  <div className="case-recovery-verification">
                    <TurnstileCaptcha
                      key={retryCaptchaAttempt}
                      onVerify={setRetryCaptchaToken}
                      onExpire={() => setRetryCaptchaToken(null)}
                      onError={() => setRetryCaptchaToken(null)}
                    />
                    {!retryCaptchaToken && (
                      <p className="text-xs text-muted-foreground">
                        {t('case.loading.retryVerification', 'Complete the verification above to retry AI guidance.')}
                      </p>
                    )}
                  </div>
                  <Button
                    onClick={() => handleRetryGuidance('ai')}
                    disabled={!retryCaptchaToken}
                    className="w-full justify-start min-h-[48px]"
                    data-testid="button-retry-ai-guidance"
                  >
                    <RefreshCw className="mr-3 h-4 w-4" />
                    {t('case.loading.retryAI', 'Retry AI guidance')}
                  </Button>
                  <Button onClick={() => handleRetryGuidance('rules')} variant="outline" className="w-full justify-start min-h-[48px]" data-testid="button-use-rules-guidance">
                    <BookOpen className="mr-3 h-4 w-4" />
                    {t('case.loading.useRules', 'Use the faster rules-based roadmap')}
                  </Button>
                  <Button onClick={handleReviewTimedOutAnswers} variant="ghost" className="w-full justify-start min-h-[48px]" data-testid="button-review-guidance-answers">
                    <ClipboardList className="mr-3 h-4 w-4" />
                    {t('case.loading.reviewAnswers', 'Review my answers')}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  if (sessionExpired) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div data-skip-content tabIndex={-1} className="case-state-workspace">
          <Card className="case-state-surface">
            <CardContent className="pt-8 pb-8 px-8">
              <div className="case-expired-content space-y-5">
                <div className="case-expired-symbol">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <div className="space-y-2">
                  <h1 className="case-state-title">
                    {t('case.sessionExpired.title', 'Your session has expired')}
                  </h1>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t('case.sessionExpired.message', 'This guidance is no longer accessible because your browser session has ended. This is a privacy protection — your case details are never stored permanently.')}
                  </p>
                </div>
                <div className="flex flex-col items-center gap-2 pt-2 w-full">
                  <Button
                    className="w-full sm:w-auto"
                    onClick={() => {
                      setSessionExpired(false);
                      setShowQAFlow(true);
                    }}
                  >
                    {t('case.sessionExpired.cta', 'Start a new screener')}
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    {t('case.sessionExpired.subtext', 'Your new guidance will be just as detailed. It only takes a few minutes.')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  if (showQAFlow) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div data-skip-content tabIndex={-1} className={`case-intake-workspace mx-auto px-4 py-8${presentation === "conversation" ? " conversation-workspace" : ""}`}>
          <QAFlow
            key={formGeneration}
            presentation={presentation}
            onComplete={handleQAComplete}
            onCancel={handleCancelQAFlow}
            onFindLawyer={() => {
              setShowQAFlow(false);
              setShowPublicDefenderModal(true);
            }}
            onClearSession={handleClearSession}
            clearSessionDialog={
              <Dialog open={showClearConfirm} onOpenChange={setShowClearConfirm}>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-red-500" />
                      {t('case.clearSession.title')}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <p className="text-muted-foreground">
                      {t('case.clearSession.message')}
                    </p>
                    <div className="flex gap-3 justify-end">
                      <Button
                        variant="outline"
                        onClick={() => setShowClearConfirm(false)}
                        data-testid="button-cancel-clear-session"
                      >
                        {t('case.clearSession.cancel')}
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={confirmClearSession}
                        disabled={isClearingSession}
                        data-testid="button-confirm-clear-session"
                      >
                        {isClearingSession
                          ? t('case.clearSession.clearing')
                          : t('case.clearSession.confirm')}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            }
            initialData={reviewingTimedOutAnswers ? pendingGuidanceData : undefined}
            reviewAnswers={reviewingTimedOutAnswers}
            onFormDataChange={
              reviewingTimedOutAnswers ? handleTimedOutAnswersChange : undefined
            }
          />
        </div>
        <Footer />
      </div>
    );
  }

  if (guidanceResult) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div data-skip-content tabIndex={-1} className="case-results-workspace px-4 py-8">
          <BrowserSupport.Provider value={guidanceResult.browserTopics}>
          <GuidanceDashboard
            guidance={guidanceResult}
            onClose={() => handleAttemptClose(onExit)}
            onNewSession={handleNewSession}
            onShowPublicDefender={() => setShowPublicDefenderModal(true)}
            onShowLegalAid={() => setShowLegalAidModal(true)}
            onOhioVerified={setVerifiedOhioPlan}
            onExport={() => setHasExported(true)}
            guidanceMode={guidanceMode}
          />
          </BrowserSupport.Provider>
          <aside
            className="case-trusted-resources"
            aria-labelledby="trusted-resources-heading"
          >
            <h2 id="trusted-resources-heading" className="font-semibold text-foreground">
              {t('guidance.trustedResources.title', 'Check trusted help and sources')}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {t('guidance.trustedResources.description', 'Use local legal help for your situation, and review how OpenDefender builds and verifies this guidance.')}
            </p>
            <div className="flex flex-wrap gap-3 mt-3">
              <Link href="/legal-aid" className="text-sm font-semibold text-primary underline underline-offset-4">
                {t('navigation.intents.legalHelp.label', 'Find a lawyer or resources')}
              </Link>
              <Link href="/data-sources" className="text-sm font-semibold text-primary underline underline-offset-4">
                {t('navigation.intents.sources.label', 'Verify sources')}
              </Link>
            </div>
          </aside>
        </div>
        
        {/* Public Defender Search Modal */}
        <Dialog open={showPublicDefenderModal} onOpenChange={setShowPublicDefenderModal}>
          <DialogContent className="max-w-[95vw] md:max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                {t('home.publicDefenderSearch.title')}
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="flex gap-3">
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder={t('home.publicDefenderSearch.inputPlaceholder')}
                    value={pdZipCode}
                    onChange={(e) => setPdZipCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
                    onKeyPress={(e) => e.key === 'Enter' && handlePDSearch()}
                    className="border-2 border-blue-300 focus:border-blue-500"
                    data-testid="input-pd-zipcode"
                  />
                </div>
                <Button
                  onClick={handlePDSearch}
                  disabled={pdSearching || pdZipCode.length !== 5}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6"
                  data-testid="button-search-pd"
                >
                  {pdSearching ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      {t('home.publicDefenderSearch.searching')}
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      {t('home.publicDefenderSearch.searchButton')}
                    </>
                  )}
                </Button>
              </div>

              {pdError && (
                <Alert className="border-yellow-200 bg-yellow-50">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-800">
                    {pdError}
                  </AlertDescription>
                </Alert>
              )}

              {pdOffices.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {t('home.searchResults.foundOffices', { count: pdOffices.length, plural: pdOffices.length !== 1 ? 's' : '' })}
                  </h3>
                  
                  <div className="grid gap-4">
                    {pdOffices.map((office) => (
                      <PublicDefenderOfficeCard key={office.id} office={office} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Legal Aid Organizations Search Modal */}
        <Dialog open={showLegalAidModal} onOpenChange={setShowLegalAidModal}>
          <DialogContent className="max-w-[95vw] md:max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5" />
                {t('home.legalAidSearch.title')}
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              <Alert className="border-blue-200 bg-blue-50">
                <AlertDescription className="text-blue-800">
                  <div className="flex items-start gap-3">
                    <BrandShieldIcon size={16} className="mt-0.5 flex-shrink-0" />
                    <span>{t('home.legalAidSearch.alertMessage')}</span>
                  </div>
                </AlertDescription>
              </Alert>

              <div className="flex gap-3">
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder={t('home.legalAidSearch.inputPlaceholder')}
                    value={laZipCode}
                    onChange={(e) => setLaZipCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
                    onKeyPress={(e) => e.key === 'Enter' && handleLASearch()}
                    className="border-2 border-green-300 focus:border-green-500"
                    data-testid="input-la-zipcode"
                  />
                </div>
                <Button
                  onClick={handleLASearch}
                  disabled={laSearching || laZipCode.length !== 5}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold px-6"
                  data-testid="button-search-la"
                >
                  {laSearching ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      {t('home.legalAidSearch.searching')}
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      {t('home.legalAidSearch.searchButton')}
                    </>
                  )}
                </Button>
              </div>

              {laError && (
                <Alert className="border-yellow-200 bg-yellow-50">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-800">
                    {laError}
                  </AlertDescription>
                </Alert>
              )}

              {laOrganizations.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {t('home.legalAidSearch.resultsFound', { count: laOrganizations.length, plural: laOrganizations.length !== 1 ? 's' : '' })}
                  </h3>
                  
                  <div className="grid gap-4">
                    {laOrganizations.map((org) => (
                      <LegalAidOrganizationCard key={org.id} organization={org} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Exit Warning Dialog */}
        <Dialog open={warnBeforeLeaving && showExitWarning} onOpenChange={setShowExitWarning}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-muted-foreground" />
                {t('case.exitWarning.title')}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                {t('case.exitWarning.message')} {supportCopy([], i18n.language).exportNotice}
              </p>
              <div className="flex gap-3 justify-end">
                <Button
                  variant="outline"
                  onClick={handleProceedWithoutExport}
                  data-testid="button-proceed-without-export"
                >
                  {t('case.exitWarning.proceed')}
                </Button>
                <Button
                  onClick={handleExportFromWarning}
                  data-testid="button-export-and-stay"
                >
                  {t('case.exitWarning.export')}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* AI Unavailable Banner */}
      {aiUnavailable && (
        <div className="bg-amber-50 dark:bg-amber-950/50 border-b border-amber-200 dark:border-amber-800 px-4 py-3">
          <div className="max-w-4xl mx-auto flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
            <p className="text-sm text-amber-800 dark:text-amber-200">
              {aiStatus?.reason || 'AI features are temporarily unavailable due to high usage today. They will be restored at midnight UTC.'}
            </p>
          </div>
        </div>
      )}

      <div data-skip-content tabIndex={-1} className="case-entry">
        <section id="understand-charges" className="case-entry-hero scroll-mt-24">
          <div>
            <p className="case-kicker">{t('case.hero.title')}</p>
            <h1 data-testid="heading-case-title">{t('design.caseHeading')}</h1>
            <p className="case-entry-description" data-testid="text-case-description">{t('case.hero.description')}</p>
          </div>
          <div className="case-document-art" aria-hidden="true" />
        </section>
        <div className="case-entry-actions">
          <Button onClick={handleStartQA} disabled={!!aiUnavailable} data-testid="button-start-guidance">
            {t('case.hero.startButton')}
          </Button>
          <p>{t('case.hero.alternativeStartPrefix')}{" "}<Link href="/first-24-hours">{t('case.hero.alternativeStartLabel')}</Link>.</p>
        </div>
        <section className="case-entry-section" aria-labelledby="case-how-heading">
          <h2 id="case-how-heading" data-testid="heading-how-it-works">{t('case.howItWorks.title')}</h2>
          <div className="case-process">
            {[1, 2, 3, 4].map(number => <StepCard key={number} number={number}
              title={t(`case.howItWorks.step${number}Title`)} description={t(`case.howItWorks.step${number}Desc`)} />)}
          </div>
        </section>
        <section className="case-entry-section" aria-labelledby="case-privacy-heading">
          <h2 id="case-privacy-heading" data-testid="heading-privacy">{t('case.privacy.title')}</h2>
          <PrivacyGrid />
          <div className="case-entry-actions">
            <Button onClick={handleStartQA} disabled={!!aiUnavailable} data-testid="button-start-guidance-bottom">{t('case.privacy.getStartedButton')}</Button>
            <Link href="/rights-info" data-testid="button-learn-rights">{t('case.privacy.learnRightsButton')}</Link>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

function StepCard({ number, title, description }: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <div className="case-process-step">
      <span aria-hidden="true">{String(number).padStart(2, '0')}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function PrivacyGrid() {
  const { t } = useTranslation();

  const items = [
    {
      title: t('case.privacy.noStorageTitle'),
      description: t('case.privacy.noStorageDesc'),
    },
    {
      title: t('case.privacy.sessionOnlyTitle'),
      description: t('case.privacy.sessionOnlyDesc'),
    },
    {
      title: t('case.privacy.autoDeleteTitle'),
      description: t('case.privacy.autoDeleteDesc'),
    },
    {
      title: t('case.privacy.anonymousTitle'),
      description: t('case.privacy.anonymousDesc'),
    },
  ];

  return (
    <div className="case-privacy-list" data-testid="privacy-grid">
      {items.map((item, index) => (
        <div key={index} data-testid={`privacy-card-${index}`}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}

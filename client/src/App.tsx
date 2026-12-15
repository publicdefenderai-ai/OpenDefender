import { lazy, Suspense, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Switch, Route, Redirect, useLocation } from "wouter";
import { publicSessionCleared } from "./lib/guidance-recovery-storage";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { PageTransition } from "@/components/ui/page-transition";
import { NavigationGuardProvider } from "@/contexts/navigation-guard";
import { ChatProvider } from "@/contexts/chat-context";
import { AttorneyProvider } from "@/contexts/attorney-context";
import { ChatLauncher } from "@/components/chat/chat-launcher";
import { KeyboardShortcutsDialog } from "@/components/ui/keyboard-shortcuts-dialog";
import { PageTitle } from "@/components/navigation/page-title";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";
import { Loader2, X } from "lucide-react";
import ChatPage from "@/pages/chat";
import LegalGlossaryPage from "@/pages/legal-glossary";
import DocumentSummarizerPage from "@/pages/document-summarizer";
import { checkAttorneyPortalConfig } from "@/lib/attorney-api";
import "./i18n";

const AttorneyPortal = lazy(() => import("@/pages/attorney"));
const AttorneyVerify = lazy(() => import("@/pages/attorney/verify"));
const AttorneyDocuments = lazy(() => import("@/pages/attorney/documents"));
const DocumentWizard = lazy(() => import("@/pages/attorney/document-wizard"));
const AttorneyPlaybooks = lazy(() => import("@/pages/attorney/playbooks"));
const PlaybookDetail = lazy(() => import("@/pages/attorney/playbook-detail"));

const NotFound = lazy(() => import("@/pages/not-found"));
const UrgentHelp = lazy(() => import("@/pages/urgent-help"));
const Home = lazy(() => import("@/pages/home"));
const RightsInfo = lazy(() => import("@/pages/rights-info"));
const CaseGuidance = lazy(() => import("@/pages/case-guidance"));
const CourtLocator = lazy(() => import("@/pages/court-locator"));
const ImmigrationGuidance = lazy(() => import("@/pages/immigration-guidance"));
const DacaTps = lazy(() => import("@/pages/immigration/daca-tps"));
const WorkplaceRaids = lazy(() => import("@/pages/immigration/workplace-raids"));
const FamilyPlanning = lazy(() => import("@/pages/immigration/family-planning"));
const BondHearings = lazy(() => import("@/pages/immigration/bond-hearings"));
const FindAttorney = lazy(() => import("@/pages/immigration/find-attorney"));
const FindDetained = lazy(() => import("@/pages/immigration/find-detained"));
const KnowYourRights = lazy(() => import("@/pages/immigration/know-your-rights"));
const RaidsToolkit = lazy(() => import("@/pages/immigration/raids-toolkit"));
const AfterDeportation = lazy(() => import("@/pages/immigration/after-deportation"));
const DiversionPrograms = lazy(() => import("@/pages/diversion-programs"));
const CollateralConsequences = lazy(() => import("@/pages/collateral-consequences"));
const RecordExpungement = lazy(() => import("@/pages/record-expungement"));
const MissionStatement = lazy(() => import("@/pages/mission-statement"));
const CourtRecords = lazy(() => import("@/pages/court-records"));
const RecapExtensions = lazy(() => import("@/pages/recap-extensions"));
// SearchSeizure merged into /rights-info as a tab — route now redirects
const FriendsFamily = lazy(() => import("@/pages/friends-family"));
const FamilyToolkit = lazy(() => import("@/pages/friends-family-toolkit"));
const HowTo = lazy(() => import("@/pages/how-to"));
const Directory = lazy(() => import("@/pages/directory"));
const PrivacyPolicy = lazy(() => import("@/pages/privacy-policy"));
const Disclaimers = lazy(() => import("@/pages/disclaimers"));
const Statutes = lazy(() => import("@/pages/statutes"));
const DocumentLibrary = lazy(() => import("@/pages/document-library"));
const Resources = lazy(() => import("@/pages/resources"));
const LetterGeneratorPage = lazy(() => import("@/pages/letter-generator"));
// Attorney tool pages are only included in builds with the server-side portal
// feature flag enabled. Route access is resolved from the running server so a
// prebuilt client cannot drift from the server-side gate.
const ApiDocs = lazy(() => import("@/pages/api-docs"));
const Widgets = lazy(() => import("@/pages/widgets"));
const TechDocs = lazy(() => import("@/pages/tech-docs"));
const DataSources = lazy(() => import("@/pages/data-sources"));
const EmbedSearch = lazy(() => import("@/pages/embed/search"));
const EmbedRights = lazy(() => import("@/pages/embed/rights"));
const EmbedGlossary = lazy(() => import("@/pages/embed/glossary"));
const Bail = lazy(() => import("@/pages/bail"));
const PleaAgreements = lazy(() => import("@/pages/plea-agreements"));
const CaseTimeline = lazy(() => import("@/pages/case-timeline"));
const QuickReference = lazy(() => import("@/pages/quick-reference"));
const SupportHub = lazy(() => import("@/pages/support/index"));
const EmploymentSupport = lazy(() => import("@/pages/support/employment"));
const FinancesSupport = lazy(() => import("@/pages/support/finances"));
const CourtLogisticsSupport = lazy(() => import("@/pages/support/court-logistics"));
const MentalHealthSupport = lazy(() => import("@/pages/support/mental-health"));
const TransportationSupport = lazy(() => import("@/pages/support/transportation"));
const ChildcareSupport = lazy(() => import("@/pages/support/childcare"));
const HousingSupport = lazy(() => import("@/pages/support/housing"));
// Admin-only pages — not indexed, not linked in public nav
const AdminCitationReview = lazy(() => import("@/pages/admin/citation-review"));
const AdminAttorneyReview = lazy(() => import("@/pages/admin/attorney-review"));
const AdminProviderMetrics = lazy(() => import("@/pages/admin/provider-metrics"));
const AdminTexasSourceReview = lazy(() => import("@/pages/admin/texas-source-review"));
const FamilyCareSupport = lazy(() => import("@/pages/support/family-care"));
const ReputationSupport = lazy(() => import("@/pages/support/reputation"));
const ReentrySupport = lazy(() => import("@/pages/support/reentry"));
const PersonalHealthSupport = lazy(() => import("@/pages/support/personal-health"));
const RecordClearanceScreener = lazy(() => import("@/pages/support/record-clearance-screener"));
const PdIntakeForm = lazy(() => import("@/pages/support/pd-intake-form"));
const CourtDateGuide = lazy(() => import("@/pages/support/court-date-guide"));
const BailPreparation = lazy(() => import("@/pages/support/court-logistics/bail-preparation"));
const FirstTwentyFourHours = lazy(() => import("@/pages/first-24-hours"));
// CollateralConsequences merged into /support/reputation — route now redirects
const RightToCounsel = lazy(() => import("@/pages/right-to-counsel"));
const Warrants = lazy(() => import("@/pages/warrants"));
const ForAdvocates = lazy(() => import("@/pages/for-advocates"));
const MitigationBuilder = lazy(() => import("@/pages/for-advocates/mitigation-builder"));
const IntakeChecklist = lazy(() => import("@/pages/for-advocates/intake-checklist"));

function Router() {
  const [location] = useLocation();
  const [attorneyPortalEnabled, setAttorneyPortalEnabled] = useState<boolean | null>(null);
  const isAttorneyPath = location === "/attorney" || location.startsWith("/attorney/");

  useEffect(() => {
    if (!isAttorneyPath || attorneyPortalEnabled !== null) return;

    let isActive = true;
    checkAttorneyPortalConfig().then((enabled) => {
      if (isActive) setAttorneyPortalEnabled(enabled);
    });

    return () => {
      isActive = false;
    };
  }, [isAttorneyPath, attorneyPortalEnabled]);

  if (isAttorneyPath && attorneyPortalEnabled === null) {
    return <RouteLoading />;
  }

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/urgent-help">{() => <UrgentHelp />}</Route>
      <Route path="/urgent-help/arrested">{() => <UrgentHelp situation="arrested" />}</Route>
      <Route path="/urgent-help/charged">{() => <UrgentHelp situation="charged" />}</Route>
      <Route path="/urgent-help/family">{() => <UrgentHelp situation="family" />}</Route>
      <Route path="/rights-info" component={RightsInfo} />
      <Route path="/case-guidance" component={CaseGuidance} />
      <Route path="/court-locator" component={CourtLocator} />
      <Route path="/immigration-guidance" component={ImmigrationGuidance} />
      <Route path="/immigration-guidance/daca-tps" component={DacaTps} />
      <Route path="/immigration-guidance/workplace-raids" component={WorkplaceRaids} />
      <Route path="/immigration-guidance/family-planning" component={FamilyPlanning} />
      <Route path="/immigration-guidance/bond-hearings" component={BondHearings} />
      <Route path="/immigration-guidance/find-attorney" component={FindAttorney} />
      <Route path="/immigration-guidance/find-detained" component={FindDetained} />
      <Route path="/immigration-guidance/know-your-rights" component={KnowYourRights} />
      <Route path="/immigration-guidance/raids-toolkit" component={RaidsToolkit} />
      <Route path="/immigration-guidance/after-deportation" component={AfterDeportation} />
      <Route path="/legal-glossary" component={LegalGlossaryPage} />
      <Route path="/diversion-programs" component={DiversionPrograms} />
      <Route path="/record-expungement" component={RecordExpungement} />
      <Route path="/mission-statement" component={MissionStatement} />
      <Route path="/court-records" component={CourtRecords} />
      <Route path="/recap-extensions" component={RecapExtensions} />
      <Route path="/process"><Redirect to="/case-timeline" /></Route>
      <Route path="/case-timeline" component={CaseTimeline} />
      <Route path="/bail" component={Bail} />
      <Route path="/plea-agreements" component={PleaAgreements} />
      <Route path="/quick-reference-cards" component={QuickReference} />
      {/* Keep the legacy URL pointed at the canonical rights experience. */}
      <Route path="/quick-reference"><Redirect to="/rights-info" /></Route>
      <Route path="/search-seizure"><Redirect replace to="/rights-info#rights-search" /></Route>
      <Route path="/friends-family" component={FriendsFamily} />
      <Route path="/friends-family/toolkit" component={FamilyToolkit} />
      <Route path="/first-24-hours" component={FirstTwentyFourHours} />
      <Route path="/collateral-consequences" component={CollateralConsequences} />
      <Route path="/collateral-consequences-screener"><Redirect to="/collateral-consequences" /></Route>
      <Route path="/right-to-counsel" component={RightToCounsel} />
      <Route path="/warrants" component={Warrants} />
      <Route path="/for-advocates" component={ForAdvocates} />
      <Route path="/for-advocates/mitigation-builder" component={MitigationBuilder} />
      <Route path="/for-advocates/intake-checklist" component={IntakeChecklist} />
      <Route path="/directory" component={Directory} />
      <Route path="/how-to" component={HowTo} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/disclaimers" component={Disclaimers} />
      <Route path="/statutes" component={Statutes} />
      <Route path="/chat" component={ChatPage} />
      <Route path="/document-library" component={DocumentLibrary} />
      <Route path="/legal-aid" component={Resources} />
      <Route path="/resources"><Redirect to="/legal-aid" /></Route>
      <Route path="/support" component={SupportHub} />
      <Route path="/support/employment" component={EmploymentSupport} />
      <Route path="/support/finances" component={FinancesSupport} />
      <Route path="/support/court-logistics" component={CourtLogisticsSupport} />
      <Route path="/support/mental-health" component={MentalHealthSupport} />
      <Route path="/support/transportation" component={TransportationSupport} />
      <Route path="/support/childcare" component={ChildcareSupport} />
      <Route path="/support/housing" component={HousingSupport} />
      <Route path="/support/family-care" component={FamilyCareSupport} />
      <Route path="/support/reputation" component={ReputationSupport} />
      <Route path="/support/reputation/eligibility" component={RecordClearanceScreener} />
      <Route path="/support/reentry" component={ReentrySupport} />
      <Route path="/support/personal-health" component={PersonalHealthSupport} />
      <Route path="/support/court-logistics/intake-form" component={PdIntakeForm} />
      <Route path="/support/court-logistics/court-date-guide" component={CourtDateGuide} />
      <Route path="/support/court-logistics/bail-preparation" component={BailPreparation} />
      <Route path="/document-summarizer" component={DocumentSummarizerPage} />
      <Route path="/letter-generator" component={LetterGeneratorPage} />
      {attorneyPortalEnabled === true ? (
        <>
          <Route path="/attorney/documents/:templateId" component={DocumentWizard} />
          <Route path="/attorney/documents" component={AttorneyDocuments} />
          <Route path="/attorney/playbooks/:playbookId" component={PlaybookDetail} />
          <Route path="/attorney/playbooks" component={AttorneyPlaybooks} />
          <Route path="/attorney/verify" component={AttorneyVerify} />
          <Route path="/attorney" component={AttorneyPortal} />
        </>
      ) : (
        <>
          <Route path="/attorney"><Redirect to="/directory" /></Route>
          <Route path="/attorney/verify"><Redirect to="/directory" /></Route>
          <Route path="/attorney/documents"><Redirect to="/directory" /></Route>
          <Route path="/attorney/documents/:templateId"><Redirect to="/directory" /></Route>
          <Route path="/attorney/playbooks"><Redirect to="/directory" /></Route>
          <Route path="/attorney/playbooks/:playbookId"><Redirect to="/directory" /></Route>
        </>
      )}
      <Route path="/api-docs" component={ApiDocs} />
      <Route path="/widgets" component={Widgets} />
      <Route path="/tech-docs" component={TechDocs} />
      <Route path="/data-sources" component={DataSources} />
      <Route path="/terms"><Redirect to="/disclaimers" /></Route>
      <Route path="/embed/search" component={EmbedSearch} />
      <Route path="/embed/rights" component={EmbedRights} />
      <Route path="/embed/glossary" component={EmbedGlossary} />
      {/* Admin-only: not in public nav, not search-indexed, requires admin key */}
      <Route path="/admin/citation-review" component={AdminCitationReview} />
      <Route path="/admin/attorney-review" component={AdminAttorneyReview} />
      <Route path="/admin/provider-metrics" component={AdminProviderMetrics} />
      <Route path="/admin/texas-source-review" component={AdminTexasSourceReview} />
      <Route component={NotFound} />
    </Switch>
  );
}

function SkipNavigation() {
  const { t } = useTranslation();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
      data-testid="skip-navigation"
    >
      {t('common.skipToContent')}
    </a>
  );
}

function BetaBanner() {
  const [isDismissed, setIsDismissed] = useState(false);
  const { t } = useTranslation();

  if (isDismissed) {
    return null;
  }

  return (
    <div
      className="w-full bg-muted/80 border-b border-border py-2.5 px-4 print:hidden"
      data-testid="beta-banner"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <span className="shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
            {t('beta.label')}
          </span>
          <p className="min-w-0 max-w-full overflow-hidden text-sm text-muted-foreground truncate sm:whitespace-normal">
            <span className="hidden sm:inline">{t('beta.messageFull')}</span>
            <span className="sm:hidden block min-w-0 max-w-full truncate">{t('beta.messageShort')}</span>
          </p>
        </div>
        <button
          onClick={() => setIsDismissed(true)}
          className="shrink-0 p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          aria-label={t('common.close')}
          data-testid="beta-banner-dismiss"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function RouteLoading() {
  const { t } = useTranslation();

  return (
    <div
      className="flex min-h-[50vh] items-center justify-center bg-background px-4"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        <span>{t("common.loading", "Loading...")}</span>
      </div>
    </div>
  );
}

function App() {
  const [location] = useLocation();
  useKeyboardShortcuts();
  const [publicSession, setPublicSession] = useState(0);
  useEffect(() => {
    const clear = (event: Event) => {
      queryClient.removeQueries({ queryKey: ['/api/legal-guidance'] });
      if (!(event instanceof CustomEvent) || event.detail !== 'peer') return;
      // Drop the old view and pending callbacks only in affected public tools.
      const url = new URL(window.location.href);
      if (!/^\/(case-guidance|chat|document-summarizer)\/?$/.test(url.pathname)) return;
      if (url.searchParams.has('session')) {
        url.searchParams.delete('session');
        window.history.replaceState(window.history.state, '', url);
      }
      setPublicSession(value => value + 1);
    };
    window.addEventListener(publicSessionCleared, clear);
    return () => window.removeEventListener(publicSessionCleared, clear);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="public-defender-theme">
        <NavigationGuardProvider>
          <ChatProvider key={publicSession}>
            <AttorneyProvider>
              <TooltipProvider>
                <PageTitle />
                <Toaster />
                <SkipNavigation />
                <BetaBanner />
                <main
                  id="main-content"
                  tabIndex={-1}
                  className="mobile-nav-page-offset"
                  onFocus={event => {
                    // A framed page has its own header before the reading content.
                    if (event.target === event.currentTarget) {
                      event.currentTarget.querySelector<HTMLElement>("[data-skip-content]")?.focus();
                    }
                  }}
                >
                  <Suspense fallback={<RouteLoading />}>
                    <AnimatePresence mode="wait">
                      <PageTransition key={location}>
                        <Router />
                      </PageTransition>
                    </AnimatePresence>
                  </Suspense>
                </main>
                <MobileBottomNav />
                <ChatLauncher />
                <KeyboardShortcutsDialog />
              </TooltipProvider>
            </AttorneyProvider>
          </ChatProvider>
        </NavigationGuardProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;

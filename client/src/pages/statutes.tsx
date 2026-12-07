import "./statutes.css";
import { Link } from "wouter";
import { useState, useRef } from "react";
import { useQuery, type QueryFunctionContext } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { getLiveStatuteErrorKey } from "@/lib/live-statute-errors";
import { BookOpen, ExternalLink, AlertCircle, Loader2, ChevronDown, ChevronUp, Zap, FileText } from "lucide-react";

interface Statute {
  packageId?: string;
  title?: string;
  citation?: string;
  url?: string;
  dateIssued?: string;
  source?: string;
  summary?: string;
  penalties?: string;
  category?: string;
  content?: string;
}

interface StatuteSearchResult {
  success: boolean;
  jurisdiction?: string;
  count?: number;
  statutes: Statute[];
  source?: string;
  error?: string;
}

interface LiveStatuteLookup {
  success: boolean;
  statute?: {
    id: string;
    citation: string;
    jurisdiction: string;
    title: string;
    content: string;
    effectiveDate?: string;
    url?: string;
    chapter?: string;
    section: string;
  };
  error?: string;
}

const OPEN_STATUTE_STORAGE_PREFIX = 'open-defender:opened-statute:';

const US_STATES = [
  { code: 'AL', name: 'Alabama' },
  { code: 'AK', name: 'Alaska' },
  { code: 'AZ', name: 'Arizona' },
  { code: 'AR', name: 'Arkansas' },
  { code: 'CA', name: 'California' },
  { code: 'CO', name: 'Colorado' },
  { code: 'CT', name: 'Connecticut' },
  { code: 'DE', name: 'Delaware' },
  { code: 'DC', name: 'District of Columbia' },
  { code: 'FL', name: 'Florida' },
  { code: 'GA', name: 'Georgia' },
  { code: 'HI', name: 'Hawaii' },
  { code: 'ID', name: 'Idaho' },
  { code: 'IL', name: 'Illinois' },
  { code: 'IN', name: 'Indiana' },
  { code: 'IA', name: 'Iowa' },
  { code: 'KS', name: 'Kansas' },
  { code: 'KY', name: 'Kentucky' },
  { code: 'LA', name: 'Louisiana' },
  { code: 'ME', name: 'Maine' },
  { code: 'MD', name: 'Maryland' },
  { code: 'MA', name: 'Massachusetts' },
  { code: 'MI', name: 'Michigan' },
  { code: 'MN', name: 'Minnesota' },
  { code: 'MS', name: 'Mississippi' },
  { code: 'MO', name: 'Missouri' },
  { code: 'MT', name: 'Montana' },
  { code: 'NE', name: 'Nebraska' },
  { code: 'NV', name: 'Nevada' },
  { code: 'NH', name: 'New Hampshire' },
  { code: 'NJ', name: 'New Jersey' },
  { code: 'NM', name: 'New Mexico' },
  { code: 'NY', name: 'New York' },
  { code: 'NC', name: 'North Carolina' },
  { code: 'ND', name: 'North Dakota' },
  { code: 'OH', name: 'Ohio' },
  { code: 'OK', name: 'Oklahoma' },
  { code: 'OR', name: 'Oregon' },
  { code: 'PA', name: 'Pennsylvania' },
  { code: 'RI', name: 'Rhode Island' },
  { code: 'SC', name: 'South Carolina' },
  { code: 'SD', name: 'South Dakota' },
  { code: 'TN', name: 'Tennessee' },
  { code: 'TX', name: 'Texas' },
  { code: 'UT', name: 'Utah' },
  { code: 'VT', name: 'Vermont' },
  { code: 'VA', name: 'Virginia' },
  { code: 'WA', name: 'Washington' },
  { code: 'WV', name: 'West Virginia' },
  { code: 'WI', name: 'Wisconsin' },
  { code: 'WY', name: 'Wyoming' },
];

async function fetchStatuteSearch({ queryKey, signal }: QueryFunctionContext): Promise<StatuteSearchResult> {
  const response = await fetch(String(queryKey[0]), { credentials: 'include', signal });
  if (!response.ok) throw new Error('Statute search unavailable');
  const data = await response.json();
  // Only an explicitly successful collection can produce an empty-results state.
  if (data?.success !== true || !Array.isArray(data.statutes) ||
      data.statutes.some((item: unknown) => !item || typeof item !== 'object' || Array.isArray(item))) {
    throw new Error('Invalid statute search response');
  }
  return data;
}

function StatuteResultsSummary({ count, source, onClear }: { count: number; source?: string; onClear?: () => void }) {
  const { t } = useTranslation();
  return count === 0 ? (
    <div className="statutes-empty" data-testid="statutes-empty">
      <p role="status">{t('statutes.feedback.emptyTitle')}</p>
      <p className="text-sm text-muted-foreground">{t('statutes.feedback.emptyHint')}</p>
      {onClear && <Button variant="outline" onClick={onClear}>{t('statutes.feedback.clear')}</Button>}
    </div>
  ) : <div role="status" className="mb-4 text-sm text-muted-foreground">
    {t('statutes.feedback.results', { count })}{source && ` · ${t('statutes.feedback.source')}: ${source}`}
  </div>;
}

interface StatuteResponseErrorAlertProps {
  onRetry?: () => void;
  retryTestId?: string;
  isRetrying?: boolean;
}

function StatuteResponseErrorAlert({
  onRetry,
  retryTestId = "button-retry-state-statutes",
  isRetrying = false,
}: StatuteResponseErrorAlertProps) {
  const { t } = useTranslation();

  return (
    <Alert variant="default" className="statutes-error" data-testid="statute-response-error">
      <AlertCircle className="h-4 w-4" />
      <AlertDescription className={onRetry ? "flex flex-col items-start gap-3 sm:flex-row sm:items-center" : undefined}>
        <span>{t('statutes.errors.loadFailed')}</span>
        {onRetry && (
          <Button
            type="button"
            variant="outline"
            onClick={onRetry}
            disabled={isRetrying}
            className="w-full sm:w-auto"
            data-testid={retryTestId}
          >
            {isRetrying && <Loader2 className="h-4 w-4 animate-spin" />}
            {t('statutes.errors.retry')}
          </Button>
        )}
      </AlertDescription>
    </Alert>
  );
}

export default function StatutesPage() {
  const { t } = useTranslation();
  const [selectedState, setSelectedState] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [activeSearchQuery, setActiveSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<string>('federal');

  const [citationInput, setCitationInput] = useState('');
  const [activeCitation, setActiveCitation] = useState('');

  const federalUrl = activeSearchQuery
    ? `/api/statutes/federal?q=${encodeURIComponent(activeSearchQuery)}`
    : '/api/statutes/federal';

  const stateUrl = selectedState
    ? activeSearchQuery
      ? `/api/statutes/${selectedState}?q=${encodeURIComponent(activeSearchQuery)}`
      : `/api/statutes/${selectedState}`
    : '';

  const {
    data: federalStatutes,
    isLoading: loadingFederal,
    isFetching: fetchingFederal,
    refetch: refetchFederalStatutes,
    error: federalError,
  } = useQuery<StatuteSearchResult>({
    queryKey: [federalUrl],
    queryFn: fetchStatuteSearch,
    retry: false,
  });

  const {
    data: stateStatutes,
    isLoading: loadingState,
    isFetching: fetchingState,
    error: stateError,
    refetch: refetchStateStatutes,
  } = useQuery<StatuteSearchResult>({
    queryKey: [stateUrl],
    queryFn: fetchStatuteSearch,
    enabled: !!selectedState,
    retry: false,
  });

  const {
    data: citationResult,
    isFetching: loadingCitation,
    refetch: refetchCitation,
    error: citationError,
  } = useQuery<LiveStatuteLookup>({
    queryKey: [`/api/openlaws/citation/${encodeURIComponent(activeCitation)}`],
    enabled: !!activeCitation,
  });

  const handleSearch = () => {
    if (searchQuery === activeSearchQuery) {
      if (activeTab === 'federal') void refetchFederalStatutes();
      else if (selectedState) void refetchStateStatutes();
    } else setActiveSearchQuery(searchQuery);
  };

  const handleStateRetry = () => {
    if (selectedState) {
      void refetchStateStatutes();
    }
  };

  const handleCitationLookup = () => {
    if (loadingCitation) return;
    if (citationInput.trim()) {
      if (citationInput.trim() === activeCitation) void refetchCitation();
      else setActiveCitation(citationInput.trim());
    }
  };

  const clearSearch = () => { setSearchQuery(''); setActiveSearchQuery(''); searchInputRef.current?.focus(); };
  const displayStatutes = activeTab === 'federal' ? federalStatutes : stateStatutes;

  const filteredStatutes = displayStatutes?.statutes || [];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <section data-skip-content tabIndex={-1} className="statutes-opening statutes-width">
        <div>
          <h1 data-testid="heading-statutes">{t('statutes.reader.heading')} <span>{t('statutes.reader.accent')}</span></h1>
          <p>{t('statutes.reader.intro')}</p>
        </div>
        <aside aria-labelledby="citation-example">
          <h2 id="citation-example">{t('statutes.reader.example')}</h2>
          <p className="statutes-example">18 U.S.C. § 1343</p>
          <dl>
            <div><dt>18</dt><dd>{t('statutes.reader.title')}</dd></div>
            <div><dt>U.S.C.</dt><dd>{t('statutes.reader.code')}</dd></div>
            <div><dt>§ 1343</dt><dd>{t('statutes.reader.section')}</dd></div>
          </dl>
        </aside>
      </section>
      <div className="statutes-width statutes-workspace flex-1">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="statutes-modes">
            <TabsTrigger value="federal" data-testid="tab-federal">{t('statutes.reader.federal')}</TabsTrigger>
            <TabsTrigger value="state" data-testid="tab-state">{t('statutes.reader.state')}</TabsTrigger>
            <TabsTrigger value="lookup" data-testid="tab-lookup">{t('statutes.reader.lookup')}</TabsTrigger>
          </TabsList>
          {activeTab !== 'lookup' && <form className="statutes-search" onSubmit={event => { event.preventDefault(); handleSearch(); }}>
            <label htmlFor="statutes-query">{t('statutes.reader.query')}</label>
            <div>
              <Input ref={searchInputRef} id="statutes-query" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} data-testid="input-search-statutes" />
              <Button type="submit" data-testid="button-search">{t('statutes.reader.search')}</Button>
            </div>
          </form>}
          <TabsContent value="federal" className="mt-6">
            {loadingFederal || fetchingFederal ? (
              <div className="space-y-4" role="status" aria-label={t("statutes.feedback.searching")}>
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="editorial-card">
                    <CardHeader>
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-1/2 mt-1" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-5/6" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : federalError || federalStatutes?.error ? (
              <StatuteResponseErrorAlert onRetry={() => void refetchFederalStatutes()} isRetrying={fetchingFederal} retryTestId="button-retry-federal-statutes" />
            ) : (
              <>
                <StatuteResultsSummary count={filteredStatutes.length} source={federalStatutes?.source} onClear={activeSearchQuery ? clearSearch : undefined} />
                <div className="grid gap-4">
                  {filteredStatutes.map((statute, index) => (
                    <StatuteCard key={statute.packageId || index} statute={statute} />
                  ))}
                </div>
              </>
            )}
          </TabsContent>

          <TabsContent value="state" className="mt-6">
            <div className="mb-6">
              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger aria-label={t("statutes.feedback.selectState")} className="w-full max-w-xs" data-testid="select-state">
                  <SelectValue placeholder={t("statutes.feedback.selectState")} />
                </SelectTrigger>
                <SelectContent>
                  {US_STATES.map(state => (
                    <SelectItem key={state.code} value={state.code}>
                      {state.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {!selectedState ? (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  {t("statutes.feedback.chooseState")}
                </AlertDescription>
              </Alert>
            ) : loadingState || fetchingState ? (
              <div className="space-y-4" role="status" aria-label={t("statutes.feedback.searching")}>
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="editorial-card">
                    <CardHeader>
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-1/2 mt-1" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-5/6" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : stateError || stateStatutes?.error ? (
              <StatuteResponseErrorAlert
                onRetry={handleStateRetry}
                isRetrying={fetchingState}
              />
            ) : (
              <>
                <StatuteResultsSummary count={filteredStatutes.length} source={stateStatutes?.source} onClear={activeSearchQuery ? clearSearch : undefined} />
                <div className="grid gap-4">
                  {filteredStatutes.map((statute, index) => (
                    <StatuteCard key={index} statute={statute} />
                  ))}
                </div>
              </>
            )}
          </TabsContent>

          <TabsContent value="lookup" className="mt-6">
            <div className="max-w-2xl">
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Live Citation Lookup</h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Enter any statute citation to retrieve the full official text directly from OpenLaws. 
                  Try formats like <span className="font-mono text-xs bg-muted px-1 py-0.5 rounded">Cal. Penal Code § 242</span>, <span className="font-mono text-xs bg-muted px-1 py-0.5 rounded">18 U.S.C. § 1343</span>, or <span className="font-mono text-xs bg-muted px-1 py-0.5 rounded">Tex. Penal Code § 22.01</span>.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Input
                    aria-label={t("statutes.feedback.citationLabel")}
                    placeholder="e.g. Cal. Penal Code § 242"
                    value={citationInput}
                    onChange={(e) => setCitationInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCitationLookup()}
                    data-testid="input-citation-lookup"
                    className="min-h-[44px] flex-1"
                  />
                  <Button
                    onClick={handleCitationLookup}
                    disabled={!citationInput.trim() || loadingCitation}
                    className="min-h-[44px] sm:w-auto"
                    data-testid="button-citation-lookup"
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    {t("statutes.feedback.lookUp")}
                  </Button>
                </div>
              </div>

              {loadingCitation && (
                <div
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                  data-testid="citation-loading-status"
                  className="flex items-center gap-3 py-8 text-muted-foreground"
                >
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  <span>{t('statutes.liveText.fetching')}</span>
                </div>
              )}

              {!loadingCitation && (citationError || citationResult?.error) && (
                <Alert
                  variant="default" className="statutes-error"
                  aria-live="assertive"
                  aria-atomic="true"
                >
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    {t(`statutes.errors.${getLiveStatuteErrorKey(citationError, citationResult?.error)}`, {
                      citation: activeCitation,
                    })}
                  </AlertDescription>
                </Alert>
              )}

              {citationResult && !loadingCitation && !citationError && !citationResult.error && (
                citationResult.success && citationResult.statute ? (
                  <Card className="editorial-card" data-testid="card-citation-result">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2">
                            {citationResult.statute.title}
                          </CardTitle>
                          <div className="flex flex-wrap gap-2 items-center">
                            <Badge variant="secondary">{citationResult.statute.citation}</Badge>
                            <Badge variant="outline">{citationResult.statute.jurisdiction}</Badge>
                            {citationResult.statute.section && (
                              <Badge variant="outline">§ {citationResult.statute.section}</Badge>
                            )}
                          </div>
                        </div>
                        {citationResult.statute.url && (
                          <Button variant="ghost" size="sm" asChild>
                            <a href={citationResult.statute.url} target="_blank" rel="noopener noreferrer" aria-label={t("statutes.reader.official") + " · " + citationResult.statute.citation}>
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      {citationResult.statute.content && (
                        <div>
                          <h4 className="font-semibold text-sm mb-2 flex items-center gap-1.5">
                            <FileText className="h-4 w-4 text-primary" />
                            Statute Text
                          </h4>
                          <div className="bg-muted/50 rounded-lg p-4 text-sm leading-relaxed whitespace-pre-wrap font-mono border border-border/50">
                            {citationResult.statute.content}
                          </div>
                        </div>
                      )}
                      {citationResult.statute.effectiveDate && (
                        <p className="text-xs text-muted-foreground mt-3">
                          Effective: {new Date(citationResult.statute.effectiveDate).toLocaleDateString()}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground mt-2">
                        Source: OpenLaws · {citationResult.statute.jurisdiction} Statutes
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <Alert
                    variant="default" className="statutes-error"
                    aria-live="assertive"
                    aria-atomic="true"
                  >
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      {t('statutes.errors.citationNotFound', { citation: activeCitation })}
                    </AlertDescription>
                  </Alert>
                )
              )}

              {!activeCitation && !loadingCitation && (
                <div className="editorial-surface rounded-lg border-dashed p-8 text-center text-muted-foreground">
                  <BookOpen className="h-10 w-10 mx-auto mb-3 opacity-40" />
                  <p className="text-sm">{t("statutes.feedback.citationHint")}</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
        <nav className="statutes-related" aria-label={t('statutes.reader.related')}>
          <Link href="/legal-glossary">{t('statutes.reader.glossary')}</Link>
          <Link href="/right-to-counsel">{t('statutes.reader.counsel')}</Link>
          <Link href="/data-sources">{t('statutes.reader.sources')}</Link>
        </nav>
      </div>

      <Footer />
    </div>
  );
}

function StatuteCard({ statute }: { statute: Statute }) {
  const { t } = useTranslation();
  const citationKey = (statute.citation || 'unknown').replace(/[^a-z0-9]/gi, '-').toLowerCase();
  const openedStatuteStorageKey = `${OPEN_STATUTE_STORAGE_PREFIX}${citationKey}`;
  const wasOpened = () => {
    if (typeof window === 'undefined') return false;

    try {
      return window.sessionStorage.getItem(openedStatuteStorageKey) === 'true';
    } catch {
      return false;
    }
  };
  const [showFullText, setShowFullText] = useState(wasOpened);
  const [fetchEnabled, setFetchEnabled] = useState(wasOpened);

  const {
    data: liveData,
    isFetching: loadingLive,
    refetch: refetchLive,
    error: liveError,
  } = useQuery<LiveStatuteLookup>({
    queryKey: [`/api/openlaws/citation/${encodeURIComponent(statute.citation || '')}`],
    enabled: fetchEnabled && !!statute.citation,
  });

  const handleToggleFullText = () => {
    if (!showFullText) {
      setFetchEnabled(true);
    }

    const nextShowFullText = !showFullText;
    setShowFullText(nextShowFullText);

    try {
      if (nextShowFullText) {
        window.sessionStorage.setItem(openedStatuteStorageKey, 'true');
      } else {
        window.sessionStorage.removeItem(openedStatuteStorageKey);
      }
    } catch {
      // Keep the card usable when browser storage is unavailable.
    }
  };

  const liveContent = liveData?.statute?.content;
  const liveFailureKey = getLiveStatuteErrorKey(liveError, liveData?.error);

  return (
    <article className="statutes-result" data-testid={`card-statute-${citationKey}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">
              {statute.title || t('statutes.reader.untitled')}
            </CardTitle>
            <div className="flex flex-wrap gap-2 items-center">
              {statute.citation && (
                <Badge variant="secondary" data-testid={`badge-citation-${statute.citation}`}>
                  {statute.citation}
                </Badge>
              )}
              {statute.category && (
                <Badge variant="outline">
                  {statute.category.replace(/_/g, ' ')}
                </Badge>
              )}
            </div>
          </div>
          {statute.url && (
            <Button
              variant="ghost"
              size="sm"
              asChild
              data-testid={`button-view-statute-${citationKey}`}
            >
              <a href={statute.url} target="_blank" rel="noopener noreferrer" aria-label={t("statutes.reader.official") + " · " + (statute.citation || statute.title || "")}>
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {statute.summary && (
          <div className="mb-4">
            <h4 className="font-semibold text-sm mb-1">{t('statutes.reader.summary')}</h4>
            <p className="text-sm text-muted-foreground">{statute.summary}</p>
          </div>
        )}
        {statute.penalties && (!statute.citation || showFullText) && (
          <div className="mb-4">
            <h4 className="font-semibold text-sm mb-1">{t('statutes.reader.penalties')}</h4>
            <p className="text-sm text-muted-foreground">{statute.penalties}</p>
          </div>
        )}
        {statute.dateIssued && (
          <div className="text-xs text-muted-foreground mb-3">
            Date Issued: {new Date(statute.dateIssued).toLocaleDateString()}
          </div>
        )}

        {statute.citation && (
          <>
            <Separator className="my-3" />
            <Button
              variant="ghost"
              size="sm"
              aria-expanded={showFullText}
              onClick={handleToggleFullText}
              className="text-primary hover:text-primary/80 p-0 h-auto font-medium"
              data-testid={`button-full-text-${citationKey}`}
            >
              {showFullText ? (
                <>
                  <ChevronUp className="h-4 w-4 mr-1" />
                  Hide Full Text
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4 mr-1" />
                  Read Full Statute Text
                </>
              )}
            </Button>

            {showFullText && (
              <div className="mt-3">
                {loadingLive ? (
                  <div
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                    data-testid="statute-card-loading-status"
                    className="flex items-center gap-2 py-4 text-muted-foreground text-sm"
                  >
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{t('statutes.liveText.fetching')}</span>
                  </div>
                ) : liveContent ? (
                  <div>
                    <div className="bg-muted/50 rounded-lg p-4 text-sm leading-relaxed whitespace-pre-wrap border border-border/50 max-h-80 overflow-y-auto">
                      {liveContent}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Live text via OpenLaws · {liveData?.statute?.jurisdiction} Statutes
                    </p>
                  </div>
                ) : liveError || liveData?.error ? (
                  <Alert
                    variant="default" className="statutes-error"
                    aria-live="assertive"
                    aria-atomic="true"
                  >
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      {t(`statutes.errors.${liveFailureKey}`, { citation: statute.citation })}
                      {liveFailureKey === 'citationFailed' && <div className="mt-3"><Button variant="outline" onClick={() => void refetchLive()}>{t('statutes.errors.retry')}</Button></div>}
                      {liveFailureKey !== 'citationFailed' && statute.url && (
                        <> <a href={statute.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">View the official source.</a></>
                      )}
                    </AlertDescription>
                  </Alert>
                ) : statute.content ? (
                  <div className="bg-muted/50 rounded-lg p-4 text-sm leading-relaxed whitespace-pre-wrap border border-border/50 max-h-80 overflow-y-auto">
                    {statute.content}
                  </div>
                ) : liveData && !liveData.success ? (
                  <p className="text-sm text-muted-foreground py-2">
                    Full text not available for this citation. 
                    {statute.url && (
                      <> View it at <a href={statute.url} target="_blank" rel="noopener noreferrer" className="text-primary underline">the official source</a>.</>
                    )}
                  </p>
                ) : null}
              </div>
            )}
          </>
        )}
      </CardContent>
    </article>
  );
}

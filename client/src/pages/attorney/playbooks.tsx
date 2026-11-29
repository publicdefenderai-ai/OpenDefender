import { useEffect, useState } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import { VerificationGuard } from "@/components/attorney/verification-guard";
import { SessionTimer } from "@/components/attorney/session-timer";
import { useAttorneySession } from "@/hooks/use-attorney-session";
import type { PlaybookSummary } from "@shared/playbooks/schema";
import { attorneyPlaybooksDesign } from "@/locales/attorney-playbooks-design";
import "./playbooks.css";

function useCopy() {
  const { i18n } = useTranslation();
  const language = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  return { copy: attorneyPlaybooksDesign[language === "es" || language === "zh" ? language : "en"], language };
}

interface Phase { id: string; label: string; description: string; ids: string[]; }
const CRIMINAL_PHASES: Phase[] = [
  {
    id: "arrest",
    label: "Arrest & Initial Proceedings",
    description: "First appearances, bail, and early case strategy",
    ids: ["arraignment", "bail-bond"],
  },
  {
    id: "misdemeanor",
    label: "Misdemeanor Cases",
    description: "Traffic matters, minor criminal charges, and lower-level offenses",
    ids: ["fare-evasion", "disorderly-conduct", "reckless-driving-dwls", "theft-shoplifting", "misdemeanor-dv"],
  },
  {
    id: "drug-dui",
    label: "Drug & DUI Cases",
    description: "Controlled substances, impaired driving, and diversion pathways",
    ids: ["drug-possession", "drug-distribution", "dui-dwi"],
  },
  {
    id: "felony",
    label: "Felony Cases",
    description: "Serious violent and weapons charges requiring intensive preparation",
    ids: ["felony-assault", "weapons-firearms", "resisting-obstruction"],
  },
  {
    id: "post",
    label: "Sentencing, Supervision & Post-Conviction",
    description: "Sentencing advocacy, probation violations, and post-conviction relief",
    ids: ["sentencing-mitigation", "probation-violations", "post-conviction-relief"],
  },
];

const IMMIGRATION_PHASES: Phase[] = [
  {
    id: "detention",
    label: "Detention & Enforcement",
    description: "ICE detention, emergency bond hearings, and workplace enforcement",
    ids: ["ice-detention-bond", "workplace-raid"],
  },
  {
    id: "proceedings",
    label: "Removal Proceedings",
    description: "Immigration court hearings, master calendar, and expedited removal",
    ids: ["master-calendar", "expedited-removal"],
  },
  {
    id: "asylum",
    label: "Asylum & Protection Claims",
    description: "Defensive asylum, withholding of removal, and CAT protection",
    ids: ["defensive-asylum", "withholding-cat"],
  },
  {
    id: "relief",
    label: "Relief & Status Applications",
    description: "Cancellation, adjustment, DACA/TPS, and victim-based relief",
    ids: ["cancellation-of-removal", "adjustment-of-status", "daca-tps-lapse", "u-visa-t-visa", "vawa-self-petition"],
  },
  {
    id: "appeals",
    label: "Post-Order & Appeals",
    description: "Motions to reopen or reconsider after a final order",
    ids: ["motion-to-reopen"],
  },
];


function PlaybookRow({ playbook }: { playbook: PlaybookSummary }) {
  return (
    <Link className="playbook-catalog-row" href={`/attorney/playbooks/${playbook.id}`} lang="en">
      <div><h3>{playbook.name}</h3><p>{playbook.tagline}</p></div>
      <div className="playbook-catalog-meta">
        <span>{playbook.difficultyLevel.charAt(0).toUpperCase() + playbook.difficultyLevel.slice(1)}</span>
        {playbook.typicalTimeline && <span>{playbook.typicalTimeline}</span>}
      </div>
    </Link>
  );
}

function CategoryPlaybooks({ category }: { category: "criminal" | "immigration" }) {
  const { copy } = useCopy();
  const [playbooks, setPlaybooks] = useState<PlaybookSummary[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    async function load() {
      try {
        const res = await fetch(`/api/attorney/playbooks?category=${category}`, { credentials: "include", signal: controller.signal });
        const data = await res.json();
        if (!res.ok || !data.success || !Array.isArray(data.playbooks)) throw new Error("Unavailable");
        if (!controller.signal.aborted) { setPlaybooks(data.playbooks); setStatus("ready"); }
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    }
    load();
    return () => controller.abort();
  }, [category, attempt]);

  if (status === "loading") return <p className="playbook-catalog-state" role="status">{copy.loading}</p>;
  if (status === "error") return <div className="playbook-catalog-state" role="alert"><p>{copy.error}</p><Button variant="outline" onClick={() => setAttempt(n => n + 1)}>{copy.retry}</Button></div>;
  if (!playbooks.length) return <p className="playbook-catalog-state" role="status">{copy.empty}</p>;

  const phases = category === "criminal" ? CRIMINAL_PHASES : IMMIGRATION_PHASES;
  const assigned = new Set(phases.flatMap(phase => phase.ids));
  const groups = phases.map(phase => ({ ...phase, english: true, rows: phase.ids.map(id => playbooks.find(p => p.id === id)).filter((p): p is PlaybookSummary => !!p) })).filter(phase => phase.rows.length);
  const others = playbooks.filter(p => !assigned.has(p.id));
  if (others.length) groups.push({ id: "other", label: copy.other, description: copy.otherDescription, ids: others.map(p => p.id), english: false, rows: others });

  return <>
    <nav className="playbook-catalog-nav" aria-label={copy.navigation}>
      {groups.map(group => <a key={group.id} lang={group.english ? "en" : undefined} href={`#playbooks-${category}-${group.id}`} onClick={() => document.getElementById(`playbooks-${category}-${group.id}`)?.focus()}>{group.label}</a>)}
    </nav>
    {groups.map(group => <section className="playbook-catalog-group" key={group.id} aria-labelledby={`playbooks-${category}-${group.id}`}>
      <div className="playbook-catalog-group-intro" lang={group.english ? "en" : undefined}>
        <h2 id={`playbooks-${category}-${group.id}`} tabIndex={-1}>{group.label}</h2>
        <p>{group.description}</p><span className="playbook-catalog-count" lang="en">{group.rows.length} {group.rows.length === 1 ? "playbook" : "playbooks"}</span>
      </div>
      <div>{group.rows.map(playbook => <PlaybookRow key={playbook.id} playbook={playbook} />)}</div>
    </section>)}
  </>;
}

function PlaybooksContent() {
  useScrollToTop();
  const { t } = useTranslation();
  const { copy, language } = useCopy();
  const { endSession } = useAttorneySession();
  return <div className="min-h-screen bg-background">
    <Header />
    <div className="playbook-catalog" data-skip-content tabIndex={-1}>
      <div className="playbook-catalog-top">
        <Link href="/attorney">{t("attorneyPortal.verify.backToPortal", "Back to Attorney Portal")}</Link>
        <SessionTimer variant="inline" />
      </div>
      <header className="playbook-catalog-heading">
        <h1>{t("attorneyPortal.playbooks.title", "Case Playbooks")}</h1>
        <p>{t("attorneyPortal.playbooks.subtitle", "Stage-by-stage strategic roadmaps for criminal and immigration defense.")}</p>
      </header>
      <p className="playbook-catalog-notice">{copy.estimates}</p>
      {language !== "en" && <p className="playbook-catalog-language">{copy.english}</p>}
      <Tabs defaultValue="criminal">
        <TabsList className="playbook-catalog-tabs">
          <TabsTrigger value="criminal">{t("attorneyPortal.documents.criminal", "Criminal")}</TabsTrigger>
          <TabsTrigger value="immigration">{t("attorneyPortal.documents.immigration", "Immigration")}</TabsTrigger>
        </TabsList>
        <TabsContent value="criminal"><CategoryPlaybooks category="criminal" /></TabsContent>
        <TabsContent value="immigration"><CategoryPlaybooks category="immigration" /></TabsContent>
      </Tabs>
      <div className="playbook-catalog-session"><p>{copy.session}</p><Button variant="outline" onClick={endSession}>{t("attorneyPortal.documents.endSession", "End Session")}</Button></div>
    </div>
    <Footer />
  </div>;
}

export default function AttorneyPlaybooks() {
  return <VerificationGuard><PlaybooksContent /></VerificationGuard>;
}

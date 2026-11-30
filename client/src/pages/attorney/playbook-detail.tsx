import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "wouter";
import { useTranslation } from "react-i18next";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { VerificationGuard } from "@/components/attorney/verification-guard";
import { SessionTimer } from "@/components/attorney/session-timer";
import { useAttorneySession } from "@/hooks/use-attorney-session";
import { attorneyPlaybookDetailDesign } from "@/locales/attorney-playbook-detail-design";
import type { Playbook } from "@shared/playbooks/schema";
import "./playbook-detail.css";

function PlaybookDetailContent() {
  useScrollToTop();
  const { i18n } = useTranslation();
  const language = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const copy = attorneyPlaybookDetailDesign[language === "es" || language === "zh" ? language : "en"];
  const { endSession } = useAttorneySession();
  const { playbookId } = useParams<{ playbookId: string }>();
  const [playbook, setPlaybook] = useState<Playbook | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    setPlaybook(null);
    fetch(`/api/attorney/playbooks/${encodeURIComponent(playbookId || "")}`, {
      credentials: "include", signal: controller.signal,
    }).then(async (response) => {
      const data = await response.json();
      if (!response.ok || !data.success || !data.playbook || !Array.isArray(data.playbook.stages)) throw new Error("Unavailable");
      if (!controller.signal.aborted) setPlaybook(data.playbook);
    }).catch(() => {
      if (!controller.signal.aborted) setError(true);
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [playbookId, attempt]);

  useEffect(() => {
    let snapshot: Array<[HTMLDetailsElement, boolean]> | null = null;
    const before = () => {
      if (snapshot) return;
      snapshot = Array.from(root.current?.querySelectorAll("details") || []).map((element) => [element, element.open]);
      snapshot.forEach(([element]) => { element.open = true; });
    };
    const after = () => {
      snapshot?.forEach(([element, open]) => { element.open = open; });
      snapshot = null;
    };
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => { after(); window.removeEventListener("beforeprint", before); window.removeEventListener("afterprint", after); };
  }, [playbook]);

  function jump(id: string) {
    const target = document.getElementById(id);
    const details = target?.querySelector("details");
    if (details) details.open = true;
    window.history.replaceState(null, "", `#${id}`);
    target?.scrollIntoView({ block: "start" });
    (target?.querySelector("summary") || target)?.focus({ preventScroll: true });
  }

  return <><Header /><div className="playbook-detail" data-skip-content tabIndex={-1} ref={root}>
    <div className="playbook-detail-top"><Link href="/attorney/playbooks">{copy.back}</Link><SessionTimer variant="inline" /></div>
    {loading ? <p role="status">{copy.loading}</p> : error || !playbook ? <div className="playbook-detail-error"><p role="alert">{copy.error}</p><button onClick={() => setAttempt(attempt + 1)}>{copy.retry}</button></div> : <>
      <header className="playbook-detail-hero">
        <p lang="en" className="playbook-detail-category">{playbook.category}</p>
        <h1 lang="en">{playbook.name}</h1><p lang="en" className="playbook-detail-tagline">{playbook.tagline}</p>
        <div className="playbook-detail-meta"><span>{copy[playbook.difficultyLevel]}</span><span lang="en">{playbook.typicalTimeline}</span></div>
        <p className="playbook-detail-note">{copy.timing}</p>
        <p lang="en">{playbook.overview}</p><p lang="en" className="playbook-detail-tags">{playbook.tags.join(" · ")}</p>
        {language !== "en" && <p className="playbook-detail-note">{copy.english}</p>}
      </header>
      <nav className="playbook-detail-nav" aria-label={copy.sections}>
        {!!playbook.keyConsiderations.length && <a href="#playbook-considerations" onClick={(event) => { event.preventDefault(); jump("playbook-considerations"); }}>{copy.considerations}</a>}
        {playbook.stages.map((stage, index) => <a key={stage.id} lang="en" href={`#playbook-stage-${index}`} onClick={(event) => { event.preventDefault(); jump(`playbook-stage-${index}`); }}>{stage.name}</a>)}
        {!!playbook.jurisdictionNotes.length && <a href="#playbook-jurisdiction" onClick={(event) => { event.preventDefault(); jump("playbook-jurisdiction"); }}>{copy.jurisdiction}</a>}
      </nav>
      {!!playbook.keyConsiderations.length && <section className="playbook-detail-considerations" id="playbook-considerations" tabIndex={-1}><h2>{copy.considerations}</h2><ol lang="en">{playbook.keyConsiderations.map((item, i) => <li key={i}>{item}</li>)}</ol></section>}
      <section aria-label={copy.stages}>
        {playbook.stages.map((stage, index) => <section className="playbook-detail-stage" id={`playbook-stage-${index}`} key={`${playbook.id}-${stage.id}`} aria-labelledby={`playbook-heading-${index}`}>
          <h2 id={`playbook-heading-${index}`} lang="en">{index + 1}. {stage.name}</h2>
          <p lang="en" className="playbook-detail-note">{stage.timeline}</p>
          <details open={index === 0}>
          <summary aria-describedby={`playbook-heading-${index}`}>{copy.details}</summary>
          <div className="playbook-detail-body"><p lang="en">{stage.description}</p>
            {!!stage.keyActions.length && <><h3>{copy.actions}</h3><ul className="playbook-detail-actions">{stage.keyActions.map((action, i) => <li key={i}><span className={`playbook-detail-priority ${action.priority}`}>{action.priority !== "standard" ? copy[action.priority] : null}</span><div><p lang="en">{action.text}</p>{action.deadline && <p className="playbook-detail-deadline">{copy.deadline}: <span lang="en">{action.deadline}</span></p>}</div></li>)}</ul></>}
            {!!stage.relevantTemplates.length && <><h3>{copy.templates}</h3><div className="playbook-detail-templates">{stage.relevantTemplates.map((template) => <article key={template.templateId} lang="en"><Link href={`/attorney/documents/${template.templateId}`}>{template.name}</Link><p>{template.relevance}</p></article>)}</div></>}
            {stage.clientGuidance && <section className="playbook-detail-guidance"><h3>{copy.guidance}</h3><p lang="en">{stage.clientGuidance}</p></section>}
            {!!stage.pitfalls.length && <section className="playbook-detail-guidance playbook-detail-pitfalls"><h3>{copy.pitfalls}</h3><ul lang="en">{stage.pitfalls.map((text, i) => <li key={i}>{text}</li>)}</ul></section>}
            {!!stage.jurisdictionVariations?.length && <section className="playbook-detail-guidance"><h3>{copy.variations}</h3><div lang="en">{stage.jurisdictionVariations.map((item, i) => <p key={i}><strong>{item.states.join(", ")}:</strong> {item.note}</p>)}</div></section>}
          </div>
        </details></section>)}
      </section>
      {!!playbook.jurisdictionNotes.length && <section id="playbook-jurisdiction" className="playbook-detail-jurisdiction" tabIndex={-1}><h2>{copy.jurisdiction}</h2>{playbook.jurisdictionNotes.map((note, i) => <article lang="en" key={i}><h3>{note.topic}</h3><div>{note.variations.map((item, j) => <div key={j}><strong>{item.states.join(", ")}</strong><p>{item.note}</p></div>)}</div></article>)}</section>}
      <div className="playbook-detail-controls"><Link href="/attorney/playbooks">{copy.back}</Link><button onClick={() => window.print()}>{copy.print}</button><button onClick={endSession}>{copy.end}</button></div>
    </>}
  </div><Footer /></>;
}

export default function PlaybookDetail() {
  return <VerificationGuard><PlaybookDetailContent /></VerificationGuard>;
}

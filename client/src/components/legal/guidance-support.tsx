import React from "react";
import { supportCopy, type SupportTopic } from "../../locales/guidance-support";

// Scoped to one result tree, including its print view. Do not attach the
// selected topics to the shared server guidance schema.
export const BrowserSupport = React.createContext<SupportTopic[] | undefined>(undefined);

interface Props {
  topics: readonly SupportTopic[];
  language: string;
  navigate?: (href: string) => void;
}

export function GuidanceSupport({topics, language, navigate}: Props) {
  if (!topics.length) return null;
  const {heading, more, urgent, items} = supportCopy(topics, language);
  const visible = navigate ? Math.max(3, items.reduce((count, item, i) => item.pinned ? i + 1 : count, 0)) : items.length;
  const rows = items.map(({key, title, detail, href, priority}) => (
    <li key={key} className="min-w-0 break-inside-avoid">
      {priority && <span className="block font-semibold text-destructive" data-testid="support-urgent">{urgent}</span>}
      {href && navigate ? (
        <a href={href} className="font-semibold underline underline-offset-4" onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          navigate(href);
        }}>{title}</a>
      ) : <strong>{title}</strong>}
      <p>{detail}</p>
      {!navigate && href && <small>opendefender.ai{href}</small>}
    </li>
  ));
  return (
    <section className={navigate ? "guidance-reader-section space-y-3" : undefined} data-testid="guidance-support">
      <h2 className="font-semibold text-lg">{heading}</h2>
      <ul className="space-y-3">{rows.slice(0, visible)}</ul>
      {items.length > visible && <details>
        <summary className="cursor-pointer py-3 font-medium">{more} ({items.length - visible})</summary>
        <ul className="space-y-3">{rows.slice(visible)}</ul>
      </details>}
    </section>
  );
}

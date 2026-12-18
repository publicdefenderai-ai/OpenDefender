import React, { useEffect, useId, useState } from 'react';
import type { GuidanceViewModel } from '@shared/guidance-view-model';
import { canReference, paperworkFamily, paperworkNote, supportsReference, references, referenceTitle, type PaperworkReference } from '@shared/paperwork-reference';

export const pilotState = (state: string) => state === 'NY' || state === 'TX';

export function pickerCopy(language: string) {
  if (language.startsWith('es')) return {
    prompt: 'Busque el código o nombre que aparece en el documento',
    privacy: 'La búsqueda se realiza en este dispositivo. Omita nombres, números de caso y detalles de los hechos.',
    label: '¿Qué aparece en su documento?', unknown: 'No sé cuál es el cargo',
    partial: 'Solo el título o la sección', choose: 'Usar esta referencia sin confirmar un cargo',
    detail: '¿Coincide el nombre con su documento? Puede dejar el apartado o el grado sin confirmar.',
    more: 'Comparar las opciones específicas', less: 'Ocultar opciones específicas',
    change: 'Cambiar referencia', skipped: 'La guía cubrirá el proceso y cómo aclarar el cargo con un abogado.',
    separate: 'Para usar solo una referencia, quite los cargos seleccionados.',
    browse: 'Buscar por documento', ready: 'Con solo una referencia, la guía se basará en reglas y no usará IA.',
  };
  if (language.startsWith('zh')) return {
    prompt: '查找文书上的法条编号或罪名', privacy: '搜索仅在本设备上进行。请勿输入姓名、案号或案情。',
    label: '文书上列出了哪一项？', unknown: '我不确定具体指控', partial: '仅有罪名或条号',
    choose: '仅使用此法条，不确认具体指控', detail: '罪名与文书相符吗？不确定具体款项或等级时，可以暂不确认。',
    more: '比较具体选项', less: '收起具体选项', change: '更改法条',
    skipped: '指南将介绍相关程序以及如何向律师核实指控。', separate: '如只想保留法条，请先移除已选的指控。',
    browse: '按文书查找', ready: '仅提供法条时，指南将由规则引擎生成，不使用人工智能。',
  };
  return {
    prompt: 'Find the code or charge name on your paperwork',
    privacy: 'Search stays on this device. Leave out names, case numbers and what happened.',
    label: 'What appears on the paperwork?', unknown: "I don't know what charges I'm facing",
    partial: 'Only the name or section', choose: 'Use this reference without confirming a charge',
    detail: 'Does the name match your papers? You can leave the subdivision or grade open.',
    more: 'Compare specific entries', less: 'Hide specific entries', change: 'Change reference',
    skipped: 'The plan will cover the process and how to clarify the charge with a lawyer.',
    separate: 'To use a reference alone, remove the selected charges first.',
    browse: 'Compare with your papers', ready: 'With just a reference, your plan will use rules and no AI.',
  };
}

// Only match the whole citation. A nearby section or an unsupported suffix must
// never silently resolve to a different subdivision.
export function findPaperwork(state: string, query: string): PaperworkReference | undefined {
  const text = query.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
  if (!text) return;
  const compact = text.replace(/\s+/g, '');
  if (state === 'NY') {
    const code = compact.match(/^(?:(?:n\.?y\.?|newyork))?(?:penal(?:law)?|pen|p\.?l\.?)?§?120\.10(?:\(([1-4])\)|\[([1-4])\])?$/);
    if (code) {
      const subdivision = code[1] || code[2];
      return references.find(key => key === (subdivision ? 'NY-120.10(' + subdivision + ')' : 'NY-120.10'));
    }
    if (/^(?:assault (?:in the )?(?:1st|first)(?: degree)?|(?:first|1st)[ -]degree assault|assault (?:1|1st|first degree)|assault in the 1st degree|agresi[oó]n en primer grado|一级袭击罪?|一级伤害罪?)$/.test(text)) return 'NY-120.10';
  }
  if (state === 'TX') {
    const code = compact.match(/^(?:(?:tx|tex\.?|texas))?(?:penalcode|t?p\.?c\.?)?§?28\.03(\(a\)(?:\(1\))?)?$/);
    if (code) return code[1] === '(a)(1)' ? 'TX-28.03(a)(1)' : 'TX-28.03';
    if (/^(?:criminal mischief|daños? (?:a la propiedad|en propiedad ajena)|刑事毁坏财物罪?|损坏财物)$/.test(text)) return 'TX-28.03';
  }
}

export function usePaperworkSearch(state: string, query: string, rows: { id: string }[]) {
  const [expandedFor, expand] = useState('');
  const [choice, choose] = useState<{query: string; ref: PaperworkReference}>();
  useEffect(() => {
    choose(undefined);
    expand('');
  }, [state, query]);
  const eligible = rows.map(row => row.id);
  const match = findPaperwork(state, query);
  const initial = canReference(match, state, eligible) ? match : undefined;
  const base = state === 'NY' ? 'NY-120.10' : 'TX-28.03';
  // A broad name offers a comparison, never a preselected legal identity.
  const broad = state === 'NY' ? /^(?:120\.1|assault|agresi[oó]n|袭击|伤害)$/i : /^(?:property damage|vandalism|mischief|28\.0)$/i;
  const browse: PaperworkReference | undefined = pilotState(state) && (!query.trim() || broad.test(query.trim())) &&
    canReference(base, state, eligible) ? base : undefined;
  const selected = initial && choice?.query === query && canReference(choice.ref, state, eligible) ? choice.ref : initial;
  const expanded = !!initial && expandedFor === query;
  return {
    initial, selected, browse, expanded, eligible,
    select: (ref: PaperworkReference) => choose({ query, ref }),
    toggle: () => expand(expanded ? '' : query),
    include(id: string, ordinaryMatch: boolean) {
      // Legacy NY rows describe only one theory as if it were the whole section.
      if (state === 'NY' && paperworkFamily(id) === 'NY') return false;
      if (state !== 'TX' || paperworkFamily(id) !== 'TX') return ordinaryMatch;
      if (browse) return false;
      if (initial) return expanded && supportsReference(selected ?? initial, id);
      return ordinaryMatch;
    },
  };
}

type Search = ReturnType<typeof usePaperworkSearch>;
const button = 'min-h-11 max-w-full py-2 text-left text-sm font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2';

export function PaperworkPicker({ search, language, hasCharges, onBrowse, onChoose }: {
  search: Search; language: string; hasCharges: boolean;
  onBrowse: (value: string) => void; onChoose: (ref: PaperworkReference) => void;
}) {
  const copy = pickerCopy(language);
  const id = useId();
  const { initial, browse, eligible } = search;
  if (browse) return <button type="button" className={button} onClick={() => onBrowse(browse.slice(3))}>
    {copy.browse} {referenceTitle(browse, language)}
  </button>;
  if (!initial) return null;
  const options = references.filter(key => canReference(key, initial.slice(0,2), eligible));
  const ref = search.selected ?? initial;
  return <section className="my-3 space-y-3 rounded-lg border border-primary/50 bg-primary/5 p-4 text-sm [overflow-wrap:anywhere]" aria-labelledby={id}>
    <h4 id={id} className="text-base font-semibold">{referenceTitle(options[0], language)}</h4>
    <p>{copy.detail}</p>
    {!hasCharges && <p>{copy.ready}</p>}
    <label className="block font-medium">{copy.label}
      <select data-testid="paperwork-section" value={ref} className="mt-1 block min-h-11 w-full min-w-0 rounded border bg-background px-2 text-base text-foreground"
        onChange={event => {
          const next = options.find(key => key === event.target.value);
          if (next) search.select(next);
        }}>
        {options.map(key => <option key={key} value={key}>{key === options[0] ? copy.partial : '§ ' + key.slice(3)}</option>)}
      </select>
    </label>
    {hasCharges ? <p>{copy.separate}</p> :
      <button type="button" data-testid="use-paperwork" className="block min-h-11 w-full rounded-md bg-primary px-3 py-3 font-medium text-primary-foreground focus-visible:outline focus-visible:outline-offset-2"
        onClick={() => onChoose(ref)}>{copy.choose}</button>}
    {initial.startsWith('TX') && <button type="button" aria-expanded={search.expanded} className={button} onClick={search.toggle}>
      {search.expanded ? copy.less : copy.more}
    </button>}
  </section>;
}

export function PaperworkSummary({ guidance, language }: {guidance: GuidanceViewModel; language: string}) {
  const lines = paperworkNote(guidance.caseData, language);
  if (!lines) return null;
  return <section className="my-5 space-y-2 border-l-4 border-primary pl-4" data-testid="paperwork-summary">
    <h2 className="text-xl font-semibold">{lines[0]}</h2>
    {lines.slice(1).map(line => <p key={line}>{line}</p>)}
  </section>;
}

// A reference copied from a document is not a catalog charge or a finding of fact.
// The private search string is never an input to the guidance API.
export const references = ['NY-120.10', 'NY-120.10(1)', 'NY-120.10(2)', 'NY-120.10(3)', 'NY-120.10(4)', 'TX-28.03', 'TX-28.03(a)(1)'] as const;
export type PaperworkReference = typeof references[number];

export function validReference(value: unknown, state: string): value is PaperworkReference {
  return references.some(key => key === value && key.startsWith(state + '-'));
}

export const nyAssault = 'ny-assault-in-the-first-degree';
export function paperworkFamily(id: string) {
  if (id === nyAssault || id === 'ny-assault-with-deadly-weapon') return 'NY';
  if (id.startsWith('tx-pc-28-03-') || id === 'tx-criminal-mischief') return 'TX';
}

export function supportsReference(ref: PaperworkReference, id: string) {
  if (ref.startsWith('NY-')) return id === nyAssault;
  return paperworkFamily(id) === 'TX' && (ref === 'TX-28.03' || id.endsWith('-damage'));
}

export function canReference(value: unknown, state: string, eligible: Iterable<string>): value is PaperworkReference {
  if (!validReference(value, state)) return false;
  for (const id of eligible) if (supportsReference(value, id)) return true;
  return false;
}

export function referenceTitle(ref: PaperworkReference, language: string) {
  const lang = language.startsWith('es') ? 'es' : language.startsWith('zh') ? 'zh' : 'en';
  const name = ref.startsWith('NY-')
    ? {en: 'First-degree assault', es: 'Agresión en primer grado', zh: '一级袭击罪'}[lang]
    : {en: 'Criminal mischief', es: 'Daños a la propiedad', zh: '刑事毁坏财物罪'}[lang];
  return name + ' · ' + ref.slice(0,2) + ' § ' + ref.slice(3);
}

// Displayed separately from any generated narrative. No branch, threshold or sentence
// is inferred from a title. Sources: NY Penal Law §120.10, Texas Penal Code §28.03.
export function paperworkNote(data: {paperworkReference?: unknown; jurisdiction: string; charges: string}, language: string) {
  const ref = data.paperworkReference;
  if (data.charges || !validReference(ref, data.jurisdiction)) return;
  const ny = ref.startsWith('NY-');
  const copy = language.startsWith('es') ? {
    label: 'Referencia del documento. El cargo exacto está por confirmar.',
    ny: 'Hay cuatro formas de alegar este cargo. La sección por sí sola no indica que se haya usado un arma.',
    numbered: 'El número entre paréntesis indica qué apartado consultar. Una acusación no demuestra que los hechos hayan ocurrido.',
    tx: 'La sección incluye distintos tipos de conducta. El título por sí solo no determina la clasificación.',
    damage: 'El apartado (a)(1) se refiere a una acusación de dañar o destruir intencionalmente o a sabiendas los bienes tangibles del propietario sin su consentimiento efectivo. Por sí solo no determina la clasificación.',
    bySubdivision: {
      'NY-120.10(1)': '¿Qué arma mortal o instrumento peligroso se alega y qué tendría que probar la fiscalía sobre la intención y la lesión?',
      'NY-120.10(2)': '¿Qué desfiguración o daño permanente se alega y qué tendría que probar la fiscalía sobre la intención?',
      'NY-120.10(3)': '¿Qué tendría que probar la fiscalía sobre el riesgo de muerte, la indiferencia depravada hacia la vida humana y la lesión grave?',
      'NY-120.10(4)': '¿Qué delito grave o tentativa se alega y cómo se relaciona con la lesión grave de una persona que no participaba?',
    },
    askNY: '¿Qué apartado figura en cada cargo y qué tendría que probar la fiscalía?',
    askTX: '¿Qué inciso adicional, monto de pérdida o tipo de propiedad aparece en el documento y cómo afecta la clasificación?',
  } : language.startsWith('zh') ? {
    label: '文书中的法条。具体指控仍待确认。',
    ny: '本条有四款。仅凭条号无法判断是否指控使用了武器。',
    numbered: '括号内的数字表示要查阅的款项。指控并不代表事实已经得到证实。',
    tx: '本条涉及多种行为。仅凭罪名无法确定指控的等级。',
    damage: '第 (a)(1) 款涉及未经所有人有效同意，故意或明知而损坏或毁坏其有形财产的指控。仅凭这一款无法确定指控的等级。',
    bySubdivision: {
      'NY-120.10(1)': '指控涉及哪种致命武器或危险工具？检方需要如何证明意图和伤情？',
      'NY-120.10(2)': '指控涉及哪种毁容或永久性伤害？检方需要如何证明意图？',
      'NY-120.10(3)': '关于死亡风险、对他人生命的极端漠视及严重身体伤害，检方需要证明什么？',
      'NY-120.10(4)': '指控涉及哪项重罪或重罪未遂？这与未参与者所受的严重身体伤害有何关联？',
    },
    askNY: '每项指控列出的是哪一款？检方需要证明什么？',
    askTX: '文书还列出了哪些款项、损失金额或财物类型？这些信息如何影响指控的等级？',
  } : {
    label: 'Paperwork reference. The exact charge is still unconfirmed.',
    ny: 'This section has four alternatives. The section number alone does not mean a weapon is alleged.',
    numbered: 'The number in parentheses identifies a subdivision to look up. An allegation does not establish what happened.',
    tx: 'This section covers different kinds of conduct. The title alone does not establish the grade.',
    damage: 'Subsection (a)(1) concerns an allegation of intentionally or knowingly damaging or destroying the owner’s tangible property without the owner’s effective consent. It does not establish the grade by itself.',
    bySubdivision: {
      'NY-120.10(1)': 'What deadly weapon or dangerous instrument is alleged, and what would the prosecution need to prove about intent and injury?',
      'NY-120.10(2)': 'What disfigurement or permanent harm is alleged, and what would the prosecution need to prove about intent?',
      'NY-120.10(3)': 'What would the prosecution need to prove about the risk of death, depraved indifference to human life and serious physical injury?',
      'NY-120.10(4)': 'What felony or attempted felony is alleged, and how is it connected to serious physical injury to a nonparticipant?',
    },
    askNY: 'Which subdivision is listed for each count, and what would the prosecution need to prove?',
    askTX: 'What other subsection, loss amount or property type appears on the papers, and how does it affect the grade?',
  };
  const detail = ny ? ref === 'NY-120.10' ? copy.ny : copy.numbered
    : ref === 'TX-28.03' ? copy.tx : copy.damage;
  const question = ref === 'NY-120.10' ? copy.askNY
    : ref === 'TX-28.03' || ref === 'TX-28.03(a)(1)' ? copy.askTX : copy.bySubdivision[ref];
  return [referenceTitle(ref, language), copy.label, detail, question];
}

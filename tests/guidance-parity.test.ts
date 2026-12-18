import fs from 'node:fs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  GUIDANCE_SECTION_ORDER,
  GUIDANCE_SURFACE_TREATMENT,
  normalizeGuidance,
  type GuidanceViewModel,
} from '../shared/guidance-view-model';
import { buildGuidanceChatSummary } from '../shared/guidance-chat-summary';
import { GuidancePrintPlan } from '../client/src/components/legal/guidance-print-plan';
import { renderGuidanceRichText } from '../client/src/components/legal/guidance-rich-text';
import { getChargeById, getVerifiedCitation } from '../shared/criminal-charges';

const { rendered, mockDoc, mockGetChargeExplanation } = vi.hoisted(() => {
  const rendered: string[] = [];
  const mockDoc = {
    internal: { pageSize: { getWidth: () => 210, getHeight: () => 297 } },
    setFontSize: vi.fn(),
    setFont: vi.fn(),
    setTextColor: vi.fn(),
    setDrawColor: vi.fn(),
    text: vi.fn((text: string | string[]) => rendered.push(Array.isArray(text) ? text.join(' ') : text)),
    splitTextToSize: vi.fn((text: string) => [text]),
    getTextWidth: vi.fn((text: string) => text.length),
    textWithLink: vi.fn((text: string) => { rendered.push(text); }),
    addPage: vi.fn(),
    line: vi.fn(),
    lastAutoTable: { finalY: 50 },
    getNumberOfPages: vi.fn(() => 1),
    setPage: vi.fn(),
    output: vi.fn(() => new Blob()),
  };
  return { rendered, mockDoc, mockGetChargeExplanation: vi.fn(() => null) };
});

const { catalog } = vi.hoisted(() => ({ catalog: ['ca-dui-23152-f', 'ca-credit-card-fraud', 'ca-petty-theft', 'ca-dui-23152-a', 'ca-grand-theft-firearm-487-d2'] }));
vi.mock('../client/src/lib/charge-catalog', () => ({
  fetchChargeCatalog: async () => ({ charges: catalog.map(id => ({ id })) }),
}));

vi.mock('jspdf', () => {
  function MockJsPDF(this: any) {
    Object.assign(this, mockDoc);
    this.lastAutoTable = { finalY: 50 };
  }
  return { jsPDF: MockJsPDF };
});

vi.mock('jspdf-autotable', () => ({
  default: vi.fn((doc: any, options: any) => {
    rendered.push(JSON.stringify(options.head ?? []), JSON.stringify(options.body ?? []));
    doc.lastAutoTable = { finalY: 50 };
  }),
}));

vi.mock('@shared/charge-explanations', () => ({ getGuidanceChargeExplanation: mockGetChargeExplanation }));
vi.mock('@shared/legal-documents', () => ({
  getDocumentsForPhase: vi.fn(() => []),
  knownCasePhase: vi.fn(() => 'arrest'),
}));

vi.stubGlobal('URL', { createObjectURL: vi.fn(() => 'blob:test'), revokeObjectURL: vi.fn() });
vi.stubGlobal('document', {
  createElement: vi.fn(() => ({ href: '', setAttribute: vi.fn(), style: {}, click: vi.fn() })),
  body: { appendChild: vi.fn(), removeChild: vi.fn() },
});
vi.stubGlobal('setTimeout', vi.fn());

import { generateGuidancePDF } from '../client/src/lib/pdf-generator';

function completeGuidance(): GuidanceViewModel {
  return normalizeGuidance({
    sessionId: 'parity-session',
    generatedAt: '2026-08-19T12:00:00.000Z',
    overview: 'PARITY_OVERVIEW',
    criticalAlerts: ['PARITY_ALERT'],
    immediateActions: [{ action: 'PARITY_ACTION', urgency: 'urgent' }],
    nextSteps: ['PARITY_NEXT'],
    deadlines: [{ event: 'PARITY_DEADLINE', timeframe: 'PARITY_TIME', description: 'PARITY_DEADLINE_DESCRIPTION', priority: 'critical' }],
    rights: ['PARITY_RIGHT'],
    resources: [{ type: 'PARITY_RESOURCE', description: 'PARITY_RESOURCE_DESCRIPTION', contact: 'PARITY_CONTACT', hours: 'PARITY_RESOURCE_HOURS', website: 'https://parity.example' }],
    warnings: ['PARITY_WARNING'],
    evidenceToGather: ['PARITY_EVIDENCE'],
    courtPreparation: ['PARITYCOURTPREP'],
    avoidActions: ['PARITY_AVOID'],
    timeline: [{ stage: 'PARITY_STAGE', description: 'PARITY_TIMELINE_DESCRIPTION', timeframe: 'PARITY_STAGE_TIME', completed: false }],
     chargeClassifications: [{ id: 'ca-credit-card-fraud', name: 'parity-charge', classification: 'felony', code: '484g' }],
    collateralConsequences: [{ category: 'other', consequence: 'PARITY_COLLATERAL', timing: 'PARITY_COLLATERAL_TIME', actionNote: 'PARITY_COLLATERAL_ACTION' }],
    mockQA: [{ question: 'PARITY_QUESTION', suggestedResponse: 'PARITY_RESPONSE', explanation: 'PARITY_EXPLANATION' }],
    uncertainties: [{ area: 'PARITY_UNCERTAINTY', note: 'PARITY_UNCERTAINTY_NOTE' }],
    caseData: { jurisdiction: 'CA', charges: 'parity-charge', caseStage: 'arraignment', custodyStatus: 'released', hasAttorney: false },
  });
}

describe('normalized guidance surface parity', () => {
  beforeEach(() => {
    rendered.length = 0;
    vi.clearAllMocks();
    mockGetChargeExplanation.mockReturnValue(null);
    mockDoc.text.mockImplementation((text: string | string[]) => rendered.push(Array.isArray(text) ? text.join(' ') : text));
    mockDoc.splitTextToSize.mockImplementation((text: string) => [text]);
  });

  it('normalizes every list and case-data field to safe defaults', () => {
    const normalized = normalizeGuidance({ overview: 123, immediateActions: null });
    expect(normalized.overview).toBe('');
    for (const field of [
      'criticalAlerts', 'immediateActions', 'nextSteps', 'deadlines', 'rights',
      'resources', 'warnings', 'evidenceToGather', 'courtPreparation',
      'avoidActions', 'timeline', 'chargeClassifications', 'mockQA',
      'collateralConsequences', 'uncertainties',
    ] as const) {
      expect(normalized[field]).toEqual([]);
    }
    expect(normalized.caseData).toEqual({
      jurisdiction: '', charges: '', caseStage: '', custodyStatus: '',
      hasAttorney: null, selectedConcerns: undefined,
    });
  });

  it('uses explicit treatment instead of guessing whether an action is practical', () => {
    const guidance = normalizeGuidance({
      immediateActions: [
        { action: 'UNCLASSIFIED_ACTION', urgency: 'high' },
        { action: 'PRACTICAL_ACTION', urgency: 'low', treatment: 'practical' },
      ],
    });

    expect(guidance.immediateActions).toEqual([
      { action: 'UNCLASSIFIED_ACTION', urgency: 'high', treatment: 'legal-information' },
      { action: 'PRACTICAL_ACTION', urgency: 'low', treatment: 'practical' },
    ]);
  });

  it('documents treatment for every canonical section on all four surfaces', () => {
    expect(Object.keys(GUIDANCE_SURFACE_TREATMENT)).toEqual([...GUIDANCE_SECTION_ORDER]);
    for (const section of GUIDANCE_SECTION_ORDER) {
      expect(GUIDANCE_SURFACE_TREATMENT[section]).toEqual({
        dashboard: 'shown', chat: 'shown', pdf: 'shown', print: 'shown',
      });
    }
  });

  it('chat includes every safety-critical value in canonical order', () => {
    const summary = buildGuidanceChatSummary(completeGuidance(), 'en', new Set(catalog));
    const safetyValues = ['PARITY_ALERT', 'PARITY_ACTION', 'PARITY_DEADLINE', 'PARITY_WARNING', 'PARITY_AVOID'];
    safetyValues.forEach(value => expect(summary).toContain(value));
    [
      'PARITY_COLLATERAL_ACTION', 'PARITY_EXPLANATION',
      'PARITY_RESOURCE_HOURS', 'https://parity.example',
    ].forEach(value => expect(summary).toContain(value));

    const orderedValues = [
      'PARITY_OVERVIEW', 'PARITY_ALERT', 'PARITY_ACTION', 'PARITY_NEXT', 'PARITY_STAGE', 'PARITY_DEADLINE',
      'PARITY_AVOID', 'PARITY_EVIDENCE', 'PARITY_WARNING', 'PARITYCOURTPREP', 'Fraudulent Use of an Access Card', 'PARITY_RIGHT',
      'PARITY_COLLATERAL', 'PARITY_QUESTION',
      'PARITY_UNCERTAINTY', 'PARITY_RESOURCE',
    ];
    let previous = -1;
    for (const value of orderedValues) {
      const position = summary.toLowerCase().indexOf(value.toLowerCase());
      expect(position, `${value} missing or out of order`).toBeGreaterThan(previous);
      previous = position;
    }
  });

  it('keeps explicitly practical actions distinct from case information in chat and print', () => {
    const guidance = normalizeGuidance({
      ...completeGuidance(),
      immediateActions: [
        { action: 'PRACTICAL_ACTION', urgency: 'low', treatment: 'practical' },
        { action: 'LEGAL_INFORMATION_ACTION', urgency: 'high' },
      ],
    });

    const chat = buildGuidanceChatSummary(guidance, 'en', new Set(catalog));
    expect(chat).toContain('Practical steps you can take');
    expect(chat).toContain('Case information to review');
    expect(chat).toContain('PRACTICAL_ACTION');
    expect(chat).toContain('LEGAL_INFORMATION_ACTION');

    const print = renderToStaticMarkup(React.createElement(GuidancePrintPlan, { currentIds: new Set(catalog), guidance }));
    expect(print).toContain('Practical steps you can take');
    expect(print).toContain('Case information to review');
    expect(print).toContain('not personal instructions');
  });

  it('renders the shared practical starter plan and support destinations in chat, print, and PDF', async () => {
    const guidance = completeGuidance();
    expect(guidance.practicalStarterSteps).toEqual(['organize', 'calendar', 'everydaySupport']);
    expect(guidance.practicalSupportLinks.map(link => link.href)).toEqual(['/resources', '/court-locator', '/support']);

    const chat = buildGuidanceChatSummary(guidance, 'en', new Set(catalog));
    expect(chat).toContain('Put your court papers');
    expect(chat).toContain('Find legal help');
    expect(chat).toContain('Get life and family support');

    const print = renderToStaticMarkup(React.createElement(GuidancePrintPlan, { currentIds: new Set(catalog), guidance }));
    expect(print).toContain('Put your court papers');
    expect(print).toContain('href="/resources"');
    expect(print).toContain('href="/support"');

    rendered.length = 0;
    await generateGuidancePDF(guidance, 'en');
    const pdf = rendered.join('\n');
    expect(pdf).toContain('Put your court papers');
    expect(pdf).toContain('Find legal help');
    expect(pdf).toContain('Get life and family support');
  });

  it('keeps the shared practical PDF plan when generated immediate actions are empty', async () => {
    const guidance = normalizeGuidance({
      ...completeGuidance(),
      immediateActions: [],
    });

    rendered.length = 0;
    await generateGuidancePDF(guidance, 'en');
    const pdf = rendered.join('\n');
    expect(pdf).toContain('Put your court papers');
    expect(pdf).toContain('Find legal help');
    expect(pdf).toContain('Find your court');
    expect(pdf).toContain('Get life and family support');
  });

  it('dashboard exposes a stable marker for every canonical section', () => {
    const dashboard = fs.readFileSync('client/src/components/legal/guidance-dashboard.tsx', 'utf8');
    for (const section of GUIDANCE_SECTION_ORDER) {
      expect(dashboard).toContain(`data-guidance-section="${section}"`);
    }
  });

  it('renders a complete print-only plan independent of accordion state', () => {
    const markup = renderToStaticMarkup(React.createElement(GuidancePrintPlan, { currentIds: new Set(catalog), guidance: completeGuidance() }));
    let previous = -1;
    for (const section of GUIDANCE_SECTION_ORDER) {
      const position = markup.indexOf(`data-guidance-section="${section}"`);
      expect(position, `${section} missing or out of order in print plan`).toBeGreaterThan(previous);
      previous = position;
    }
    [
      'PARITY_COLLATERAL_ACTION', 'PARITY_RESPONSE', 'PARITY_EXPLANATION',
      'PARITY_RESOURCE_HOURS', 'https://parity.example',
    ].forEach(value => expect(markup).toContain(value));
    const css = fs.readFileSync('client/src/index.css', 'utf8');
    expect(css).toContain('.guidance-print-plan');
  });

  it('preserves canonical California subdivision names and citations in browser print', () => {
    const charge = getChargeById('ca-dui-23152-f')!;
    const guidance = normalizeGuidance({
      ...completeGuidance(),
      chargeClassifications: [{
        id: charge.id,
        name: charge.name,
        classification: charge.category,
        code: getVerifiedCitation(charge)!,
        verifiedCitation: getVerifiedCitation(charge),
      }],
      caseData: {
        ...completeGuidance().caseData,
        jurisdiction: 'CA', charges: charge.id,
      },
    });

    const markup = renderToStaticMarkup(React.createElement(GuidancePrintPlan, { currentIds: new Set(catalog), guidance }));
    expect(markup).toContain('Driving Under the Influence of a Drug');
    expect(markup).toContain('Cal. Vehicle Code § 23152(f)');
    expect(markup).not.toContain('DUI First Offense');
  });

  it('never prints an internal charge code unless it has a verified citation', () => {
    const guidance = normalizeGuidance({
      ...completeGuidance(),
      caseData: { ...completeGuidance().caseData, jurisdiction: 'OR', charges: 'Unverified charge' },
      chargeClassifications: [{
        name: 'Unverified charge',
        classification: 'misdemeanor',
        code: 'UNVERIFIED_INTERNAL_CODE',
        verifiedCitation: null,
      }],
    });
    const markup = renderToStaticMarkup(React.createElement(GuidancePrintPlan, { currentIds: new Set(catalog), guidance }));
    expect(markup).toContain('Unverified charge');
    expect(markup).not.toContain('UNVERIFIED_INTERNAL_CODE');
  });

  it('normalizes Claude title-based charges for chat and PDF without exposing internal codes', async () => {
    const guidance = normalizeGuidance({
      ...completeGuidance(),
      caseData: { ...completeGuidance().caseData, jurisdiction: 'OR', charges: 'Claude Title Charge' },
      chargeClassifications: [{
        title: 'Claude Title Charge',
        classification: 'felony',
        code: 'CLAUDE_INTERNAL_CODE',
        verifiedCitation: null,
      }],
    });

    expect(guidance.chargeClassifications).toHaveLength(1);
    expect(guidance.chargeClassifications[0].name).toBe('Claude Title Charge');

    const chat = buildGuidanceChatSummary(guidance, 'en', new Set(catalog));
    expect(chat).toContain('Claude Title Charge');
    expect(chat).not.toContain('Claude Title Charge: felony');
    expect(chat).not.toContain('CLAUDE_INTERNAL_CODE');

    rendered.length = 0;
    await generateGuidancePDF(guidance, 'en');
    const pdf = rendered.join('\n');
    expect(pdf).toContain('Claude Title Charge');
    expect(pdf).not.toContain('CLAUDE_INTERNAL_CODE');
  });

  it.each([
    ['ca-petty-theft', 'Misdemeanor / Infraction / Felony'],
    ['ca-dui-23152-a', 'Misdemeanor / Felony'],
    ['ca-grand-theft-firearm-487-d2', 'Felony'],
  ])('rebuilds %s from its identity despite a stale saved title and grade', async (id, expected) => {
    const plan = completeGuidance();
    plan.caseData.charges = id;
    plan.chargeClassifications = [{ id, name: 'STALE_TITLE', classification: 'infraction', categories: ['infraction'], code: 'old' }];
    const chat = buildGuidanceChatSummary(plan, 'en', new Set(catalog));
    const print = renderToStaticMarkup(React.createElement(GuidancePrintPlan, { currentIds: new Set(catalog), guidance: plan }));
    for (const text of [chat, print]) {
      expect(text).toContain(expected);
      expect(text).not.toContain('STALE_TITLE');
    }
    await generateGuidancePDF(plan, 'en');
    const output = rendered.join(' ');
    expect(output).not.toContain('STALE_TITLE');
    expect(output.split(expected.toUpperCase()).length).toBeGreaterThanOrEqual(3);
  });

  it('exports every normalized case-plan field through the PDF download path', async () => {
    await generateGuidancePDF(completeGuidance(), 'en');
    const output = rendered.join('\n');
    [
      'PARITY_ALERT', 'PARITY_OVERVIEW', 'Fraudulent Use of an Access Card', 'PARITY_ACTION',
      'PARITY_STAGE', 'PARITY_DEADLINE', 'PARITY_RIGHT', 'PARITY_NEXT',
      'PARITY_EVIDENCE', 'PARITY_WARNING', 'PARITYCOURTPREP',
      'PARITY_COLLATERAL', 'PARITY_COLLATERAL_ACTION',
      'PARITY_QUESTION', 'PARITY_RESPONSE', 'PARITY_EXPLANATION',
      'PARITY_AVOID', 'PARITY_UNCERTAINTY', 'PARITY_RESOURCE',
      'PARITY_RESOURCE_HOURS', 'https://parity.example',
    ].forEach(value => expect(output).toContain(value));
    expect(output).toContain('General educational information; not legal advice.');
    expect(output).toContain('https://opendefender.ai/disclaimers');
    expect(output).toContain('https://opendefender.ai/data-sources');
    expect(mockDoc.textWithLink).toHaveBeenCalledWith(
      'https://opendefender.ai/disclaimers',
      expect.any(Number),
      expect.any(Number),
      { url: 'https://opendefender.ai/disclaimers' },
    );
    expect(mockDoc.textWithLink).toHaveBeenCalledWith(
      'https://opendefender.ai/data-sources',
      expect.any(Number),
      expect.any(Number),
      { url: 'https://opendefender.ai/data-sources' },
    );
    expect(output).toContain('Page 1 of 1');
    expect(mockDoc.output).toHaveBeenCalledWith('blob');
  });

  it('prints the state-coverage limitation when a charge has no verified overlay', async () => {
    mockGetChargeExplanation.mockReturnValue({
      plainSummary: 'Neutral charge summary.',
      degreeContext: 'Neutral degree context.',
      keyTerms: [],
      jurisdictionDetailMissing: true,
    } as any);

    await generateGuidancePDF(completeGuidance(), 'en');
    expect(rendered.join('\n')).toContain('State-specific detail not yet verified');
  });

  it('renders generated Markdown in browser print and removes it from PDF text', async () => {
    const guidance = normalizeGuidance({
      ...completeGuidance(),
      overview: 'Review **this warning** and [legal help](/resources).',
      rights: ['**Right to counsel** before answering questions.'],
      warnings: ['**Do not discuss your case** on social media.'],
      evidenceToGather: ['Preserve [case records](/support/evidence) for your attorney.'],
    });

    const markup = renderToStaticMarkup(React.createElement(GuidancePrintPlan, { currentIds: new Set(catalog), guidance }));
    expect(markup).toContain('<strong class="font-semibold">this warning</strong>');
    expect(markup).toContain('href="/resources"');
    expect(markup).not.toContain('**');
    expect(renderToStaticMarkup(React.createElement('p', null, renderGuidanceRichText('**Bold** and *italic*'))))
      .toContain('<em>italic</em>');

    rendered.length = 0;
    await generateGuidancePDF(guidance, 'en');
    const pdf = rendered.join('\n');
    expect(pdf).toContain('Review this warning and legal help (opendefender.ai/resources).');
    expect(pdf).toContain('Right to counsel');
    expect(pdf).not.toContain('**');
    expect(pdf).not.toContain('[case records](/support/evidence)');
  });

  it('retains similar warnings with different triggering events', () => {
    const warnings = [
      'Confirm the hearing date with your lawyer after arrest.',
      'Confirm the hearing date with your lawyer after release.',
    ];
    expect(normalizeGuidance({ warnings }).warnings).toEqual(warnings);
  });

  it('deduplicates repeated warnings while preserving distinct local subjects', () => {
    const guidance = normalizeGuidance({
      ...completeGuidance(),
      warnings: [
        'Court rules and deadlines vary by county. Verify all deadlines with your local court.',
        'Court rules and deadlines vary by county. Verify all deadlines with your local court.',
        'Bail schedules vary by county and should be confirmed before arraignment.',
        'A separate DMV administrative deadline may apply and should be confirmed with the DMV.',
      ],
      uncertainties: [
        {
          area: 'Jurisdiction-Specific Deadlines',
          note: 'Specific court deadlines and procedures for this state were not available. The timeframes shown are general estimates. Verify all deadlines with a local attorney.',
        },
        {
          area: 'County Bail Amounts',
          note: 'Bail schedules vary by county and may differ from statewide figures. Confirm the amount with your attorney.',
        },
        {
          area: 'County Sentencing Practices',
          note: 'Local sentencing practices vary by county. Ask an attorney about the practices in your court.',
        },
      ],
    });

    expect(guidance.warnings).toEqual([
      'Court rules and deadlines vary by county. Verify all deadlines with your local court.',
      'Bail schedules vary by county and should be confirmed before arraignment.',
      'A separate DMV administrative deadline may apply and should be confirmed with the DMV.',
    ]);
    expect(guidance.uncertainties).toHaveLength(3);
    expect(guidance.uncertainties.map(item => item.area)).toEqual([
      'Jurisdiction-Specific Deadlines',
      'County Bail Amounts',
      'County Sentencing Practices',
    ]);
  });
});

describe('case-plan consolidation', () => {
  it('keeps distinct triggers, treatment, dates, and urgent context across normalization', () => {
    const plan = normalizeGuidance({
      criticalAlerts: ['**Release**: Check the order.'],
      immediateActions: [{ action: 'Release: Check the order.', urgency: 'urgent' }],
      warnings: ['Release: Check the order.', 'A condition may apply after conviction.'],
      nextSteps: ['A condition may apply after arrest.', 'A condition may apply after conviction.'],
      timeline: [{ stage: 'Hearing', description: 'Confirm locally.', timeframe: 'Pending', completed: false }],
      deadlines: [{ event: 'Hearing', description: 'Confirm locally.', timeframe: 'Pending', priority: 'critical' }],
    });
    expect(plan.immediateActions).toEqual([]);
    expect(plan.criticalAlerts).toHaveLength(1);
    expect(plan.warnings).toEqual(['A condition may apply after conviction.']);
    expect(plan.nextSteps).toEqual(['A condition may apply after arrest.']);
    expect(plan.timeline).toEqual([]);
    expect(plan.deadlines[0].priority).toBe('critical');
    expect(normalizeGuidance(plan)).toEqual(plan);
  });

  it('retains the most urgent treatment of a repeated point', () => {
    const plan = normalizeGuidance({ immediateActions: [
      { action: 'Reporting terms', urgency: 'low' },
      { action: '**Reporting terms**', urgency: 'urgent' },
    ] });
    expect(plan.immediateActions.map(a => a.urgency)).toEqual(['urgent']);
  });

  it('requires fresh selection for obsolete degree labels without substituting a charge', async () => {
    for (const degree of ['first', 'second', 'third']) {
      const id = 'az-assault-in-the-' + degree + '-degree';
      expect(getChargeById(id)).toBeUndefined();
      const plan = normalizeGuidance({ overview: 'Obsolete narrative', caseData: { jurisdiction: 'AZ', charges: id } });
      expect(buildGuidanceChatSummary(plan, 'en', new Set(catalog))).toContain('match the charge');
      expect(renderToStaticMarkup(React.createElement(GuidancePrintPlan, { currentIds: new Set(catalog), guidance: plan }))).not.toContain('Obsolete narrative');
      await expect(generateGuidancePDF(plan)).rejects.toThrow('match the charge');
    }
  });
});

it.each(['en', 'es', 'zh'])('refuses direct PDF export with a retired or partly matched selection (%s)', async language => {
  const plan = completeGuidance();
  plan.caseData.charges = 'ca-credit-card-fraud, ca-retired';
  const print = renderToStaticMarkup(React.createElement(GuidancePrintPlan, { guidance: plan, language, currentIds: new Set(catalog) }));
  expect(print).not.toContain(plan.overview);
  expect(buildGuidanceChatSummary(plan, language, new Set(catalog))).not.toContain(plan.overview);
  const { ChargeConfirmationError } = await import('../shared/guidance-availability');
  await expect(generateGuidancePDF(plan, language)).rejects.toBeInstanceOf(ChargeConfirmationError);
  plan.chargeClassifications.push({ ...plan.chargeClassifications[0], id: 'ca-retired' });
  await expect(generateGuidancePDF(plan, language)).rejects.toBeInstanceOf(ChargeConfirmationError);
});

it('renders precisely the three alternatives for petty theft in each print language', () => {
  const plan = completeGuidance();
  plan.caseData.charges = 'ca-petty-theft';
  plan.chargeClassifications = [{id:'ca-petty-theft', name:'Stale', code:'old', classification:'felony'}];
  for (const [language, expected] of [
    ['en','Misdemeanor / Infraction / Felony'],
    ['es','Delito Menor / Infracción / Delito Grave'],
    ['zh','轻罪 / 违章 / 重罪'],
  ]) {
    const html = renderToStaticMarkup(React.createElement(GuidancePrintPlan, { guidance:plan, currentIds:new Set(catalog), language }));
    expect(html.match(/<\/strong> · ([^,<]+)(?=, |<\/li>)/u)?.[1]).toBe(expected);
  }
});

it('keeps a complete ID-less citation in print without inferring a grade or overriding NY holds', () => {
  const plan = completeGuidance();
  const citation = 'Cal. Penal Code § 242';
  plan.caseData = {...plan.caseData, jurisdiction:'OR',charges:'Saved selection'};
  plan.chargeClassifications = [{name:'Saved selection', code:citation, verifiedCitation:citation, classification:'felony'}];
  const render = () => renderToStaticMarkup(React.createElement(GuidancePrintPlan, { guidance:plan, currentIds:new Set(catalog) }));
  expect(render()).toContain(citation);
  plan.caseData.jurisdiction = 'NY';
  expect(render()).not.toContain(citation);
});

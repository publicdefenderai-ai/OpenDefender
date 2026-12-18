import { NY_CHARGE_IDS_REQUIRING_RESELECTION } from "../shared/new-york-placeholder-hold";
/**
 * Task #311 — Confirm the PDF charge line shows the citation for verified
 * charges and nothing for unverified ones.
 *
 * Tests (all target lines 444–451 of client/src/lib/pdf-generator.ts):
 *
 *  A. verifiedCitation populated →
 *     row reads "Murder (Ala. Code § 13A-6-2)"
 *
 *  B. verifiedCitation is null →
 *     row reads "Murder" (no parenthetical)
 *
 *  C. verifiedCitation is absent (field omitted entirely) →
 *     row reads "Murder" (no parenthetical)
 *
 *  D. Multiple charges — first charge carries the "Charges" label;
 *     subsequent charges carry an empty label.
 *
 *  E. Mixed charges — verified and unverified in the same PDF each
 *     render correctly.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

// ── autoTable spy ─────────────────────────────────────────────────────────────
// We capture the `body` rows passed to autoTable so we can assert on the
// exact charge-summary text without parsing rendered PDF primitives.

const { capturedAutoTableBodies, mockDoc } = vi.hoisted(() => {
  const capturedAutoTableBodies: Array<Array<Array<string>>> = [];
  const mockDoc = {
    internal: { pageSize: { getWidth: () => 210, getHeight: () => 297 } },
    setFontSize: vi.fn(),
    setFont: vi.fn(),
    setTextColor: vi.fn(),
    text: vi.fn(),
    splitTextToSize: vi.fn((t: string) => [t]),
    addPage: vi.fn(),
    lastAutoTable: { finalY: 50 },
    save: vi.fn(),
    getNumberOfPages: vi.fn(() => 1),
    setPage: vi.fn(),
    output: vi.fn(() => new Blob()),
    setDrawColor: vi.fn(),
    line: vi.fn(),
  };
  return { capturedAutoTableBodies, mockDoc };
});

vi.mock('jspdf', () => {
  function MockJsPDF(this: any) {
    Object.assign(this, mockDoc);
    (this as any).lastAutoTable = { finalY: 50 };
  }
  return { jsPDF: MockJsPDF };
});

vi.mock('jspdf-autotable', () => ({
  default: vi.fn((doc: any, opts: any) => {
    // Capture the body rows so tests can inspect them
    if (opts?.body) {
      capturedAutoTableBodies.push(opts.body);
    }
    doc.lastAutoTable = { finalY: 50 };
  }),
}));

vi.mock('@shared/charge-explanations', () => ({
  getGuidanceChargeExplanation: vi.fn().mockReturnValue(null),
}));

vi.mock('@shared/legal-documents', () => ({
  getDocumentsForPhase: vi.fn().mockReturnValue([]),
  knownCasePhase: vi.fn().mockReturnValue('arrest'),
}));

// ── DOM globals required by the PDF download path ────────────────────────────
vi.stubGlobal('URL', {
  createObjectURL: vi.fn(() => 'blob:mock'),
  revokeObjectURL: vi.fn(),
});
vi.stubGlobal('document', {
  createElement: vi.fn(() => ({
    href: '',
    setAttribute: vi.fn(),
    style: {},
    click: vi.fn(),
  })),
  body: {
    appendChild: vi.fn(),
    removeChild: vi.fn(),
  },
});
vi.stubGlobal('setTimeout', vi.fn());

// ── Import after mocks ────────────────────────────────────────────────────────
import { ChargeConfirmationError } from '../shared/guidance-availability';
// Only the fixture IDs can pass this mock. Ohio still exercises its own empty response.
vi.mock('../client/src/lib/charge-catalog', async importOriginal => {
  const real = await importOriginal<typeof import('../client/src/lib/charge-catalog')>();
  const ids = [
    'ca-gross-vehicular-manslaughter-191-5-a', 'ca-grand-theft-agricultural-487-b1a',
    'ca-burglary-in-the-first-degree', 'ny-vandalism', 'tx-theft-under-2500',
    'tx-unlawful-carrying-of-weapon', 'tx-possession-with-intent-to-distribute',
    'tx-distribution-of-controlled-substance', 'tx-manufacturing-controlled-substance',
    'tx-drug-trafficking', 'tx-terroristic-threat', 'tx-auto-burglary',
  ];
  return {...real, fetchChargeCatalog: ({jurisdiction}: {jurisdiction:string}) => jurisdiction === 'OH'
    ? real.fetchChargeCatalog({jurisdiction})
    : Promise.resolve({charges:ids.filter(id => id.startsWith(jurisdiction.toLowerCase()+'-')).map(id=>({id}))})};
});
import { generateGuidancePDF } from '../client/src/lib/pdf-generator';
import { getChargeById, getVerifiedCitation } from '../shared/criminal-charges';

// ── Helpers ───────────────────────────────────────────────────────────────────

function clearCaptured() {
  capturedAutoTableBodies.length = 0;
}

/** Flattens all autoTable body cells into a single searchable string */
function allTableText(): string {
  return capturedAutoTableBodies.flat(2).join('\n');
}

/** Returns the first charge-summary row text (the cell after the "Charges" label) */
function chargeRows(): string[] {
  // The case-summary table is the first autoTable call.
  // Rows are [labelCell, valueCell]; we want the valueCell for charge rows.
  const firstTable = capturedAutoTableBodies[0] ?? [];
  return firstTable
    .filter(row => row[0] === 'Charges' || row[0] === '')
    .map(row => row[1]);
}

/** Minimal valid guidance object */
function makeGuidance(
  chargeClassifications?: Array<{
    id?: string;
    name: string;
    classification: string;
    code: string;
    verifiedCitation?: string | null;
  }>,
) {
  return {
    sessionId: 'test-session',
    overview: 'Test overview',
    criticalAlerts: [],
    immediateActions: [],
    nextSteps: [],
    deadlines: [],
    rights: [],
    resources: [],
    warnings: [],
    evidenceToGather: [],
    courtPreparation: [],
    avoidActions: [],
    timeline: [],
    chargeClassifications,
    caseData: {
      jurisdiction: 'AL',
      charges: 'murder',
      caseStage: 'arraignment',
      custodyStatus: 'detained',
      hasAttorney: false,
    },
  };
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('generateGuidancePDF — charge summary row citation logic', () => {
  it('rejects each held Texas baseline before rendering or saving any PDF', async()=>{
    for(const id of ['tx-involuntary-manslaughter','tx-criminally-negligent-homicide','tx-sexual-exploitation-of-minor','tx-possession-of-prohibited-weapon','tx-insurance-fraud','tx-criminal-attempt','tx-conspiracy','tx-aiding-and-abetting','tx-criminal-solicitation','tx-rico-organized-crime','tx-money-laundering']){const guidance=makeGuidance([{id,name:'UNSAFE',classification:'felony',code:'legacy'}]);await expect(generateGuidancePDF({...guidance,caseData:{...guidance.caseData,jurisdiction:'Texas'}},'en')).rejects.toThrow('Confirm the Texas charge selection');}
    expect(mockDoc.text).not.toHaveBeenCalled();expect(mockDoc.save).not.toHaveBeenCalled();
  });
  it('rejects held New York plans before rendering any PDF content', async () => {
    for (const id of NY_CHARGE_IDS_REQUIRING_RESELECTION) {
      const guidance = makeGuidance([{id,name:'Historical unsafe charge',classification:'felony',code:'legacy'}]);
      await expect(generateGuidancePDF({...guidance,caseData:{...guidance.caseData,jurisdiction:'New York'}},'en')).rejects.toThrow('Confirm the New York charge selection');
    }
  });
  beforeEach(() => {
    clearCaptured();
    vi.clearAllMocks();
    mockDoc.splitTextToSize.mockImplementation((t: string) => [t]);
  });

  it('requires a new selection for an unsupported degree before printing a saved plan', async () => {
    const stale = makeGuidance([{id: 'al-murder-in-the-first-degree', name: 'Murder in the First Degree', code: '13A-6-2', classification: 'felony'}]);
    await expect(generateGuidancePDF(stale, 'en')).rejects.toThrow('degree of the charge');
    expect(mockDoc.save).not.toHaveBeenCalled();
  });

  it('warns on ambiguous saved codes outside the authority states and omits stale citations', async () => {
    const guidance = makeGuidance([{name:'Saved charge', classification:'felony', code:'707-701', verifiedCitation:'STALE_REFERENCE'}]);
    await generateGuidancePDF({...guidance, caseData:{...guidance.caseData, jurisdiction:'Hawaii'}}, 'en');
    expect(allTableText()).not.toContain('STALE_REFERENCE');
    const rendered = JSON.stringify(mockDoc.text.mock.calls);
    expect(rendered).toContain('The saved code does not identify one current charge');
    expect(rendered).not.toContain('California charge');
  });

  it.each(['NY','New York','N.Y.','NYS'])('does not reuse saved NY citations and prompts for unresolved %s charges', async jurisdiction => {
    const guidance = makeGuidance(['ny-aggravated-assault', undefined, 'ny-vandalism']
      .map(id => ({id, name:'Saved charge', classification:'felony', code:'120.10', verifiedCitation:'STALE_REFERENCE'})));
    await expect(generateGuidancePDF({...guidance,caseData:{...guidance.caseData,jurisdiction}},'en')).rejects.toBeInstanceOf(ChargeConfirmationError);
    expect(mockDoc.output).not.toHaveBeenCalled();
    expect(allTableText()).not.toContain('STALE_REFERENCE');
    const current = {...guidance, chargeClassifications:guidance.chargeClassifications!.slice(-1),
      caseData:{...guidance.caseData,jurisdiction,charges:'ny-vandalism'}};
    await generateGuidancePDF(current,'en');
    expect(allTableText()).not.toContain('STALE_REFERENCE');
    expect(allTableText()).toContain('N.Y. Penal Law § 145.00');
  });

  it('blocks direct export of saved Ohio guidance when the current selector is empty', async () => {
    const guidance = makeGuidance();
    const unavailable = {id: 'oh-robbery-in-the-first-degree', name: 'Aggravated Robbery', code: '2911.01', classification: 'felony'};
    const response = {success: true, charges: [], count: 0, totalAvailable: 0,
      pagination: {offset: 0, limit: 500, totalMatches: 0, nextOffset: null, snapshot: '0'.repeat(64)}};
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(response));
    try {
      await expect(generateGuidancePDF({...guidance, caseData: {...guidance.caseData, jurisdiction: 'Ohio'},
        chargeClassifications: [unavailable]} as any)).rejects.toThrow('currently available Ohio charge');
      expect(mockDoc.output).not.toHaveBeenCalled();
    } finally {
      fetchSpy.mockRestore();
    }
  });

  // ── A. verifiedCitation populated ─────────────────────────────────────────

  it.each([
    ["tx-theft-under-2500", "Theft (Under $2,500)", "31.03"],
    [undefined, "Theft (Under $2,500)", "31.03"],
    [undefined, "AI-generated theft label", "Tex. Penal Code § 31.03"],
  ])("withholds the ambiguous historical Texas theft grade in the PDF (%s, %s)", async (id, name, code) => {
    const guidance = makeGuidance([{ id, name: name!, classification:"misdemeanor",
      code:code!, verifiedCitation:"Texas legacy citation" }]);
    mockDoc.text.mockClear();
    if (!guidance.chargeClassifications![0].id) {
      await expect(generateGuidancePDF({...guidance,caseData:{...guidance.caseData,jurisdiction:"TX"}},"en")).rejects.toBeInstanceOf(ChargeConfirmationError);
      expect(mockDoc.output).not.toHaveBeenCalled();
      return;
    }
    await generateGuidancePDF({ ...guidance, caseData:{ ...guidance.caseData, jurisdiction:"TX", charges:guidance.chargeClassifications![0].id ?? "" } }, "en");
    expect(chargeRows().join(" ")).not.toMatch(/MISDEMEANOR|Texas legacy citation/);
    expect(JSON.stringify(mockDoc.text.mock.calls)).toContain("Select the exact Texas theft charge");
  });

  it.each([
    ["tx-unlawful-carrying-of-weapon", "Unlawful Carrying Weapons", "46.02"],
    [undefined, "Old charging label", "Tex. Penal Code § 46.02(b)"],
  ])("withholds the historical Texas weapons grade and citation (%s)", async (id, name, code) => {
    const guidance = makeGuidance([{id, name: name!, classification:"misdemeanor",
      code:code!, verifiedCitation:"Stale Texas citation"}]);
    mockDoc.text.mockClear();
    if (!guidance.chargeClassifications![0].id) {
      await expect(generateGuidancePDF({...guidance,caseData:{...guidance.caseData,jurisdiction:"TX"}},"en")).rejects.toBeInstanceOf(ChargeConfirmationError);
      expect(mockDoc.output).not.toHaveBeenCalled();
      return;
    }
    await generateGuidancePDF({...guidance, caseData:{...guidance.caseData, jurisdiction:"TX", charges:guidance.chargeClassifications![0].id ?? ""}}, "en");
    expect(chargeRows().join(" ")).not.toMatch(/MISDEMEANOR|Stale Texas citation/);
    expect(JSON.stringify(mockDoc.text.mock.calls)).toContain("Select the specific Texas weapons charge");
  });

  it.each([
    ["tx-possession-with-intent-to-distribute", "Possession with Intent to Distribute", "481.112"],
    ["tx-distribution-of-controlled-substance", "Distribution of Controlled Substance", "481.112"],
    ["tx-manufacturing-controlled-substance", "Manufacturing Controlled Substance", "481.112"],
    ["tx-drug-trafficking", "Drug Trafficking", "481.112"],
    [undefined, "AI drug label", "Tex. Health & Safety Code § 481.112(d)"],
  ])("withholds the historical Texas drug ceiling and citation (%s)", async (id,name,code) => {
    const guidance=makeGuidance([{id,name:name!,classification:"felony",code:code!,verifiedCitation:"Stale drug citation"}]);
    mockDoc.text.mockClear();
    if (!guidance.chargeClassifications![0].id) {
      await expect(generateGuidancePDF({...guidance,caseData:{...guidance.caseData,jurisdiction:"TX"}},"en")).rejects.toBeInstanceOf(ChargeConfirmationError);
      expect(mockDoc.output).not.toHaveBeenCalled();
      return;
    }
    await generateGuidancePDF({...guidance,caseData:{...guidance.caseData,jurisdiction:"TX", charges:guidance.chargeClassifications![0].id ?? ""}},"en");
    expect(chargeRows().join(" ")).not.toMatch(/FELONY|Stale drug citation/);
    expect(JSON.stringify(mockDoc.text.mock.calls)).toContain("Select the exact Texas controlled-substance charge");
    expect(JSON.stringify(mockDoc.text.mock.calls)).not.toContain("Select the exact Texas theft charge");
  });

  it.each([
    ["tx-terroristic-threat", "Terroristic Threat", "22.07"],
    [undefined, "Different AI-generated name", "22.07"],
  ])("withholds the blanket Texas threat grade with the correct reselection notice (%s)", async (id,name,code) => {
    const guidance=makeGuidance([{id,name:name!,classification:"misdemeanor",code:code!,verifiedCitation:"Old Texas threat citation"}]);
    mockDoc.text.mockClear();
    if (!guidance.chargeClassifications![0].id) {
      await expect(generateGuidancePDF({...guidance,caseData:{...guidance.caseData,jurisdiction:"TX"}},"en")).rejects.toBeInstanceOf(ChargeConfirmationError);
      expect(mockDoc.output).not.toHaveBeenCalled();
      return;
    }
    await generateGuidancePDF({...guidance,caseData:{...guidance.caseData,jurisdiction:"TX", charges:guidance.chargeClassifications![0].id ?? ""}},"en");
    expect(chargeRows().join(" ")).not.toMatch(/MISDEMEANOR|Old Texas threat citation/);
    expect(JSON.stringify(mockDoc.text.mock.calls)).toContain("Select the exact Texas threat charge");
    expect(JSON.stringify(mockDoc.text.mock.calls)).not.toContain("Select the exact Texas theft charge");
  });

  it("requires reselection for a saved Texas auto-burglary blanket felony", async () => {
    const guidance = makeGuidance([{ id:"tx-auto-burglary", name:"Auto Burglary", classification:"felony",
      code:"30.04", verifiedCitation:"Old Texas citation" }]);
    mockDoc.text.mockClear();
    if (!guidance.chargeClassifications![0].id) {
      await expect(generateGuidancePDF({...guidance,caseData:{...guidance.caseData,jurisdiction:"TX"}},"en")).rejects.toBeInstanceOf(ChargeConfirmationError);
      expect(mockDoc.output).not.toHaveBeenCalled();
      return;
    }
    await generateGuidancePDF({...guidance, caseData:{...guidance.caseData,jurisdiction:"TX", charges:guidance.chargeClassifications![0].id ?? ""}}, "en");
    expect(chargeRows().join(" ")).not.toMatch(/FELONY|Old Texas citation/);
    expect(JSON.stringify(mockDoc.text.mock.calls)).toContain("Select the specific Texas vehicle burglary charge");
  });

  // The following legacy entries have only text codes and no unique identity.
  // Preserve their citation behavior without promoting the saved grade.
  it('A: shows the citation parenthetical when verifiedCitation is populated', async () => {
    await generateGuidancePDF(
      makeGuidance([
        {
          name: 'murder',
          classification: 'felony',
          code: 'Ala. Code § 13A-6-2',
          verifiedCitation: 'Ala. Code § 13A-6-2',
        },
      ]),
      'en',
    );

    const rows = chargeRows();
    expect(rows).toHaveLength(1);
    expect(rows[0]).toBe(
      'Murder (Ala. Code § 13A-6-2)',
    );
  });

  // ── B. verifiedCitation is explicitly null ─────────────────────────────────

  it('B: omits the citation parenthetical when verifiedCitation is null', async () => {
    await generateGuidancePDF(
      makeGuidance([
        {
          name: 'murder',
          classification: 'felony',
          code: 'Ala. Code § 13A-6-2',
          verifiedCitation: null,
        },
      ]),
      'en',
    );

    const rows = chargeRows();
    expect(rows).toHaveLength(1);
    expect(rows[0]).toBe('Murder');
    expect(rows[0]).not.toContain('(');
  });

  // ── C. verifiedCitation field omitted entirely ─────────────────────────────

  it('C: omits the citation parenthetical when verifiedCitation is absent', async () => {
    await generateGuidancePDF(
      makeGuidance([
        {
          name: 'murder',
          classification: 'felony',
          code: 'Ala. Code § 13A-6-2',
          // verifiedCitation intentionally omitted
        },
      ]),
      'en',
    );

    const rows = chargeRows();
    expect(rows).toHaveLength(1);
    expect(rows[0]).toBe('Murder');
    expect(rows[0]).not.toContain('(');
  });

  // ── D. Multiple charges — label appears only on the first row ──────────────

  it('D: first charge row carries the "Charges" label; subsequent rows carry an empty label', async () => {
    await generateGuidancePDF(
      makeGuidance([
        {
          name: 'murder',
          classification: 'felony',
          code: 'Ala. Code § 13A-6-2',
          verifiedCitation: 'Ala. Code § 13A-6-2',
        },
        {
          name: 'assault',
          classification: 'misdemeanor',
          code: 'Ala. Code § 13A-6-21',
          verifiedCitation: 'Ala. Code § 13A-6-21',
        },
      ]),
      'en',
    );

    const firstTable = capturedAutoTableBodies[0] ?? [];
    // Find the rows that belong to charge entries
    const chargeRowsRaw = firstTable.filter(
      row => row[0] === 'Charges' || row[0] === '',
    );

    expect(chargeRowsRaw).toHaveLength(2);
    expect(chargeRowsRaw[0][0]).toBe('Charges');
    expect(chargeRowsRaw[1][0]).toBe('');
  });

  // ── E. Mixed verified / unverified charges in the same PDF ─────────────────

  it('E: verified charge shows citation; unverified charge in same PDF does not', async () => {
    await generateGuidancePDF(
      makeGuidance([
        {
          name: 'murder',
          classification: 'felony',
          code: 'Ala. Code § 13A-6-2',
          verifiedCitation: 'Ala. Code § 13A-6-2',
        },
        {
          name: 'assault',
          classification: 'misdemeanor',
          code: 'Ala. Code § 13A-6-21',
          verifiedCitation: null,
        },
      ]),
      'en',
    );

    const rows = chargeRows();
    expect(rows).toHaveLength(2);
    // First charge — verified
    expect(rows[0]).toBe(
      'Murder (Ala. Code § 13A-6-2)',
    );
    // Second charge — unverified
    expect(rows[1]).toBe('Assault');
    expect(rows[1]).not.toContain('(');
  });

  it('preserves canonical California subdivision names and citations in PDF charge lines', async () => {
    const chargeIds = [
      'ca-gross-vehicular-manslaughter-191-5-a',
      'ca-grand-theft-agricultural-487-b1a',
      'ca-burglary-in-the-first-degree',
    ];
    const charges = chargeIds.map((id) => {
      const charge = getChargeById(id);
      expect(charge?.id).toBe(id);
      return {
        id, name: charge!.name,
        classification: charge!.category,
        code: getVerifiedCitation(charge!)!,
        verifiedCitation: getVerifiedCitation(charge!),
      };
    });

    const guidance = makeGuidance(charges);
    await generateGuidancePDF({ ...guidance, caseData: { ...guidance.caseData, jurisdiction: 'CA', charges: chargeIds.join(', ') } }, 'en');

    const rows = chargeRows();
    expect(rows).toHaveLength(3);
    expect(rows[0]).toContain('Gross Vehicular Manslaughter While Intoxicated');
    expect(rows[0]).toContain('Cal. Penal Code § 191.5(a)');
    expect(rows[0]).not.toContain('Vehicular Homicide');
    expect(rows[1]).toContain('Grand Theft of Specified Agricultural Crops');
    expect(rows[1]).toContain('Cal. Penal Code § 487(b)(1)(A)');
    expect(rows[1]).not.toContain('Grand Theft In The First Degree');
    expect(rows[2]).toContain('First-Degree Burglary');
    expect(rows[2]).toContain('Cal. Penal Code §§ 459, 460(a)');
  });
});

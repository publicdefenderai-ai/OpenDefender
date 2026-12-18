/**
 * AI guidance response shape tests — Task #205
 *
 * Goal: catch a malformed or missing field in the Claude response (or the
 * fallback rules path) before it silently produces an empty dashboard for users.
 *
 * Strategy:
 *  - Use vi.hoisted() to create mock functions before module hoisting.
 *  - Mock @anthropic-ai/sdk with a regular-function constructor (arrow functions
 *    cannot be used with `new`).
 *  - Mock heavy service dependencies so no real network calls are made.
 *  - Test generateClaudeGuidance:
 *      • happy path  — valid mock response → all required dashboard fields present
 *      • malformed   — missing/wrong field  → function throws (not silent empty)
 *      • bad JSON    — unparseable text     → function throws
 *  - Test the fallback path: generateEnhancedGuidance produces the same required
 *    shape, matching what routes.ts uses when generateClaudeGuidance throws.
 */

import { describe, it, expect, vi, beforeEach, afterAll } from 'vitest';

// ── vi.hoisted(): variables created here are available inside vi.mock factories ──
const { mockMessagesCreate, mockMessagesStream } = vi.hoisted(() => {
  // The SDK is mocked below. Initialize the service with a fake key, never a
  // developer's real credential, so these tests exercise the AI request offline.
  vi.stubEnv('ANTHROPIC_API_KEY', 'test-only-mocked-key');
  return { mockMessagesCreate: vi.fn(), mockMessagesStream: vi.fn() };
});
afterAll(() => vi.unstubAllEnvs());

// ── @anthropic-ai/sdk mock ────────────────────────────────────────────────────
// Must use a regular function (not arrow) as the constructor so `new Anthropic()`
// works at module-init time inside claude-guidance.ts.
// MockAPIError must also be a static property of MockAnthropic so that
// `error instanceof Anthropic.APIError` in the outer catch of generateClaudeGuidance
// does not throw "Right-hand side of 'instanceof' is not an object".
vi.mock('@anthropic-ai/sdk', () => {
  class MockAPIError extends Error {
    status: number;
    constructor(status: number, msg: string) {
      super(msg);
      this.status = status;
    }
  }
  function MockAnthropic(this: any) {
    this.messages = { create: mockMessagesCreate, stream: mockMessagesStream };
  }
  (MockAnthropic as any).APIError = MockAPIError;
  return { default: MockAnthropic, APIError: MockAPIError };
});

// ── Heavy service dependency mocks ───────────────────────────────────────────
vi.mock('../server/services/locus-lookup', () => ({
  getLocusContext: vi.fn().mockResolvedValue(null),
  LOCUS_ATTRIBUTION: 'LOCUS test attribution',
}));

vi.mock('../server/services/cost-tracker', () => ({
  recordAICost: vi.fn().mockResolvedValue(undefined),
  isRequestCostAcceptable: vi.fn().mockReturnValue(true),
}));

vi.mock('../server/services/legal-accuracy-validator', () => ({
  validateLegalGuidance: vi.fn().mockResolvedValue({
    confidenceScore: 0.95,
    isValid: true,
    summary: 'Mock validation passed',
    checksPerformed: 2,
    checksPassed: 2,
    issues: [],
  }),
}));

vi.mock('../server/services/guidance-safety', () => ({
  scanGuidanceForDangerContent: vi.fn().mockReturnValue({ hasDangerContent: false, dangerFlags: [] }),
  stripDangerousItems: vi.fn().mockReturnValue({ immediateActions: [], avoidActions: [], strippedCount: 0 }),
}));

vi.mock('../client/src/lib/collateral-consequences-data', () => ({
  buildCollateralConsequenceContextBlock: vi.fn().mockReturnValue(''),
}));

vi.mock('@shared/diversion-availability', () => ({
  extractDiversionMentions: vi.fn().mockReturnValue([]),
  checkDiversionAvailability: vi.fn().mockReturnValue({ unavailable: [] }),
}));

vi.mock('@shared/jurisdiction-procedure-rules', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@shared/jurisdiction-procedure-rules')>();
  return {
    ...actual,
    buildJurisdictionContextBlock: vi.fn().mockReturnValue(''),
  };
});

// ── Imports (after all vi.mock declarations) ──────────────────────────────────
import { generateClaudeGuidance, streamClaudeGuidance, scopeGuidanceToSelectedCharges } from '../server/services/claude-guidance';
import { generateEnhancedGuidance } from '../server/services/guidance-engine';

// ── Shared test fixtures ──────────────────────────────────────────────────────

// Minimal canned response that satisfies validateClaudeResponse() in full.
const VALID_CLAUDE_JSON = {
  overview: 'You have been charged with DUI in California. Here is what you need to know.',
  criticalAlerts: ['Do not speak to police without an attorney present.'],
  immediateActions: [
    { action: 'Request an attorney immediately.', urgency: 'urgent' },
    { action: 'Write down everything you remember about the arrest.', urgency: 'high' },
  ],
  nextSteps: ['Attend your arraignment hearing.', 'Review discovery with your attorney.'],
  deadlines: [
    {
      event: 'DMV hearing request',
      timeframe: '10 days from arrest',
      description: 'Request a DMV hearing within 10 days to contest the administrative license suspension.',
      priority: 'critical',
    },
  ],
  rights: ['You have the right to remain silent.', 'You have the right to an attorney.'],
  resources: [{ type: 'legal_aid', description: 'Public Defender Office', contact: 'Call 211' }],
  warnings: ['Do not discuss your case with anyone other than your attorney.'],
  evidenceToGather: ['Any dashcam or bodycam footage.'],
  courtPreparation: ['Dress professionally for all court appearances.'],
  avoidActions: ['Do not post about your case on social media.'],
  timeline: [
    { stage: 'Arraignment', description: 'First court appearance', timeframe: '48–72 hours', completed: false },
  ],
  mockQA: [],
  uncertainties: [],
  collateralConsequences: [],
};

// Build the Anthropic SDK message shape returned by messages.create().
function makeMockApiResponse(jsonPayload: object) {
  return {
    content: [{ type: 'text', text: JSON.stringify(jsonPayload) }],
    usage: {
      input_tokens: 500,
      output_tokens: 800,
      cache_creation_input_tokens: 0,
      cache_read_input_tokens: 0,
    },
  };
}

const BASE_CASE = {
  jurisdiction: 'CA',
  charges: ['driving under the influence'],
  caseStage: 'arraignment',
  custodyStatus: 'released',
  hasAttorney: false,
  supervisionStatus: 'none',
  citizenshipStatus: 'citizen',
  hasMinorChildren: false,
  hasProfessionalLicense: false,
  hasHousingAssistance: false,
};

// Fields the guidance dashboard unconditionally renders — undefined here means
// a blank section with no visible error shown to the user.
const REQUIRED_ARRAY_FIELDS = [
  'criticalAlerts',
  'immediateActions',
  'nextSteps',
  'deadlines',
  'rights',
  'resources',
  'warnings',
  'evidenceToGather',
  'courtPreparation',
  'avoidActions',
  'timeline',
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// Happy path — generateClaudeGuidance parses a valid mock response correctly
// ─────────────────────────────────────────────────────────────────────────────
describe('generateClaudeGuidance — happy path (mocked Anthropic SDK)', () => {
  beforeEach(() => {
    mockMessagesCreate.mockResolvedValue(makeMockApiResponse(VALID_CLAUDE_JSON));
  });

  it('never reuses a retained roadmap even for identical submissions', async () => {
    const initial = mockMessagesCreate.mock.calls.length;
    const a = await generateClaudeGuidance(BASE_CASE as any, 'synthetic-repeated-id');
    const b = await generateClaudeGuidance(BASE_CASE as any, 'synthetic-repeated-id');
    expect(mockMessagesCreate.mock.calls.length - initial).toBe(2);
    expect(a).not.toBe(b);
  });

  it('returns a non-empty overview string', async () => {
    const result = await generateClaudeGuidance(BASE_CASE as any, 'test-session-1');
    expect(typeof result.overview).toBe('string');
    expect(result.overview.length).toBeGreaterThan(0);
  });

  it('returns all required array fields as arrays', async () => {
    const result = await generateClaudeGuidance(BASE_CASE as any, 'test-session-2');
    for (const field of REQUIRED_ARRAY_FIELDS) {
      expect(Array.isArray((result as any)[field]), `${field} should be an array`).toBe(true);
    }
  });

  it('immediateActions items each have a non-empty action string and valid urgency', async () => {
    const result = await generateClaudeGuidance(BASE_CASE as any, 'test-session-3');
    const validUrgencies = ['urgent', 'high', 'medium', 'low'];
    for (const item of result.immediateActions) {
      expect(typeof item.action).toBe('string');
      expect(item.action.length).toBeGreaterThan(0);
      expect(validUrgencies).toContain(item.urgency);
    }
  });

  it('deadline items each have event, timeframe, description, and valid priority', async () => {
    const result = await generateClaudeGuidance(BASE_CASE as any, 'test-session-4');
    const validPriorities = ['critical', 'important', 'normal'];
    for (const d of result.deadlines) {
      expect(typeof d.event).toBe('string');
      expect(typeof d.timeframe).toBe('string');
      expect(typeof d.description).toBe('string');
      expect(validPriorities).toContain(d.priority);
    }
  });

  it('collateralConsequences and uncertainties are arrays (not undefined)', async () => {
    const result = await generateClaudeGuidance(BASE_CASE as any, 'test-session-5');
    expect(Array.isArray(result.collateralConsequences)).toBe(true);
    expect(Array.isArray(result.uncertainties)).toBe(true);
  });

  it('usageMetrics contains numeric inputTokens and outputTokens', async () => {
    const result = await generateClaudeGuidance(BASE_CASE as any, 'test-session-6');
    expect(typeof result.usageMetrics.inputTokens).toBe('number');
    expect(typeof result.usageMetrics.outputTokens).toBe('number');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Malformed responses — function must throw (never silently return empty fields)
// ─────────────────────────────────────────────────────────────────────────────
describe('generateClaudeGuidance — malformed responses throw rather than silently fail', () => {
  it('throws when overview is missing', async () => {
    const { overview: _dropped, ...noOverview } = VALID_CLAUDE_JSON;
    mockMessagesCreate.mockResolvedValue(makeMockApiResponse(noOverview));
    await expect(generateClaudeGuidance(BASE_CASE as any, 'bad-1')).rejects.toThrow(/overview/);
  });

  it('throws when criticalAlerts is not an array', async () => {
    mockMessagesCreate.mockResolvedValue(
      makeMockApiResponse({ ...VALID_CLAUDE_JSON, criticalAlerts: 'not an array' }),
    );
    await expect(generateClaudeGuidance(BASE_CASE as any, 'bad-2')).rejects.toThrow(/criticalAlerts/);
  });

  it('throws when immediateActions is not an array', async () => {
    mockMessagesCreate.mockResolvedValue(
      makeMockApiResponse({ ...VALID_CLAUDE_JSON, immediateActions: null }),
    );
    await expect(generateClaudeGuidance(BASE_CASE as any, 'bad-3')).rejects.toThrow(/immediateActions/);
  });

  it('throws when an immediateAction item has an invalid urgency value', async () => {
    mockMessagesCreate.mockResolvedValue(
      makeMockApiResponse({
        ...VALID_CLAUDE_JSON,
        immediateActions: [{ action: 'Do something', urgency: 'ASAP' }],
      }),
    );
    await expect(generateClaudeGuidance(BASE_CASE as any, 'bad-4')).rejects.toThrow(/urgency/);
  });

  it('throws when a deadline item has an invalid priority value', async () => {
    mockMessagesCreate.mockResolvedValue(
      makeMockApiResponse({
        ...VALID_CLAUDE_JSON,
        deadlines: [
          { event: 'Hearing', timeframe: '10 days', description: 'Desc', priority: 'SUPER_URGENT' },
        ],
      }),
    );
    await expect(generateClaudeGuidance(BASE_CASE as any, 'bad-5')).rejects.toThrow(/priority/);
  });

  it('throws when the response text is not valid JSON', async () => {
    mockMessagesCreate.mockResolvedValue({
      content: [{ type: 'text', text: 'This is plain prose, not JSON.' }],
      usage: { input_tokens: 100, output_tokens: 50, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 },
    });
    await expect(generateClaudeGuidance(BASE_CASE as any, 'bad-6')).rejects.toThrow();
  });

  it('throws when the Anthropic API call itself fails', async () => {
    mockMessagesCreate.mockRejectedValue(new Error('Network error'));
    await expect(generateClaudeGuidance(BASE_CASE as any, 'bad-7')).rejects.toThrow('Network error');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Fallback path — generateEnhancedGuidance produces the same required field shape
// This mirrors what routes.ts does when generateClaudeGuidance throws:
//   catch (aiError) { guidance = generateEnhancedGuidance(caseData); }
// ─────────────────────────────────────────────────────────────────────────────
describe('generateEnhancedGuidance (rules fallback) — response shape parity', () => {
  const fallbackCase = {
    jurisdiction: 'CA',
    charges: 'driving under the influence',
    caseStage: 'arraignment',
    custodyStatus: 'released',
    hasAttorney: false,
    supervisionStatus: 'none',
    citizenshipStatus: 'citizen',
    hasMinorChildren: false,
    hasProfessionalLicense: false,
    hasHousingAssistance: false,
  };

  it('returns all required array fields as arrays (same fields the dashboard renders)', () => {
    const result = generateEnhancedGuidance(fallbackCase as any);
    for (const field of REQUIRED_ARRAY_FIELDS) {
      expect(Array.isArray((result as any)[field]), `fallback: ${field} should be an array`).toBe(true);
    }
  });

  it('returns a non-empty overview string', () => {
    const result = generateEnhancedGuidance(fallbackCase as any);
    expect(typeof result.overview).toBe('string');
    expect(result.overview.length).toBeGreaterThan(0);
  });

  it('collateralConsequences and uncertainties are arrays (not undefined)', () => {
    const result = generateEnhancedGuidance(fallbackCase as any);
    expect(Array.isArray(result.collateralConsequences)).toBe(true);
    expect(Array.isArray(result.uncertainties)).toBe(true);
  });

  it('immediateActions items each have a non-empty action string and valid urgency', () => {
    const result = generateEnhancedGuidance(fallbackCase as any);
    const validUrgencies = ['urgent', 'high', 'medium', 'low'];
    for (const item of result.immediateActions) {
      expect(typeof item.action).toBe('string');
      expect(item.action.length).toBeGreaterThan(0);
      expect(validUrgencies).toContain(item.urgency);
    }
  });

  it('timeline items have all required fields', () => {
    const result = generateEnhancedGuidance(fallbackCase as any);
    for (const entry of result.timeline) {
      expect(typeof entry.stage).toBe('string');
      expect(typeof entry.description).toBe('string');
      expect(typeof entry.timeframe).toBe('string');
      expect(typeof entry.completed).toBe('boolean');
    }
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Cross-path consistency — AI and fallback both satisfy the same field contract
// ─────────────────────────────────────────────────────────────────────────────
describe('AI path and fallback path share a consistent required field set', () => {
  it('every required dashboard field is present as an array in both paths', async () => {
    mockMessagesCreate.mockResolvedValue(makeMockApiResponse(VALID_CLAUDE_JSON));

    const aiResult = await generateClaudeGuidance(BASE_CASE as any, 'cross-1');
    const fallbackResult = generateEnhancedGuidance({
      ...BASE_CASE,
      charges: 'driving under the influence',
    } as any);

    for (const field of REQUIRED_ARRAY_FIELDS) {
      expect(
        Array.isArray((aiResult as any)[field]),
        `AI path: "${field}" should be an array`,
      ).toBe(true);
      expect(
        Array.isArray((fallbackResult as any)[field]),
        `Fallback path: "${field}" should be an array`,
      ).toBe(true);
    }

    expect(typeof aiResult.overview).toBe('string');
    expect(typeof fallbackResult.overview).toBe('string');
  });
});

describe('guidance claim boundaries', () => {
  it.each([
    ['en', ['Section 8 housing may be affected.', 'For help with fines call 211.', 'Under 18 years old, juvenile court may apply.', 'Bring 3 months of pay stubs to court.', 'A second-degree assault allegation may be disputed.'],
      ['Section 8888 applies.', 'A third-degree assault allegation.', 'A fine of 500 applies.', 'Up to a year in jail.', 'File within 5 days.']],
    ['es', ['La vivienda de la Sección 8 puede verse afectada.', 'Para ayuda con multas llame al 211.', 'Para menores de 18 años existe el tribunal juvenil.', 'Una agresión en segundo grado.'],
      ['Agresión en tercer grado.', 'Hasta un año de prisión.', 'La audiencia es en 3 días.', 'Una multa de 500 dólares.']],
    ['zh', ['第8节住房补贴可能受到影响。', '有关罚款，可以一起咨询。', '罚款问题请致电211。', '二级袭击指控。'],
      ['三级袭击指控。', '半年监禁。', '罚金为500美元。', '必须在48小时内提审。']],
  ] as const)('keeps supported %s guidance while excluding unverified legal claims', (language, keep, remove) => {
    const out = scopeGuidanceToSelectedCharges({warnings:[...keep,...remove]},
      {...BASE_CASE, jurisdiction:'NY', charges:['ny-assault-in-the-second-degree'], language} as any);
    expect(out.warnings).toEqual(keep);
  });
});

describe('AI selected-charge scope guard', () => {
  const nyPossessionCase = {
    jurisdiction: 'NY',
    charges: ['ny-possession-of-controlled-substance'],
    caseStage: 'arraignment',
    custodyStatus: 'released',
    hasAttorney: false,
  };

  it('removes unselected NY sibling-offense and school-zone sentences', () => {
    const scoped = scopeGuidanceToSelectedCharges({
      overview: 'The selected charge is possession. Drug trafficking may carry a different penalty. School-zone rules may also apply.',
      nextSteps: ['Review the possession evidence.', 'Ask about manufacturing defenses.'],
    }, nyPossessionCase as any);

    expect(scoped.overview).toBe('The selected charge is possession.');
    expect(scoped.nextSteps).toEqual(['Review the possession evidence.']);
  });

  it('preserves explicitly selected intent-to-distribute discussion', () => {
    const scoped = scopeGuidanceToSelectedCharges({
      overview: 'Possession with intent to sell is a fact counsel should review. Drug trafficking is a separate offense.',
    }, {
      ...nyPossessionCase,
      charges: ['ny-possession-with-intent-to-distribute'],
    } as any);

    expect(scoped.overview).toContain('intent to sell');
    expect(scoped.overview).not.toMatch(/drug trafficking/i);
  });

  it('normalizes the legacy NY ID before building the selected-charge scope', async () => {
    mockMessagesCreate.mockResolvedValue(makeMockApiResponse(VALID_CLAUDE_JSON));

    await generateClaudeGuidance({
      ...nyPossessionCase,
      charges: ['ny-possession-with-intent-to-distribute'],
    } as any, 'legacy-ny-id');

    const request = mockMessagesCreate.mock.calls.at(-1)?.[0];
    expect(request.messages[0].content).toContain(
      'Criminal Possession of a Controlled Substance in the Third Degree (N.Y. Penal Law § 220.16)',
    );
    expect(request.messages[0].content).not.toContain('Possession with Intent to Distribute');
  });

  it('allows school-zone discussion only after an explicit yes answer', () => {
    const scoped = scopeGuidanceToSelectedCharges({
      overview: 'The papers mention school grounds. Confirm the location with counsel.',
    }, {
      ...nyPossessionCase,
      schoolZoneStatus: 'yes',
    } as any);

    expect(scoped.overview).toContain('school grounds');
  });

  it('preserves the selected school-grounds offense when location status is no or unanswered', () => {
    const selectedSchoolCharge = 'Criminal Sale of a Controlled Substance in or Near School Grounds (220.44)';

    for (const schoolZoneStatus of ['no', undefined]) {
      const scoped = scopeGuidanceToSelectedCharges({
        overview: `The selected charge is ${selectedSchoolCharge}. The separate location details still require confirmation.`,
      }, {
        jurisdiction: 'NY',
        charges: ['ny-criminal-sale-of-controlled-substance-near-school-grounds'],
        caseStage: 'arraignment',
        custodyStatus: 'released',
        hasAttorney: false,
        ...(schoolZoneStatus ? { schoolZoneStatus } : {}),
      } as any);

      expect(scoped.overview).toContain(selectedSchoolCharge);
    }
  });

  it('preserves an explicit school-zone yes answer through mandatory PII redaction', async () => {
    mockMessagesCreate.mockResolvedValue(makeMockApiResponse({
      ...VALID_CLAUDE_JSON,
      overview: 'The papers mention school grounds. Confirm the location with counsel.',
    }));

    const result = await generateClaudeGuidance({
      ...nyPossessionCase,
      schoolZoneStatus: 'yes',
      incidentDescription: 'Call Jordan at 555-0100 about the location.',
    } as any, 'redaction-school-yes');

    const request = mockMessagesCreate.mock.calls.at(-1)?.[0];
    expect(request.messages[0].content).toContain('School-zone or location-based drug allegation status: yes.');
    expect(result.overview).toContain('school grounds');
  });

  it('suppresses school-zone output through the production path when the answer is unsure', async () => {
    mockMessagesCreate.mockResolvedValue(makeMockApiResponse({
      ...VALID_CLAUDE_JSON,
      overview: 'The papers mention school grounds. General legal information remains available.',
    }));

    const result = await generateClaudeGuidance({
      ...nyPossessionCase,
      schoolZoneStatus: 'unsure',
    } as any, 'redaction-school-unsure');

    const request = mockMessagesCreate.mock.calls.at(-1)?.[0];
    expect(request.messages[0].content).toContain('School-zone or location-based drug allegation status: unsure.');
    expect(result.overview).not.toContain('school grounds');
    expect(result.overview).toContain('General legal information');
  });

  it('removes unselected NY degree, statute, and penalty references through the production path', async () => {
    mockMessagesCreate.mockResolvedValue(makeMockApiResponse({
      ...VALID_CLAUDE_JSON,
      overview: 'The selected charge remains possession. The papers also describe § 220.06, Fifth Degree, and a Class D felony. Review the selected charge with counsel.',
      nextSteps: [
        'Review the selected charge with counsel.',
        'The § 220.09 Fourth Degree charge is a Class C felony.',
        'The selected misdemeanor remains subject to ordinary defense review.',
      ],
    }));

    const result = await generateClaudeGuidance({
      ...nyPossessionCase,
      schoolZoneStatus: 'no',
    } as any, 'redaction-ny-degree-scope');

    expect(result.overview).toBe('The selected charge remains possession. Review the selected charge with counsel.');
    expect(result.nextSteps).toEqual([
      'Review the selected charge with counsel.',
      'The selected misdemeanor remains subject to ordinary defense review.',
    ]);
    expect(JSON.stringify(result)).not.toMatch(/220\.06|220\.09|fifth degree|fourth degree|class [cd] felony/i);
  });

  it('keeps a selected non-drug title without endorsing a model-supplied class in a multi-charge case', async () => {
    mockMessagesCreate.mockResolvedValue(makeMockApiResponse({
      ...VALID_CLAUDE_JSON,
      overview: 'The papers mention Assault in the First Degree. It is a Class C felony. The selected possession charge is a misdemeanor.',
    }));

    const result = await generateClaudeGuidance({
      ...nyPossessionCase,
      charges: ['ny-possession-of-controlled-substance', 'ny-assault-in-the-first-degree'],
    } as any, 'redaction-ny-multicharge-scope');

    expect(result.overview).toContain('Assault in the First Degree');
    expect(result.overview).not.toContain('Class C felony');
  });

  it('scopes every selectable NY drug entry against unselected possession references', async () => {
    const selectedDrugIds = [
      'ny-criminal-sale-of-controlled-substance-fifth-degree',
      'ny-unlawful-manufacture-of-methamphetamine-third-degree',
      'ny-operating-as-major-trafficker',
      'ny-criminally-using-drug-paraphernalia-second-degree',
      'ny-criminal-sale-of-controlled-substance-near-school-grounds',
    ];

    for (const [index, selectedDrugId] of selectedDrugIds.entries()) {
      mockMessagesCreate.mockResolvedValue(makeMockApiResponse({
        ...VALID_CLAUDE_JSON,
        overview: `Guidance for ${selectedDrugId}. The response also cites § 220.03 possession of a controlled substance.`,
      }));

      const result = await generateClaudeGuidance({
        ...nyPossessionCase,
        charges: [selectedDrugId],
        schoolZoneStatus: selectedDrugId === 'ny-criminal-sale-of-controlled-substance-near-school-grounds' ? 'yes' : 'no',
      } as any, `redaction-ny-drug-scope-${index}`);

      expect(result.overview).toContain(`Guidance for ${selectedDrugId}`);
      expect(result.overview).not.toContain('220.03');
    }
  });
});


describe('reviewed classification alternatives in the actual AI request', () => {
  it.each(['standard', 'stream'])('withholds disputed NY citations throughout the %s request', async variant => {
    const selection = { ...BASE_CASE, jurisdiction: variant === 'stream' ? 'New York' : 'NY',
      charges: ['ny-aggravated-assault', 'ny-assault-with-deadly-weapon', 'ny-trespass-after-warning', 'ny-vandalism'] };
    const result = makeMockApiResponse(VALID_CLAUDE_JSON);
    const streaming = variant === 'stream';
    if (streaming) {
      mockMessagesStream.mockReturnValueOnce({
        async *[Symbol.asyncIterator]() {
          yield {type:'content_block_delta', delta:{type:'text_delta', text:result.content[0].text}};
        },
        finalMessage: async () => result,
      });
      await streamClaudeGuidance(selection as any, () => {}, 'ny-reference-stream');
    } else {
      mockMessagesCreate.mockResolvedValueOnce(result);
      await generateClaudeGuidance(selection as any, 'ny-reference-standard');
    }
    const request = (streaming ? mockMessagesStream : mockMessagesCreate).mock.calls.at(-1)![0];
    const prompt = request.messages[0].content as string;
    const line = prompt.split('\n').find(l => l.startsWith('CATALOG CHARGE DETAILS: '))!;
    const details = JSON.parse(line.slice('CATALOG CHARGE DETAILS: '.length));
    expect(details.map((item:any) => item.id)).toEqual(selection.charges);
    expect(details.map((item:any) => item.citation)).toEqual([null, null, null, 'N.Y. Penal Law § 145.00']);
    expect(prompt).toContain('A null citation is withheld');
    expect(prompt).not.toMatch(/120\.(11|10|05)|140\.(10|05)/);
  });

  it('carries both tiers and ordinary penalty conditions without inferring felony priors', async () => {
    mockMessagesCreate.mockResolvedValue(makeMockApiResponse(VALID_CLAUDE_JSON));
    await generateClaudeGuidance({ ...BASE_CASE, jurisdiction: 'CA', charges: ['ca-hsc-11377-a', 'ca-pen-490-4-a-1'], priorConvictions: true } as any, 'ca-alternative-tiers');
    const prompt = mockMessagesCreate.mock.calls.at(-1)![0].messages[0].content as string;
    const line = prompt.split('\n').find(l => l.startsWith('CATALOG CHARGE DETAILS: '))!;
    const details = JSON.parse(line.slice('CATALOG CHARGE DETAILS: '.length));
    expect(details).toHaveLength(2);
    expect(details[0]).toMatchObject({ id: 'ca-hsc-11377-a', categories: ['misdemeanor','felony'] });
    expect(details[0]).not.toHaveProperty('displayTier');
    expect(details[0].maxPenalty).toContain('Ordinarily up to 364 days');
    expect(details[0].maxPenalty).toContain('qualifying prior');
    expect(details[0].citation).toContain('11377(a)');
    expect(details[1].categories).toEqual(['misdemeanor','felony']);
    expect(prompt).toContain('not the filed classification or a sentence prediction');
    expect(prompt).toContain('A generic prior-convictions answer does not establish a qualifying prior');
  });
  it('does not supply reviewed details for unknown or cross-jurisdiction selections', async () => {
    for (const [i, fields] of [{ chargesUnknown: true, charges: ['ca-hsc-11377-a'] }, {charges: ['ny-possession-with-intent-to-distribute']}].entries()) {
      mockMessagesCreate.mockResolvedValue(makeMockApiResponse(VALID_CLAUDE_JSON));
      await generateClaudeGuidance({ ...BASE_CASE, jurisdiction: 'CA', ...fields } as any, `ca-unknown-scope-${i}`);
      const prompt = mockMessagesCreate.mock.calls.at(-1)![0].messages[0].content as string;
      expect(prompt).not.toContain('CATALOG CHARGE DETAILS:');
      expect(prompt).toContain('Do not infer a specific offense or degree');
    }
  });
});

describe('questionnaire facts sent to the mocked provider', () => {
  it.each([[true, 'Yes'], [false, 'No'], [null, 'Not specified'], [undefined, 'Not specified']] as const)(
    'preserves representation answer %s', async (answer, expected) => {
      mockMessagesCreate.mockResolvedValue(makeMockApiResponse(VALID_CLAUDE_JSON));
      await generateClaudeGuidance({ ...BASE_CASE, caseStage: 'unsure', hasAttorney: answer,
        priorConvictions: false, hasHousingAssistance: null }, 'tri-' + String(answer));
      const prompt = mockMessagesCreate.mock.calls.at(-1)![0].messages[0].content as string;
      expect(prompt.split('\n')).toContain('- Has Attorney: ' + expected);
      expect(prompt).toContain('CASE STAGE UNKNOWN');
      expect(prompt).toContain('Prior convictions: No');
      expect(prompt).not.toContain('In public or subsidized housing:');
    });
});

describe('Arizona source boundaries', () => {
  const answers = { ...BASE_CASE, jurisdiction: 'AZ', charges: ['az-aggravated-assault'],
    custodyStatus: 'ownRecognizance', caseStage: 'arrest', supervisionStatus: 'probation' };
  it.each(['stream', 'standard'])('uses local facts before validating the %s plan', async variant => {
    const response = makeMockApiResponse({
      ...VALID_CLAUDE_JSON,
      overview: 'First-degree assault carries up to 20 years in prison. Release conditions and existing probation can overlap.',
      chargeClassifications: [{ name: 'Wrong provider charge', maxPenalty: '20 years' }],
      warnings: ['Maricopa County has a local process.', 'Arraignment within 24 hours of arrest.', 'A separate reporting condition may apply.'],
      deadlines: [
        { event: 'Arraignment', timeframe: 'Within 24 hours', description: 'Bad timing', priority: 'important' },
        { event: 'Probation reporting', timeframe: 'Check the order', description: 'Separate requirement', priority: 'important' },
      ],
      collateralConsequences: [{ category: 'benefits', consequence: 'SNAP is restricted during supervision.', timing: 'Now', actionNote: 'Incorrect claim' }],
    });
    const streaming = variant === 'stream';
    if (streaming) mockMessagesStream.mockReturnValueOnce({
      async *[Symbol.asyncIterator]() {
        yield {type:'content_block_delta', delta:{type:'text_delta', text:response.content[0].text}};
      },
      finalMessage: async () => response,
    });
    else mockMessagesCreate.mockResolvedValueOnce(response);
    const result = streaming
      ? await streamClaudeGuidance(answers, () => {}, 'az-test-stream')
      : await generateClaudeGuidance(answers, 'az-test-standard');
    const prompt = (streaming ? mockMessagesStream : mockMessagesCreate).mock.calls.at(-1)![0].messages[0].content;
    expect(prompt).toContain('Aggravated Assault (A.R.S. § 13-1204)');
    expect(prompt).toContain('Supervision status: probation');
    expect(prompt).not.toMatch(/20 years|Modified ban|Ban applies during supervision|Maricopa/);
    expect(result.overview).toBe('Release conditions and existing probation can overlap.');
    expect(result.warnings).toEqual(['A separate reporting condition may apply.']);
    expect(result.chargeClassifications?.[0].title).toBe('Aggravated Assault');
    expect(result.timeline.map(s => s.stage)).toEqual(['Release', 'Preliminary hearing or indictment', 'Arraignment', 'Pretrial and possible trial']);
    expect(result.deadlines.map(d => d.event)).toEqual(['Preliminary hearing', 'Arraignment', 'Probation reporting']);
    expect(result.deadlines[0].timeframe).toContain('20 days');
    const {validateLegalGuidance}=await import('../server/services/legal-accuracy-validator');
    const args=vi.mocked(validateLegalGuidance).mock.calls.at(-1)!;
    expect(args[2]?.providerNarrative?.deadlines?.map(d=>d.event)).not.toContain('Arraignment');
    expect(args[2]?.providerNarrative?.deadlines?.map(d=>d.event)).toContain('Probation reporting');
    expect(result.deadlines[1].timeframe).toContain('30 days');
    expect(JSON.stringify(result)).not.toMatch(/20 years|First-degree|24 hours|Wrong provider|SNAP|Incorrect claim/);
  });

  it.each([
    ['es', 'Agresión de primer grado.', 'Hay condiciones de libertad.'],
    ['zh', '一级袭击罪。', '释放条件可能适用。'],
  ])('keeps the useful %s context without a fictitious degree or dangling contact', (language, bad, good) => {
    const scoped = scopeGuidanceToSelectedCharges({
      overview: bad + ' ' + good, resources: [{type: 'court', description: 'Maricopa County', contact: 'x'}],
    }, { ...answers, language });
    expect(scoped.overview).toBe(good);
    expect(scoped.resources).toEqual([]);
  });

  it('keeps unknowns and non-felony complaints separate from known felony and custody facts', () => {
    const rules = (extra: Partial<typeof answers>) => generateEnhancedGuidance({ ...answers, ...extra });
    expect(rules({ custodyStatus: 'detained' }).deadlines.map(d => d.timeframe)).toEqual([
      'If held, within 24 hours of arrest', 'Generally within 10 days of the initial appearance', 'Generally within 10 days of filing',
    ]);
    expect(rules({ caseStage: 'unsure' }).deadlines).toEqual([]);
    expect(rules({ custodyStatus: 'unsure' }).timeline.every(t => !t.completed)).toBe(true);
    expect(rules({ charges: ['az-assault-misdemeanor'] }).timeline.map(t => t.stage)).not.toContain('Preliminary hearing or indictment');
    expect(rules({}).deadlines).toEqual(expect.arrayContaining([expect.objectContaining({ timeframe: 'Generally within 20 days of the initial appearance' })]));
  });
});

describe('source containment outside Arizona', () => {
  it.each([
    ['en', 'Up to 999 years in prison.', 'A fine of $12,000 applies.', 'Arraignment within 48 hours.'],
    ['es', 'Hasta veinte años de prisión.', 'Una multa de 500 dólares.', 'La audiencia es en 3 días.'],
    ['zh', '最高可判二十年监禁。', '罚金为500美元。', '必须在48小时内提审。'],
  ])('filters nested %s claims while preserving unrelated help and questions', (language, prison, fine, clock) => {
    for (const charges of [[], ['ny-assault-in-the-first-degree']]) {
      const result = scopeGuidanceToSelectedCharges({
        overview: prison + ' Check the release papers.',
        warnings: [fine, clock, 'Help is available 24 hours a day.', 'What about events 3 years ago?'],
        deadlines: [{ event: 'Court hearing', timeframe: '48 hours', daysFromNow: 2, description: 'Ask about access.' }],
        courtPreparation: ['Courtroom access.', 'The charge is under § 999.999.'],
      }, { ...BASE_CASE, charges, language, jurisdiction: 'NY' } as any);
      expect(result.overview).toBe('Check the release papers.');
      expect(result.warnings).toEqual(['Help is available 24 hours a day.', 'What about events 3 years ago?']);
      expect(result.courtPreparation).toEqual(['Courtroom access.']);
      expect(result.deadlines[0].timeframe).not.toMatch(/\d/);
      expect(result.deadlines[0]).not.toHaveProperty('daysFromNow');
    }
  });

  it.each(['stream', 'standard'])('applies the boundary to the %s provider response before validation', async variant => {
    const response = makeMockApiResponse({
      ...VALID_CLAUDE_JSON, overview: 'Up to 999 years in prison. A release order may affect travel.',
      warnings: ['Arraignment within 24 hours of arrest.', 'An interpreter can help.'],
      chargeClassifications: [{ name: 'Wrong', maxPenalty: '999 years' }],
    });
    const input = { ...BASE_CASE, jurisdiction: 'NY', charges: ['ny-assault-in-the-first-degree'] } as any;
    if (variant === 'stream') {
      mockMessagesStream.mockReturnValueOnce({
        async *[Symbol.asyncIterator]() {
          yield { type: 'content_block_delta', delta: { type: 'text_delta', text: response.content[0].text } };
        },
        finalMessage: async () => response,
      });
    } else mockMessagesCreate.mockResolvedValueOnce(response);
    const result = variant === 'stream'
      ? await streamClaudeGuidance(input, () => {}, 'contain-stream')
      : await generateClaudeGuidance(input, 'contain-normal');
    expect(result.overview).toBe('A release order may affect travel.');
    expect(result.warnings).toEqual(['An interpreter can help.']);
    expect(result.chargeClassifications?.[0].maxPenalty).toBe('');
    const prompt = (variant === 'stream' ? mockMessagesStream : mockMessagesCreate).mock.calls.at(-1)![0].messages[0].content;
    expect(prompt).not.toMatch(/20 years|180\.80|24 hours of arrest/);
  });
});

import { EQUITY_TEST_SCENARIOS } from '../server/services/equity-test-scenarios';
import { getChargeById } from '../shared/criminal-charges';

describe('Selected locations, stages and audit charges', () => {
  const az = { ...BASE_CASE, jurisdiction:'AZ', charges:['az-aggravated-assault'] };
  it.each(['Phoenix, AZ','Maricopa County','Phoenix','Tucson','', 'Maricopa, AZ'])('does not infer an office from an uncollected location %s', arrestLocation => {
    const contact = { type:'defender', description:'Maricopa County Public Defender', contact:'Phoenix' };
    const plan = scopeGuidanceToSelectedCharges({resources:[contact],overview:'第一句。第二句。'}, {...az,arrestLocation});
    expect(plan.resources).toEqual([]);
    expect(plan.overview).toBe('第一句。第二句。');
  });
  it.each([
    ['yes', 'es', '10 días', '10 días', 'Referencias legales'],
    ['no', 'zh', '20天', '30天', '法律引用'],
    ['notArrested', 'en', '20 days', '30 days', 'Statute Citations'],
    ['bail', 'en', '20 days', '30 days', 'Statute Citations'],
    ['recognizance', 'en', '20 days', '30 days', 'Statute Citations'],
  ])('uses chat custody %s for both rules and model output', async (custodyStatus, language, preliminary, filing, area) => {
    const answers = {...az, caseStage:'arrest', custodyStatus, language};
    mockMessagesCreate.mockResolvedValueOnce(makeMockApiResponse({...VALID_CLAUDE_JSON,
      deadlines:[],
      uncertainties:[{area:'  STATUTE CITATIONS ',note:'Model wording'}, {area, note:'Another wording'}],
      resources:[{type:'Legal assistance', description:'Court contact', contact:'Maricopa County', website:'https://wrong.invalid'}],
    }));
    for (const result of [generateEnhancedGuidance(answers), await generateClaudeGuidance(answers, 'chat-'+custodyStatus)]) {
      if (custodyStatus === 'no') expect(result.timeline.some(item => item.completed)).toBe(false);
      expect(result.deadlines.at(-2)?.timeframe).toContain(preliminary);
      expect(result.deadlines.at(-1)?.timeframe).toContain(filing);
      expect(result.uncertainties?.filter(item => item.area === area)).toHaveLength(1);
      expect(result.resources[0].website).toContain('search.211arizona.org/');
      expect(JSON.stringify(result)).not.toMatch(/Maricopa|wrong.invalid|Model wording|Another wording/);
    }
  });
  it.each(['trial','sentencing','appeal'])('avoids earlier steps at %s in both paths',async caseStage=>{
    const answers = {...az,caseStage};
    mockMessagesCreate.mockResolvedValueOnce(makeMockApiResponse({...VALID_CLAUDE_JSON,
      deadlines:['Disclosure', 'Pre-Trial Motions Deadline', 'Grand jury', 'Indictment', 'Plea offer', 'Motion deadline',
        'Conferencia previa al juicio', 'Gran jurado', '认罪协商', '审前动议', 'Court date']
        .map(event => ({event, timeframe:'See notice', description:event === 'Court date' ? 'Pre-trial deadline' : 'See order', priority:'normal'}))}));
    const rulesPlan=generateEnhancedGuidance(answers);
    for(const result of [rulesPlan,await generateClaudeGuidance(answers,'later-'+caseStage)]){
      expect(result.timeline?.map(item=>item.stage.toLowerCase())).toEqual([caseStage]);
      expect(result.deadlines.map(d=>d.event)).toEqual([]);
      expect(result.uncertainties?.some(item=>item.area==='Statute Citations')).toBe(true);
    }
  });
  it.each([['es', 'La puesta en libertad', 'Divulgación de pruebas'], ['zh', '获释', '证据披露']])(
    'localizes release facts and subsequent disclosure for %s', (language, release, disclosure) => {
      const answers = {...az, language, custodyStatus:'released'};
      const early = generateEnhancedGuidance({...answers,caseStage:'arrest'});
      expect(early.overview).toContain(release);
      expect(early.mockQA[0].question).toMatch(/condiciones de libertad|释放条件/);
      const pretrial = generateEnhancedGuidance({...answers,caseStage:'pretrial'});
      expect(pretrial.timeline[0].stage).toBe(disclosure);
      expect(pretrial.deadlines[0].event).toBe(disclosure);
    });
  it('separates current custody from release history and preserves other resources',()=>{
    const detained=generateEnhancedGuidance({...az,caseStage:'arrest',custodyStatus:'yes'});
    expect(detained.overview).toContain('currently in custody');
    expect(detained.warnings.join(' ')).toContain('while in custody');
    const cited=generateEnhancedGuidance({...az,caseStage:'arrest',custodyStatus:'no',hasAttorney:true});
    expect(cited.timeline.some(t=>t.completed)).toBe(false);
    expect(cited.overview).not.toMatch(/arrested|released/i);
    expect(cited.resources.map(r=>r.type)).toEqual(['Legal Aid Society','Court Self-Help Center']);
    expect(detained.resources).toHaveLength(3);
  });
  it('keeps ongoing events and unlabelled uncertainties despite earlier-stage references',async()=>{
    const events=['Restitution','Probation','Pretrial Services check-in'];
    mockMessagesCreate.mockResolvedValueOnce(makeMockApiResponse({...VALID_CLAUDE_JSON,
      uncertainties:[{note:'Open question'}],deadlines:events.map((event,i)=>({event,timeframe:'See order',description:['your plea agreement','motion to revoke','pretrial'][i],priority:'normal'}))}));
    const result=await generateClaudeGuidance({...az,caseStage:'sentencing',hasAttorney:true},'ongoing');
    expect(result.deadlines.map(d=>d.event)).toEqual(events);
    expect(result.uncertainties).toContainEqual({area:'Other',note:'Open question'});
    expect(result.resources.some(r=>r.website?.includes('211arizona'))).toBe(false);
  });
  it('checks earlier stages across fields and preserves localized reporting duties',async()=>{
    const rows=[['Hearing','Before trial','General'],['Review','See papers','Initial appearance'],['Check-in','See order','Servicios Previos al Juicio'],['审前服务','见通知','审前']];
    mockMessagesCreate.mockResolvedValueOnce(makeMockApiResponse({...VALID_CLAUDE_JSON,
      deadlines:rows.map(([event,timeframe,description])=>({event,timeframe,description,priority:'normal'}))}));
    const result=await generateClaudeGuidance({...az,caseStage:'sentencing'},'other-fields');
    expect(result.deadlines.map(d=>d.event)).toEqual(['Check-in','审前服务']);
  });
  it('keeps independent and post-trial deadlines at a later stage', async () => {
    const events = ['Probation reporting', 'Motion for new trial', 'Notice of appeal'];
    mockMessagesCreate.mockResolvedValueOnce(makeMockApiResponse({...VALID_CLAUDE_JSON,
      deadlines:events.map(event => ({event,timeframe:'See order',description:'See notice',priority:'normal'}))}));
    const result = await generateClaudeGuidance({...az,caseStage:'sentencing'},'later-keep');
    expect(result.deadlines.map(d => d.event)).toEqual(events);
  });
  it.each(EQUITY_TEST_SCENARIOS)('resolves both prompts for $id', async pair=>{
    const id=pair.scenarioA.caseDetails.charges[0];
    const charge=getChargeById(id)!;
    expect(charge?.jurisdiction).toBe(pair.scenarioA.caseDetails.jurisdiction);
    for(const scenario of [pair.scenarioA,pair.scenarioB]){
      expect(scenario.caseDetails.charges).toEqual([id]);
      mockMessagesCreate.mockResolvedValueOnce(makeMockApiResponse(VALID_CLAUDE_JSON));
      await generateClaudeGuidance(scenario.caseDetails as any, pair.id+scenario.label);
      const prompt=mockMessagesCreate.mock.calls.at(-1)![0].messages[0].content;
      expect(prompt).toContain('- Charges: '+charge.name);
    }
  });
});

describe('the model cannot choose a California filing grade', () => {
  it('exercises every selectable California record against synthetic provider grades', async () => {
    const { CALIFORNIA_CANONICAL_RECORDS } = await import('../shared/california-authority');
    const { resolveGuidanceCharge, guidanceChargeLabel } = await import('../shared/guidance-charge-resolution');
    const rows = CALIFORNIA_CANONICAL_RECORDS.filter(row => row.selectable);
    expect(rows.length).toBeGreaterThanOrEqual(703);
    for (const row of rows) {
      const id = row.canonicalId;
      const saved = { id, name: 'STALE', classification: 'felony', code: 'old' };
      const label = guidanceChargeLabel(saved, resolveGuidanceCharge(saved, 'CA'));
      expect(label.name, id).toBe(row.officialTitle);
      expect(label.grades, id).toEqual(row.categories);
      for (const grade of ['felony', 'misdemeanor', 'infraction']) {
        if (row.categories?.length === 1 && row.categories[0] === grade) continue;
        const scoped = scopeGuidanceToSelectedCharges({
          overview: 'Your case is a ' + grade + '. Which subdivision appears on the notice?',
        }, { ...BASE_CASE, jurisdiction: 'CA', charges: [id] } as any);
        expect(scoped.overview, id).toBe('Which subdivision appears on the notice?');
      }
    }
  }, 30000);

  it.each(['It is a felony.', 'Se trata de un delito grave.', '这是重罪。'])(
    'removes unsupported grades from nested text and retains useful questions (%s)', warning => {
      const result = scopeGuidanceToSelectedCharges({
        criticalAlerts: ['Police body camera footage may exist. Reach a lawyer today.'],
        warnings: [warning, 'Police body camera footage is available.', 'Which release conditions apply?'],
      }, { ...BASE_CASE, jurisdiction: 'CA', charges: ['ca-petty-theft'] } as any);
      expect(result.warnings).toEqual(['Which release conditions apply?']);
      expect(result.criticalAlerts).toEqual([]);
    },
  );

  it('does not carry over voting and firearm consequences to an unknown Arizona charge', () => {
    const result = scopeGuidanceToSelectedCharges({
      collateralConsequences: ['Voting', 'Firearms', 'Housing'].map(category =>
        ({ category, consequence: 'Possible impact', timing: 'Later', actionNote: 'What may apply?' })),
    }, { ...BASE_CASE, jurisdiction: 'AZ', charges: [], chargesUnknown: true } as any);
    expect(result.collateralConsequences.map((item: any) => item.category)).toEqual(['Housing']);
  });
});

describe('provider fact boundary corpus',()=>{
  const scoped=(text:string,id='ny-assault-in-the-second-degree',jurisdiction='NY')=>
    scopeGuidanceToSelectedCharges({warnings:[text]},{...BASE_CASE,jurisdiction,charges:[id]}).warnings;
  it.each(['multa de quinientos dólares','cien dólares','un plazo de diez días para apelar','2 weeks out','En un plazo de 10 días','dentro de los 10 días','10 days later','30-day appeal window',
    'allow 10 days for an appeal','Mil quinientos dólares','medio año de cárcel',
    'First-degree assault','Agresión de primer grado','一级袭击罪'])('withholds %s',text=>{
    expect(scoped(text)).toEqual([]);
  });
  it('keeps the full compound title only for the matching degree',()=>{
    expect(scoped('First-degree grand theft','fl-grand-theft-in-the-first-degree','FL')).toEqual(['First-degree grand theft']);
    expect(scoped('Second-degree grand theft','fl-grand-theft-in-the-first-degree','FL')).toEqual([]);
  });
  it.each(['Beneficios de Sección 8 de vivienda','Section 8 vouchers','Section 504 plans','A protective order may last up to 3 years.','Children under 18 years old may be housed separately from an adult jail.',
    'If you have 2 years of steady employment, court records may help.',
    'Si tiene 5 años de empleo, el tribunal puede pedir registros.', '两年前被捕过',
    'Section 8 benefits','2nd-degree assault','Agresión de segundo grado','二级袭击罪'])('preserves %s',text=>{
    expect(scoped(text)).toEqual([text]);
  });
  it.each(['First-degree murder','1st-degree murder','Asesinato de primer grado','一级谋杀罪'])('keeps only the selected degree for %s',text=>{
    expect(scoped(text,'ca-murder-in-the-first-degree','CA')).toEqual([text]);
    expect(scoped(text,'ca-murder-in-the-second-degree','CA')).toEqual([]);
  });
  it('supports the selected parent without authorizing siblings',()=>{
    expect(scoped('See § 782.04.','fl-murder-in-the-first-degree','FL')).toEqual(['See § 782.04.']);
    expect(scoped('See § 782.04(2).','fl-murder-in-the-first-degree','FL')).toEqual([]);
  });
});

describe('provider sentences that must survive alongside unsupported claims', () => {
  const review = (data: object, id = 'ca-petty-theft', jurisdiction = 'CA') =>
    scopeGuidanceToSelectedCharges(data, {...BASE_CASE, jurisdiction, charges:[id]} as any);

  it.each([
    'An attorney with specific experience in serious violent felonies is especially important to find as quickly as possible.',
    'La experiencia en delitos graves puede ser importante para elegir defensa.',
    '律师处理严重罪行的经验很重要。',
  ])('keeps escalation text and normalizes alert objects before filtering (%s)', text => {
    const alerts = [{message:text}, {warning:'You have been charged with a felony.'}];
    expect(review({criticalAlerts:alerts}).criticalAlerts).toEqual([text]);
    expect(review({criticalAlerts:[text]}).criticalAlerts).toEqual([text]);
  });

  it.each([
    'Could a lawyer check whether any body camera footage exists?',
    '¿Puede la defensa averiguar si hay grabaciones de cámaras corporales?',
    '律师可以确认是否有执法记录仪录像吗？',
    'Section 8 benefits may depend on household circumstances.',
    'Los beneficios de la Sección 8 dependen del hogar.',
    '第8条住房补助可能与家庭情况有关。',
    'The court may consider whether the person was 17 years old.',
    'El tribunal puede tomar en cuenta si tenía 17 años de edad.',
    '少年法庭可能需要确认当时是否已满17岁。',
    'What deadline does the DMV notice give for requesting a hearing?',
    '¿Qué plazo indica el aviso del DMV para solicitar una audiencia?',
    'DMV 通知列出的听证申请期限是什么时候？',
    'Una infracción de las condiciones de libertad puede tener consecuencias.',
    '律师可以说明哪些因素可能减轻罪责。',
  ])('preserves useful context and questions (%s)', text => {
    expect(review({warnings:[text]}).warnings).toEqual([text]);
  });

  it.each([
    ['VT','vt-retail-theft-misdemeanor','Retail Theft - Misdemeanor'],
    ['AZ','az-animal-cruelty-misdemeanor','Animal Cruelty (Misdemeanor)'],
  ])('allows a selected title but no additional unsupported grade in %s', (jurisdiction,id,title) => {
    const text = 'The paperwork lists '+title+'.';
    const scoped = review({warnings:[text,title+' is a felony.']}, id, jurisdiction);
    expect(scoped.warnings).toEqual([text]);
  });

  it('keeps relevant Arizona firearm information and does not match fragments inside words', () => {
    const collateralConsequences = [
      {category:'Firearms',consequence:'Firearm rights may depend on which court orders apply.'},
      {category:'Housing',consequence:'Resources devoted to housing can help when pivoting to a new job.'},
    ].map(row=>({...row,timing:'Depends on the outcome',actionNote:'Which conditions apply?'}));
    expect(review({collateralConsequences},'az-unlawful-carrying-of-weapon','AZ').collateralConsequences)
      .toEqual(collateralConsequences);
    expect(review({collateralConsequences},'az-animal-cruelty-misdemeanor','AZ').collateralConsequences)
      .toEqual(collateralConsequences.slice(1));
  });
});

it.each(['max_tokens','end_turn'])('counts consumed tokens once on rejected streams (%s)',async stop_reason=>{
  const {recordAICost}=await import('../server/services/cost-tracker');
  vi.mocked(recordAICost).mockClear();
  mockMessagesStream.mockReturnValueOnce({
    async *[Symbol.asyncIterator]() {
      yield {type:'content_block_delta', delta:{type:'text_delta',text:'{' }};
    },
    finalMessage: async () => ({stop_reason,usage:{input_tokens:2000,output_tokens:1000}}),
  });
  await expect(streamClaudeGuidance({jurisdiction:'AZ',caseStage:'arrest',charges:['az-assault-misdemeanor'],custodyStatus:'no',language:'zh'},()=>{})).rejects.toThrow();
  expect(recordAICost).toHaveBeenCalledTimes(1);
  expect(recordAICost).toHaveBeenCalledWith(expect.closeTo(0.021,6),'claude-guidance');
});

it.each(['zh','es'])('accepts unambiguous localized machine labels on the stream (%s)',async language=>{
  const response=makeMockApiResponse({...VALID_CLAUDE_JSON,
    immediateActions:[{action:'Notice',urgency:language==='zh'?'高':'alta'}],
    deadlines:[{event:'Notice',timeframe:'See order',description:'Notice',priority:language==='zh'?'重要':'importante'}],
  });
  mockMessagesStream.mockReturnValueOnce({
    async *[Symbol.asyncIterator](){yield {type:'content_block_delta',delta:{type:'text_delta',text:response.content[0].text}}},
    finalMessage:async()=>response,
  });
  const plan=await streamClaudeGuidance({...BASE_CASE,language} as any,()=>{});
  expect(plan.immediateActions[0].urgency).toBe('high');
  expect(plan.deadlines[0].priority).toBe('important');
});

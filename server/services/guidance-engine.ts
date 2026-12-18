import { chargeTopic, selectedTopics } from './guidance-topics';
import { citationReminder } from './guidance-citation-reminder';
import { arizonaCustody, arizonaText, arizonaDefenseDirectory, arizonaSchedule, laterArizonaStage } from './arizona-guidance';
import { normalizeJurisdictionCode } from '@shared/guidance-jurisdiction';
import { isUnknownStage } from "../../shared/guidance-answers";
// Enhanced Legal Guidance Generation Engine
// Implements charge-specific, jurisdiction-specific, and case-stage guidance

import { canOfferCharge } from '@shared/guidance-fact-policy';
import { publicCharge, getChargeById, normalizeChargeId } from '../../shared/criminal-charges';
import { JURISDICTION_PROCEDURE_RULES, PRELIMINARY_HEARING_ESTIMATE_JURISDICTIONS, DISCOVERY_DEADLINE_ESTIMATE_JURISDICTIONS } from '../../shared/jurisdiction-procedure-rules';

interface CaseData {
  language?: string;
  jurisdiction: string;
  charges: string | string[];
  caseStage: string;
  custodyStatus: string;
  hasAttorney?: boolean | null;
  supervisionStatus?: string;
  citizenshipStatus?: string;
  hasMinorChildren?: boolean | null;
  hasProfessionalLicense?: boolean | null;
  hasHousingAssistance?: boolean | null;
  schoolZoneStatus?: 'yes' | 'no' | 'unsure';
}

interface GuidanceDeadline {
  event: string;
  timeframe: string;
  description: string;
  priority: 'critical' | 'important' | 'normal';
  daysFromNow?: number;
  isEstimate?: boolean;
}

interface GuidanceResource {
  type: string;
  description: string;
  contact: string;
  hours?: string;
  website?: string;
}

export interface ImmediateAction {
  action: string;
  urgency: 'urgent' | 'high' | 'medium' | 'low';
  treatment?: 'practical' | 'legal-information';
}

interface MockQAItem {
  question: string;
  suggestedResponse: string;
  explanation: string;
  category: 'identity' | 'charges' | 'circumstances' | 'plea' | 'procedural' | 'general';
}

interface CollateralConsequenceItem {
  category: string;
  consequence: string;
  timing: string;
  actionNote: string;
}

interface UncertaintyItem {
  area: string;
  note: string;
}

interface EnhancedGuidance {
  overview: string;
  criticalAlerts: string[];
  immediateActions: ImmediateAction[];
  nextSteps: string[];
  deadlines: GuidanceDeadline[];
  rights: string[];
  resources: GuidanceResource[];
  warnings: string[];
  evidenceToGather: string[];
  courtPreparation: string[];
  avoidActions: string[];
  timeline: Array<{
    stage: string;
    description: string;
    timeframe: string;
    completed: boolean;
    isEstimate?: boolean;
  }>;
  mockQA?: MockQAItem[];
  collateralConsequences?: CollateralConsequenceItem[];
  uncertainties?: UncertaintyItem[];
}

// Timing constants are retained in the research table and checked separately
// by the eval harness. Only an event-specific schedule may supply a clock.
// Charge-specific guidance database
const guidanceForLanguage = (text: ReturnType<typeof arizonaText>) => ({
  'dui': {
    name: 'DUI/DWI',
    immediateActions: [
      'Availability and timing of independent blood or breath testing under the applicable law',
      'Medical conditions that may affect test results',
      'Scene conditions and any existing photographs or recordings',
      'Administrative license-hearing procedures and the deadline stated in the applicable notice'
    ],
    evidenceToGather: [
      'Breathalyzer calibration records',
      'Police dash cam and body cam footage',
      'Medical records showing conditions affecting sobriety',
      'Witness statements from the scene',
      'Weather and road condition reports'
    ],
    defenseStrategies: [
      'Breath-test accuracy and device maintenance',
      'How field sobriety tests were administered',
      'Legal grounds for the stop and detention',
      'Custodial questioning and applicable rights'
    ],
    collateralConsequences: [
      'License suspension (administrative and criminal)',
      'Ignition interlock device requirement',
      'Increased insurance rates',
      'Employment impacts for commercial drivers'
    ]
  },
  'assault': {
    name: 'Assault',
    immediateActions: [
      'Seek medical attention for any injuries',
      'Document all injuries with photographs',
      'Gather contact information for witnesses',
      'Avoid contact with alleged victim'
    ],
    evidenceToGather: [
      'Medical records for all parties',
      'Security camera footage from scene',
      'Text messages or communications before/after incident',
      'Photos of scene and any property damage',
      'Character reference letters'
    ],
    defenseStrategies: [
      'Self-defense claim documentation',
      'Challenge witness credibility',
      'Examine physical evidence consistency',
      'Question police investigation thoroughness'
    ],
    collateralConsequences: [
      'Restraining order possibilities',
      'Professional license impacts',
      'Immigration consequences',
      'Firearm possession restrictions'
    ]
  },
  'drug': {
    name: 'Drug Possession',
    immediateActions: [
      text('In drug cases, what do the papers say about the substance or item and the alleged conduct?',
        'En casos de drogas, ¿qué dicen los documentos sobre la sustancia u objeto y la conducta alegada?', '在毒品案件中，文件如何描述相关物质或物品以及被指控的行为？'),
      text('Are there questions about a search or seizure to discuss with a lawyer?',
        '¿Hay preguntas sobre un registro o una incautación para consultar con un abogado?', '对于搜查或扣押，是否有需要与律师讨论的问题？')
    ],
    evidenceToGather: [
      text('Relevant prescriptions, if any', 'Recetas médicas pertinentes, si las hay', '相关处方（如有）'),
      text('How possession is alleged, if relevant', 'Cómo se alega la posesión, si corresponde', '有关持有的指控（如适用）'),
      text('Chain of custody and testing records, if applicable', 'Registros de cadena de custodia y análisis, si corresponde', '证物保管链和检测记录（如适用）')
    ],
    defenseStrategies: [
      'Challenge search and seizure legality',
      'Question constructive possession elements',
      'Examine chain of custody procedures',
      'Challenge field test accuracy'
    ],
    collateralConsequences: [
      'Driver\'s license suspension',
      'Federal student aid eligibility',
      'Professional licensing impacts',
      'Immigration consequences for non-citizens'
    ]
  },
  'theft': {
    name: 'Theft/Larceny',
    immediateActions: [
      'Gather proof of ownership or legitimate access',
      'Document your whereabouts during alleged incident',
      'Collect receipts and financial records',
      'Avoid discussing the incident with witnesses'
    ],
    evidenceToGather: [
      'Receipts, bank statements, proof of purchase',
      'Alibi witnesses and documentation',
      'Security footage from multiple locations',
      'Digital evidence (GPS, cell phone records)',
      'Employment records and timekeeping'
    ],
    defenseStrategies: [
      'Prove lawful ownership or right to possess',
      'Establish alibi with concrete evidence',
      'Challenge witness identification',
      'Question intent to permanently deprive'
    ],
    collateralConsequences: [
      'Restitution requirements',
      'Civil liability exposure',
      'Employment background check impacts',
      'Professional licensing consequences'
    ]
  },
  'domestic': {
    name: 'Domestic Violence',
    immediateActions: [
      'Understand no-contact order implications',
      'Find alternative housing if needed',
      'Document any injuries or property damage',
      'Gather character witnesses'
    ],
    evidenceToGather: [
      'Medical records and injury photos',
      'Communications history with alleged victim',
      '911 call recordings',
      'Witness statements supporting your version',
      'Evidence of alleged victim\'s credibility issues'
    ],
    defenseStrategies: [
      'Challenge witness credibility and motives',
      'Present alternative explanations for injuries',
      'Document history of false allegations',
      'Examine police response and investigation'
    ],
    collateralConsequences: [
      'Mandatory protective orders',
      'Child custody and visitation impacts',
      'Firearm possession prohibition',
      'Immigration consequences'
    ]
  },
  'fraud': {
    name: 'Fraud/White Collar Crime',
    immediateActions: [
      'Preserve all financial documents and records',
      'Do not destroy or alter any documents',
      'Continuing transactions connected to a fraud investigation while charges are pending can be interpreted as evidence of intent — attorneys typically advise pausing any related activity.',
      'Communication between co-defendants can complicate legal strategy and may raise evidentiary concerns — attorneys commonly advise limiting such contact.'
    ],
    evidenceToGather: [
      'Bank statements and financial records',
      'Email communications and correspondence',
      'Contracts and agreements',
      'Proof of authorization for transactions',
      'Character references from professional contacts'
    ],
    defenseStrategies: [
      'Prove lack of intent to defraud',
      'Document authorization or consent',
      'Challenge amount calculations',
      'Examine evidence of good faith belief'
    ],
    collateralConsequences: [
      'Asset forfeiture and restitution',
      'Professional license revocation',
      'Banking and credit impacts',
      'Employment restrictions in financial sectors'
    ]
  },
  'burglary': {
    name: 'Burglary',
    immediateActions: [
      'Document your whereabouts during alleged incident',
      'Identify alibi witnesses immediately',
      'Do not discuss case with anyone except attorney',
      'Preserve any evidence of where you were'
    ],
    evidenceToGather: [
      'Alibi evidence (receipts, GPS data, witnesses)',
      'Security footage from other locations',
      'Phone records showing location',
      'Work attendance or time records',
      'Social media posts with timestamps'
    ],
    defenseStrategies: [
      'Establish solid alibi with evidence',
      'Challenge eyewitness identification',
      'Question forensic evidence collection',
      'Examine intent elements'
    ],
    collateralConsequences: [
      'Enhanced penalties for prior convictions',
      'Ineligibility for certain housing',
      'Employment background check impacts',
      'Immigration consequences'
    ]
  },
  'traffic': {
    name: 'Traffic Violation',
    immediateActions: [
      'Note all details of the incident immediately',
      'Take photos of the location and signage',
      'Gather contact info from any witnesses',
      'Check your driving record for accuracy'
    ],
    evidenceToGather: [
      'Photos of traffic signs and road conditions',
      'Dashcam or witness footage',
      'Weather reports for that day',
      'Maintenance records for speed detection equipment',
      'Your driving history'
    ],
    defenseStrategies: [
      'Challenge equipment calibration',
      'Question officer\'s observation point',
      'Document unclear or missing signage',
      'Present evidence of emergency situation'
    ],
    collateralConsequences: [
      'Points on license',
      'Insurance rate increases',
      'License suspension for repeat offenses',
      'Commercial driving impacts'
    ]
  },
  'weapons': {
    name: 'Weapons Offense',
    immediateActions: [
      text('Do the court papers list any limits on possessing or carrying weapons?',
        '¿Los documentos judiciales indican límites a la posesión o al porte de armas?', '法院文件是否列出了持有或携带武器的限制？'),
      text('What type of item is alleged, and do any ownership or transport rules apply?',
        '¿De qué objeto se trata y se aplican normas sobre propiedad o transporte?', '指控涉及什么物品？是否有适用的所有权或运输规定？')
    ],
    evidenceToGather: [
      text('Firearm permits and licenses, if relevant', 'Permisos y licencias de armas de fuego, si corresponde', '枪支许可和执照（如适用）'),
      text('Purchase or registration records, if applicable', 'Registros de compra o inscripción, si corresponde', '购买或登记记录（如适用）'),
      text('Witnesses and context for how the item was used', 'Testigos y circunstancias del uso del objeto', '证人和物品使用的相关情况')
    ],
    defenseStrategies: [
      'Prove lawful possession and permits',
      'Challenge search and seizure procedures',
      'Examine constructive possession issues',
      'Question identification of weapon type'
    ],
    collateralConsequences: [
      'Possible restrictions on firearm possession',
      'Enhanced penalties for other offenses',
      'Professional license impacts',
      'Immigration consequences'
    ]
  },
  'default': {
    name: 'Criminal Charge',
    immediateActions: [
      text('Which charge and section appear in the paperwork?',
        '¿Qué cargo y artículo figuran en los documentos?', '文件上列出了什么指控和法条？'),
      text('What would you like a lawyer to clarify about the allegation?',
        '¿Qué le gustaría aclarar con un abogado sobre la acusación?', '关于这项指控，您希望请律师解释哪些问题？')
    ],
    evidenceToGather: [
      text('Documents and communications related to the incident', 'Documentos y comunicaciones relacionados con el incidente', '与事件有关的文件和通信记录'),
      text('Potential witnesses and any relevant photos or video', 'Posibles testigos y fotos o videos pertinentes', '可能的证人及相关照片或视频')
    ],
    defenseStrategies: [
      'Review all evidence with attorney',
      'Identify weaknesses in prosecution case',
      'Consider all available defenses',
      'Evaluate plea options carefully'
    ],
    collateralConsequences: [
      'Potential employment impacts',
      'Background check implications',
      'Professional licensing considerations',
      'Immigration status effects if applicable'
    ]
  }
});

// Case stage progression with detailed guidance
const stageGuidance = {
  'arrest': {
    name: 'Arrest Stage',
    criticalActions: [
      '**Right to Silence**: Answering questions before consulting an attorney is something legal professionals consistently advise against; anything said can be used in the case.',
      '**Legal Representation**: Requesting an attorney before responding to questions is a constitutional right and a standard first step at this stage.',
      '**Compliance and Counsel**: Complying with lawful officer instructions and requesting an attorney are not in conflict; attorneys advise doing both.',
    ],
    immediateDeadlines: [
      'Court appearance according to the notice',
      'Access to legal help',
      'Notify emergency contacts'
    ],
    rights: [
      'You have the right to stay silent and not answer questions',
      'You have the right to a lawyer',
      'Protection against excessive bail; release eligibility and hearing procedures depend on applicable law',
      'You have the right to make a phone call',
      'You have the right to see a doctor if you\'re hurt',
      'You have the right to know what you\'re being charged with'
    ],
    avoidActions: [
      'Signing documents or waivers without attorney review can limit legal options — attorneys advise reviewing any paperwork with counsel before signing.',
      'Waiving rights before consulting an attorney — including the right to silence — can significantly affect how a case proceeds.',
      'If an arrest occurs, physical resistance can raise additional safety concerns.'
    ]
  },
  'arraignment': {
    name: 'First Court Appearance',
    criticalActions: [
      '**Plea at Arraignment**: Most attorneys advise entering a not guilty plea at arraignment — this preserves all options while the case and evidence are reviewed with counsel.',
      'Court-appointed counsel may be available under applicable eligibility rules; court information explains the application process',
      'Release or bail requests are considered through the court process; eligibility, conditions and outcomes depend on the case and applicable law',
      'Get a copy of the papers that say what you\'re charged with'
    ],
    courtPreparation: [
      'Wear clean, neat clothes (dress nicely if you can)',
      'Get there early and find the right courtroom',
      'Bring your ID and any court papers you have',
      'Turn off your cell phone',
      'Stand up when the judge comes in and leaves'
    ],
    rights: [
      'You have the right to hear what you\'re charged with',
      'You have the right to say whether you\'re guilty or not guilty',
      'You have the right to have a lawyer with you',
      'You have the right to ask for bail',
      'You have the right to a translator if you need one'
    ]
  },
  'pretrial': {
    name: 'Before Trial',
    criticalActions: [
      'Work with your lawyer to plan your defense',
      'Follow all the rules of your bail',
      'Collect evidence and find people who can be witnesses',
      'Think carefully about any deals the prosecutor offers'
    ],
    deadlines: [
      'Sharing evidence with the other side',
      'Filing court papers',
      'Deciding on plea deals',
      'Getting ready for trial'
    ],
    activities: [
      'Look at the evidence with your lawyer',
      'Give statements if your lawyer says to',
      'Go to all court dates',
      'Talk to your lawyer about expert witnesses if needed',
      'Review any plea deals carefully'
    ]
  },
  'trial': {
    name: 'Trial',
    criticalActions: [
      'Practice what you\'ll say with your lawyer',
      'Look at all the evidence and witness list',
      'Learn what will happen in the courtroom',
      'Be ready for different outcomes'
    ],
    rights: [
      'You have the right to a jury trial (in most cases)',
      'You have the right to question witnesses against you',
      'You have the right to tell your side of the story',
      'You have the right to stay silent',
      'You have the right to have a lawyer with you the whole time'
    ]
  }
};

export function generateEnhancedGuidance(caseData: CaseData): EnhancedGuidance {
  if (caseData.custodyStatus === 'yes') caseData = { ...caseData, custodyStatus: 'detained' };
  if (normalizeJurisdictionCode(caseData.jurisdiction) === 'az') {
    const custody = arizonaCustody(caseData.custodyStatus);
    if (caseData.custodyStatus === 'recognizance') caseData = {...caseData, custodyStatus:'ownRecognizance'};
    if (custody !== 'unknown' && caseData.custodyStatus !== 'ownRecognizance')
      caseData = {...caseData, custodyStatus: custody === 'not in custody' ? 'no' : custody};
  }
  const { jurisdiction, charges, caseStage, custodyStatus, hasAttorney } = caseData;
  
  // Get jurisdiction-specific rules
  const az = normalizeJurisdictionCode(jurisdiction) === 'az';
  const schedule = arizonaSchedule(caseData);
  const later = laterArizonaStage(caseData);
  
  // Handle multiple charges - get specific charge data
  const chargeIds = (Array.isArray(charges) ? charges : [charges]).map(normalizeChargeId);
  const specificCharges = chargeIds.flatMap(id => {
    const row = getChargeById(id);
    return row && canOfferCharge(row) &&
      normalizeJurisdictionCode(row.jurisdiction) === normalizeJurisdictionCode(jurisdiction)
      ? [publicCharge(row)] : [];
  });
  
  const chargeTypeList = [...selectedTopics(chargeIds, jurisdiction)];
  const topics = chargeTypeList.filter(topic => topic !== 'default');
  // Combine distinct known topics, even when a different charge came first.
  const chargeGuidance = guidanceForLanguage(arizonaText(caseData.language));
  const groups = topics.length ? topics.map(topic => chargeGuidance[topic]) : [chargeGuidance.default];
  const fallbackChargeData = {
    immediateActions: [...new Set(groups.flatMap(group => group.immediateActions))],
    evidenceToGather: [...new Set(groups.flatMap(group => group.evidenceToGather))],
  };

  // Get stage-specific guidance
  const stageData = stageGuidance[caseStage as keyof typeof stageGuidance];
  
  // Build comprehensive guidance with charge-specific information
  const guidance: EnhancedGuidance = {
    overview: buildOverview(caseData, specificCharges),
    criticalAlerts: buildCriticalAlertsForCharges(caseData, specificCharges),
    immediateActions: buildImmediateActionsForCharges(caseData, stageData, specificCharges, fallbackChargeData),
    nextSteps: buildNextSteps(caseData, stageData),
    deadlines: later ? [] : schedule?.deadlines ?? (isUnknownStage(caseStage) ? [] : buildDeadlines(caseData)),
    rights: buildRightsForCharges(specificCharges, caseStage),
    resources: az ? [
      ...(hasAttorney === true ? [] : [arizonaDefenseDirectory(caseData.language)]),
      ...buildResources(jurisdiction, true),
    ] : buildResources(jurisdiction, hasAttorney),
    warnings: buildWarningsForCharges(caseData, specificCharges, fallbackChargeData),
    evidenceToGather: buildEvidenceForCharges(specificCharges, fallbackChargeData),
    courtPreparation: (stageData as any)?.courtPreparation || [],
    avoidActions: buildAvoidActionsForCharges(specificCharges, stageData, caseData),
    timeline: later ? [later] : schedule?.timeline ?? (isUnknownStage(caseStage) ? [] : buildCaseTimeline(caseStage, az ? 'AZ' : jurisdiction, caseData.language)),
    mockQA: buildMockQA(caseData, specificCharges),
    collateralConsequences: buildCollateralConsequences(caseData, chargeTypeList),
    uncertainties: buildUncertainties(caseData, chargeTypeList),
  };
  
  // A released person should not receive the arrest template about booking,
  // cellmates and police at the scene. Keep other charge types' material intact.
  if (schedule?.released && chargeIds.length &&
      chargeIds.every(id => id === 'az-aggravated-assault' || id === 'az-assault-misdemeanor')) {
    const supervised = ['probation', 'parole', 'both'].includes(caseData.supervisionStatus ?? '');
    const text = arizonaText(caseData.language);
    const release = ['ownRecognizance', 'recognizance'].includes(custodyStatus)
      ? text('Release on your own recognizance', 'La libertad bajo palabra', '具结释放')
      : text('Release', 'La puesta en libertad', '获释');
    guidance.overview = release + (supervised
      ? text(' and existing supervision can involve separate conditions. A reporting requirement in one order may have a different deadline from your next court appearance.',
        ' y la supervisión vigente pueden tener condiciones distintas. La fecha para presentarse ante un supervisor puede diferir de la próxima comparecencia judicial.',
        '和现有监管可能各有条件。向监管人员报到的日期可能与下次出庭日期不同。')
      : text(' may come with conditions that apply before the next hearing. The charging papers can clarify which form of assault is alleged and how the case may proceed.',
        ' puede tener condiciones antes de la próxima audiencia. Los documentos de acusación pueden aclarar qué tipo de agresión se alega y cómo puede seguir el caso.',
        '后到下次听证前可能须遵守一些条件。指控文件有助于了解被指控的袭击类型和后续程序。'));
    guidance.mockQA = [{
      question: text('Do you have a copy of the release conditions?', '¿Tiene una copia de las condiciones de libertad?', '您有释放条件的副本吗？'),
      suggestedResponse: text('Could the court explain how to get a copy or clarify a condition?',
        '¿Podría el tribunal explicar cómo obtener una copia o aclarar una condición?', '法院能否说明如何获取副本或解释某项条件？'),
      explanation: text('A hearing can be an opportunity to clarify what applies while the case is pending.',
        'La audiencia puede servir para aclarar qué condiciones se aplican mientras el caso está pendiente.', '听证时可以了解案件审理期间适用的条件。'),
      category: 'procedural',
    }];
    guidance.criticalAlerts = [];
    guidance.immediateActions = [{
      action: supervised ? text('Which reporting dates appear in the supervision terms and which appear in the release papers?',
        '¿Qué fechas de presentación figuran en las condiciones de supervisión y cuáles en los documentos de libertad?', '监管条件和释放文件分别列出了哪些报到日期？')
        : text('Do the release papers list limits on travel, contact or where you can go?',
          '¿Los documentos de libertad limitan los viajes, el contacto con otras personas o los lugares adonde puede ir?', '释放文件是否限制出行、与他人联系或前往某些地点？'),
      urgency: 'high', treatment: 'legal-information',
    }];
    guidance.nextSteps = [];
    guidance.warnings = [];
    guidance.avoidActions = [
      text('If a contact restriction applies, what does it cover, including messages through another person or social media?',
        'Si hay restricciones de contacto, ¿incluyen mensajes por medio de otra persona o por redes sociales?', '如有联系限制，是否包括请人转达信息或通过社交媒体联系？'),
      text('If a location is off limits, how might that affect work, housing or family arrangements?',
        'Si hay lugares prohibidos, ¿cómo afecta eso al trabajo, la vivienda o la familia?', '如果不能去某些地点，工作、住房或家庭安排可能会受到什么影响？'),
      text('What would signing a statement or waiver mean for this case?',
        '¿Qué implicaría firmar una declaración o una renuncia de derechos en este caso?', '签署陈述书或放弃权利的文件对本案意味着什么？'),
    ];
    guidance.evidenceToGather = [text('If medical records, video or witness accounts exist, how can a lawyer address preservation and access?',
      'Si existen expedientes médicos, videos o testimonios, ¿cómo puede un abogado ayudar a conservarlos y obtener acceso?', '如有病历、视频或证人陈述，律师能如何协助保存和查阅？')];
    guidance.courtPreparation = [
      text('The court notice identifies the hearing, location and time. The clerk can explain check-in and interpreter arrangements.',
        'El aviso judicial indica la audiencia, el lugar y la hora. La secretaría puede explicar el registro de llegada y los servicios de interpretación.',
        '法院通知列明听证事项、地点和时间。法院书记员可以说明签到和口译安排。'),
      text('Release papers' + (supervised ? ' and supervision terms' : '') + ' can help a lawyer identify any conflicting requirements before the hearing.',
        'Los documentos de libertad' + (supervised ? ' y las condiciones de supervisión' : '') + ' pueden ayudar al abogado a detectar requisitos contradictorios antes de la audiencia.',
        '释放文件' + (supervised ? '和监管条件' : '') + '有助于律师在听证前发现相互冲突的要求。'),
      hasAttorney === true ? text('Your lawyer can explain what the court may ask at this appearance.',
        'Su abogado puede explicar qué le podría preguntar el tribunal en esta comparecencia.', '您的律师可以说明法院这次可能会问哪些问题。')
        : text('The court or defender office can explain what documents are needed for an appointed lawyer application.',
          'El tribunal o la defensoría pública puede explicar qué documentos se necesitan para solicitar un abogado de oficio.', '法院或公设辩护人办公室可以说明申请指定律师所需的文件。'),
    ];
  }
  return guidance;
}

// Generate template-based mock Q&A for court preparation
function buildMockQA(caseData: CaseData, specificCharges: any[]): MockQAItem[] {
  const { caseStage, hasAttorney } = caseData;
  const mockQA: MockQAItem[] = [];
  
  // Stage-specific template questions
  const stageQuestions: Record<string, MockQAItem[]> = {
    'arraignment': [
      {
        question: "What is your name and date of birth?",
        suggestedResponse: "My name is [your full legal name] and my date of birth is [your date of birth].",
        explanation: "The judge needs to verify your identity for the record. Answer clearly and directly.",
        category: 'identity'
      },
      {
        question: "Do you understand the charges against you?",
        suggestedResponse: "Yes, Your Honor, I understand the charges.",
        explanation: "If you don't fully understand, it's okay to say 'I would like my attorney to explain them to me.'",
        category: 'charges'
      },
      {
        question: "How do you plead to these charges?",
        suggestedResponse: "Not guilty, Your Honor.",
        explanation: "Most defendants plead not guilty at arraignment. This preserves your rights and gives you time to review the evidence with an attorney before making any decisions.",
        category: 'plea'
      },
      {
        question: "Do you have an attorney or do you need one appointed?",
        suggestedResponse: hasAttorney == null ? "State whether you have counsel, if known." : hasAttorney ? "Yes, Your Honor, I have an attorney." : "If you want appointed counsel, one possible question is: \"How do I apply for a court-appointed lawyer?\"",
        explanation: hasAttorney == null ? "If you need a lawyer, you can ask how appointment works." : hasAttorney ? "Confirm you have representation." : "Court-appointed counsel may be available under applicable eligibility rules. Appointment can involve a public defender or another assigned lawyer; it is not determined by this roadmap.",
        category: 'procedural'
      },
      {
        question: "Do you have any questions about your rights?",
        suggestedResponse: "No, Your Honor, I understand my rights.",
        explanation: "If you do have questions, this is a good time to ask. It's important you understand what rights you have during the legal process.",
        category: 'procedural'
      }
    ],
    'pre-trial': [
      {
        question: "Are you aware of the conditions of your release?",
        suggestedResponse: "Yes, Your Honor, I understand and have been following all conditions.",
        explanation: "This confirms you know what's expected of you while out on bail or pretrial release. Violations can result in your release being revoked.",
        category: 'procedural'
      },
      {
        question: "Have you had adequate time to prepare with your attorney?",
        suggestedResponse: "Yes, Your Honor, I have been working with my attorney.",
        explanation: "If you haven't had enough time, you can request more time. The court wants to ensure you're prepared.",
        category: 'procedural'
      },
      {
        question: "Are there any motions you would like to file?",
        suggestedResponse: "I will defer to my attorney on any motions.",
        explanation: "Motions involve procedural and legal considerations that attorneys handle — attempting to file them without counsel can affect how they're received by the court.",
        category: 'procedural'
      },
      {
        question: "Are you interested in discussing a plea agreement?",
        suggestedResponse: "I would like to continue discussions with my attorney before making any decisions.",
        explanation: "Plea offers involve tradeoffs that benefit from full review of the evidence and available defenses — attorneys advise taking time to evaluate them carefully.",
        category: 'plea'
      }
    ],
    'trial': [
      {
        question: "Do you swear to tell the truth, the whole truth, and nothing but the truth?",
        suggestedResponse: "I do.",
        explanation: "This is the oath taken before testifying. Once you take this oath, lying is perjury, which is a serious crime.",
        category: 'procedural'
      },
      {
        question: "In your own words, what happened on the day in question?",
        suggestedResponse: "On that day, [give a clear, factual account as discussed with your attorney].",
        explanation: "Stick to the facts as you remember them. Don't guess or speculate. It's okay to say 'I don't remember' if that's true.",
        category: 'circumstances'
      },
      {
        question: "Have you ever been convicted of a crime before?",
        suggestedResponse: "[Answer honestly based on your record]",
        explanation: "Answer truthfully. Your attorney should have prepared you for this question and how to answer it.",
        category: 'general'
      }
    ],
    'arrest': [
      {
        question: "Do you understand why you are being arrested?",
        suggestedResponse: "I understand. I would like to speak with an attorney.",
        explanation: "You don't need to agree or disagree with the charges. Simply acknowledge and request a lawyer.",
        category: 'procedural'
      },
      {
        question: "Would you like to make a statement?",
        suggestedResponse: "I would like to speak with an attorney before answering any questions.",
        explanation: "The right to remain silent means you are not required to answer questions. Anything said can be introduced in the case.",
        category: 'procedural'
      }
    ]
  };
  
  // Get questions for current stage
  const stageQA = caseStage === 'arrest' && !['detained', 'yes'].includes(caseData.custodyStatus)
    ? stageQuestions.arrest.slice(1) : stageQuestions[caseStage] || [];
  mockQA.push(...stageQA);
  
  // Add charge-specific questions if available
  if (specificCharges.length > 0) {
    const charge = specificCharges[0];
    const chargeName = charge.title || charge.name || 'the charges';
    
    mockQA.push({
      question: `What do you know about the ${chargeName} charge against you?`,
      suggestedResponse: "I understand the nature of the charge. I would like to defer to my attorney for any specific details.",
      explanation: "The specifics of a case are typically kept within the attorney-client relationship — details shared outside it don't carry the same legal protections.",
      category: 'charges'
    });
  }
  
  return mockQA.slice(0, 5); // Limit to 5 questions
}

// Exported so tests can assert that every charge type has a consequence mapping.
export { legacyTopicLabels as CHARGE_KEYWORDS } from './guidance-topics';

function isNewYorkDrugChargeId(chargeId: string): boolean {
  const charge = getChargeById(chargeId);
  return charge?.jurisdiction === 'NY' && chargeTopic(charge) === 'drug';
}

// New charge-specific guidance functions
function buildCriticalAlertsForCharges(caseData: CaseData, specificCharges: any[]): string[] {
  const alerts: string[] = [];
  const jurisdiction = (caseData.jurisdiction ?? '').toUpperCase();
  
  // Add stage-specific alerts
  if (caseData.caseStage === 'arrest') {
    alerts.push('**Right to Silence**: Answering questions before consulting an attorney is something legal professionals consistently advise against; anything said can be used in the case.');
    if (caseData.custodyStatus === 'detained' && normalizeJurisdictionCode(jurisdiction) !== 'az') {
      alerts.push('Arraignment and initial appearance can be different events. The court or a lawyer can confirm the next hearing and any time limits while you are detained.');
    }
  }

  // SC: preliminary hearing is demand-based — must be actively requested
  if (jurisdiction === 'SC' && (caseData.caseStage === 'arrest' || caseData.caseStage === 'arraignment')) {
    alerts.push(
      // https://www.sccourts.org/resources/judicial-community/court-rules/criminal/rule-2/
      '**South Carolina preliminary hearing**: For charges outside a magistrate’s trial jurisdiction, South Carolina Rule of Criminal Procedure 2 gives 10 days after notice to request a preliminary hearing. The hearing is not automatic. The notice includes a request form to sign and return to the magistrate. Indictment or waiver of indictment before the hearing can change whether it takes place.'
    );
  }

  if (
    jurisdiction === 'NY' &&
    specificCharges.some(charge => isNewYorkDrugChargeId(charge.id)) &&
    caseData.schoolZoneStatus === 'yes'
  ) {
    alerts.push(
      '**New York school-zone information**: You indicated that a school-zone or school-ground fact may be involved. This can create a separate issue under New York law; have counsel confirm the exact location, distance, date, and statute before relying on this information.'
    );
  }
  
  if (caseData.hasAttorney === false) {
    alerts.push('Counsel can assist with early proceedings, including release issues. Court information explains eligibility and application procedures for appointed counsel, which may be a public defender or another assigned lawyer.');
  }
  
  // Add charge-specific critical alerts
  specificCharges.forEach(charge => {
    if (charge.urgentActions) {
      alerts.push(...charge.urgentActions.map((action: string) => `URGENT: ${action}`));
    }
  });
  
  return alerts;
}

function buildImmediateActionsForCharges(caseData: CaseData, stageData: any, specificCharges: any[], fallbackChargeData: any): ImmediateAction[] {
  const actions: ImmediateAction[] = [];
  
  // Add basic actions for arrest stage with URGENT priority
  if (caseData.caseStage === 'arrest') {
    actions.push(
      { action: '**Right to Silence**: Answering questions before consulting an attorney is something legal professionals consistently advise against; anything said can be used in the case.', urgency: 'urgent', treatment: 'legal-information' },
      { action: '**Legal Representation**: Requesting an attorney before responding to questions is a constitutional right and a standard first step at this stage.', urgency: 'urgent', treatment: 'legal-information' },
      { action: '**Compliance and Counsel**: Complying with lawful officer instructions and requesting an attorney are not in conflict; attorneys advise doing both.', urgency: 'urgent', treatment: 'legal-information' },
    );
    if (caseData.custodyStatus === 'detained') {
      actions.push({ action: 'Write down your booking number and where you are', urgency: 'high', treatment: 'practical' });
    }
  }
  
  // Add stage-specific critical actions with URGENT priority
  if (stageData?.criticalActions) {
    actions.push(...stageData.criticalActions.map((action: string) => ({ 
      action, 
      urgency: 'urgent' as const,
      treatment: 'legal-information' as const,
    })));
  }
  
  // Add stage-specific immediate actions with HIGH priority
  if (stageData?.immediateActions) {
    actions.push(...stageData.immediateActions.map((action: string) => ({ 
      action, 
      urgency: 'high' as const,
      treatment: 'legal-information' as const,
    })));
  }
  
  // Add charge-specific urgent actions from database
  specificCharges.forEach(charge => {
    if (charge.urgentActions) {
      actions.push(...charge.urgentActions.map((action: string) => ({ 
        action, 
        urgency: 'urgent' as const,
        treatment: 'legal-information' as const,
      })));
    }
  });
  
  // Add fallback charge-specific actions with MEDIUM priority
  if (fallbackChargeData?.immediateActions) {
    actions.push(...fallbackChargeData.immediateActions.map((action: string) => ({ 
      action, 
      urgency: 'medium' as const,
      treatment: 'legal-information' as const,
    })));
  }
  
  // Add attorney action if needed with URGENT priority
  if (caseData.hasAttorney === false && caseData.caseStage === 'arrest') {
    actions.unshift({ 
      action: 'Court-appointed counsel eligibility and application procedures for people who need representation',
      urgency: 'urgent',
      treatment: 'legal-information',
    });
  }
  
  // Remove duplicates based on action text
  const uniqueActions = Array.from(
    actions.reduce((unique, item) => {
      // Keep the first explicit source treatment. A later legacy stage string
      // must not replace a deliberately authored practical action.
      if (!unique.has(item.action)) unique.set(item.action, item);
      return unique;
    }, new Map<string, ImmediateAction>()).values()
  );
  
  return uniqueActions;
}

function buildRightsForCharges(specificCharges: any[], caseStage: string): string[] {
  const rights: string[] = [];
  
  // Add basic constitutional rights
  rights.push(...buildBasicRights(caseStage));
  
  // Add charge-specific rights
  specificCharges.forEach(charge => {
    if (charge.specificRights) {
      rights.push(...charge.specificRights);
    }
  });
  
  return Array.from(new Set(rights)); // Remove duplicates
}

function buildWarningsForCharges(caseData: CaseData, specificCharges: any[], fallbackChargeData: any): string[] {
  const warnings: string[] = [];
  
  // Add general warnings
  warnings.push(
    'Do not discuss your case on social media',
    '**Witness and Victim Contact**: Contact with witnesses or the alleged victim while charges are pending can result in additional charges or bail revocation — attorneys consistently flag this as a significant risk.',
    'Comply with all court orders and bail conditions'
  );
  
  if (caseData.custodyStatus === 'detained') {
    warnings.push('Limited time to prepare defense while in custody');
  }
  
  if (caseData.caseStage === 'arrest' || caseData.caseStage === 'arraignment') {
    warnings.push('Maintain good behavior to preserve bail eligibility');
  }
  
  // Add charge-specific warnings based on charge category
  specificCharges.forEach(charge => {
    if (charge.category === 'felony' && !(charge.categories?.length > 1)) {
      warnings.push(`${charge.name}: Potential consequences include restitution requirements`);
    }
    if (charge.jurisdiction === 'Federal') {
      warnings.push(`Federal charge: Federal sentencing guidelines apply`);
    }
  });
  
  return warnings;
}

function buildEvidenceForCharges(specificCharges: any[], fallbackChargeData: any): string[] {
  const evidence: string[] = [];
  
  // Add charge-specific evidence from database
  specificCharges.forEach(charge => {
    if (charge.evidenceToGather) {
      evidence.push(...charge.evidenceToGather);
    }
  });
  
  // Add fallback evidence if no specific charges
  if (evidence.length === 0 && fallbackChargeData?.evidenceToGather) {
    evidence.push(...fallbackChargeData.evidenceToGather);
  }
  
  return Array.from(new Set(evidence)); // Remove duplicates
}

function buildAvoidActionsForCharges(specificCharges: any[], stageData: any, caseData: CaseData): string[] {
  const avoidActions: string[] = [];
  
  // Add stage-specific avoid actions
  if ((stageData as any)?.avoidActions) {
    avoidActions.push(...(stageData as any).avoidActions);
  }
  
  // Add general avoid actions for arrest/detention
  avoidActions.push(
    ...(caseData.custodyStatus === 'detained' ? ['Do not discuss case with cellmates'] : []),
    'Documents and waivers signed without attorney review can limit legal options — attorneys advise reviewing any paperwork with counsel first.',
    'Waiving rights before consulting an attorney can significantly affect how a case proceeds.'
  );
  
  // Add charge-specific avoid actions
  specificCharges.forEach(charge => {
    if (charge.name.toLowerCase().includes('domestic')) {
      avoidActions.push('Do not violate any restraining orders');
    }
  });
  
  return Array.from(new Set(avoidActions)); // Remove duplicates
}

function buildNextSteps(caseData: CaseData, stageData: any): string[] {
  const steps: string[] = [];
  
  switch (caseData.caseStage) {
    case 'arrest':
      steps.push(
        'Legal representation options and applicable appointed-counsel procedures',
        'Notify family/employer of situation',
        'Release conditions, any financial requirements, and documents considered in the court process',
        'Prepare for arraignment hearing'
      );
      break;
    case 'arraignment':
      steps.push(
        'Meet with attorney to discuss case',
        'Review charging documents carefully',
        'Begin gathering evidence and witnesses',
        'Understand bail conditions and comply'
      );
      break;
    case 'pretrial':
      steps.push(
        'Work with attorney on defense strategy',
        'Participate in discovery process',
        'Consider plea negotiations',
        'Prepare for trial if necessary'
      );
      break;
  }
  
  return steps;
}

// Jurisdictions with a procedure record.
// Derived from JURISDICTION_PROCEDURE_RULES so this list never drifts out of sync
// when a new state is added to shared/jurisdiction-procedure-rules.ts.
// Keys in the shared file are lowercase 'federal' and uppercase state codes;
// we normalise everything to uppercase so look-ups are case-insensitive.
export const KNOWN_JURISDICTIONS: string[] = Object.keys(JURISDICTION_PROCEDURE_RULES).map(
  k => k.toUpperCase()
);

/**
 * Stamps isEstimate: true on every deadline for jurisdictions that are not in the
 * specifically-mapped set.  Call this after any AI-generated guidance so that
 * unmapped states (e.g. MT, WY, ND) always surface the estimate notice in the
 * dashboard and PDF export, regardless of whether rule-based or Claude generated
 * the deadlines.
 *
 * Also stamps isEstimate: true on Preliminary/Initial Hearing and/or Discovery
 * Deadline items specifically for jurisdictions in
 * PRELIMINARY_HEARING_ESTIMATE_JURISDICTIONS / DISCOVERY_DEADLINE_ESTIMATE_JURISDICTIONS,
 * even when the jurisdiction is otherwise "known" — those fields' source values
 * are unverified generic placeholder text (see shared/jurisdiction-procedure-rules.ts).
 * The two lists are checked independently because some jurisdictions have one
 * field verified and cited while the other is still the generic placeholder.
 */
export function stampEstimateDeadlines(
  jurisdiction: string,
  deadlines: GuidanceDeadline[]
): GuidanceDeadline[] {
  const normalized = (jurisdiction ?? '').toUpperCase();
  const isEstimate = !KNOWN_JURISDICTIONS.includes(normalized);
  if (isEstimate) {
    return deadlines.map(d => ({ ...d, isEstimate: true }));
  }
  const preliminaryHearingEvents = new Set(['Preliminary Hearing', 'Initial Hearing']);
  const isPreliminaryHearingEstimate = PRELIMINARY_HEARING_ESTIMATE_JURISDICTIONS.includes(normalized);
  const isDiscoveryDeadlineEstimate = DISCOVERY_DEADLINE_ESTIMATE_JURISDICTIONS.includes(normalized);
  if (!isPreliminaryHearingEstimate && !isDiscoveryDeadlineEstimate) {
    return deadlines;
  }
  return deadlines.map(d => {
    if (isPreliminaryHearingEstimate && preliminaryHearingEvents.has(d.event)) {
      return { ...d, isEstimate: true };
    }
    if (isDiscoveryDeadlineEstimate && d.event === 'Discovery Deadline') {
      return { ...d, isEstimate: true };
    }
    return d;
  });
}

function buildDeadlines(caseData: CaseData): GuidanceDeadline[] {
  const deadlines: GuidanceDeadline[] = [];

  // Determine if this jurisdiction is one of the specifically mapped ones or a federal fallback
  const jurisdiction = caseData.jurisdiction?.toUpperCase() || '';
  const isEstimate = !KNOWN_JURISDICTIONS.includes(jurisdiction);

  // preliminaryHearing/discoveryDeadline are unverified generic placeholder text
  // for some jurisdictions (see PRELIMINARY_HEARING_ESTIMATE_JURISDICTIONS /
  // DISCOVERY_DEADLINE_ESTIMATE_JURISDICTIONS in shared/jurisdiction-procedure-rules.ts)
  // even though the jurisdiction is otherwise "known" — flag each field as an
  // estimate independently, since one field can be verified while the other isn't.
  const isPreliminaryHearingEstimate =
    isEstimate || PRELIMINARY_HEARING_ESTIMATE_JURISDICTIONS.includes(jurisdiction);
  const isDiscoveryDeadlineEstimate =
    isEstimate || DISCOVERY_DEADLINE_ESTIMATE_JURISDICTIONS.includes(jurisdiction);

  if (caseData.caseStage === 'arrest') {
    deadlines.push({
      event: 'Arraignment Hearing',
      timeframe: 'See the court notice for the hearing date and time',
      description: 'The notice identifies the hearing. An initial appearance may be separate from arraignment.',
      priority: 'critical',
      ...(isEstimate && { isEstimate: true }),
    });
  }

  if (caseData.caseStage === 'arraignment' && normalizeJurisdictionCode(jurisdiction) !== 'az') {
    const isIndiana = jurisdiction === 'IN';
    deadlines.push({
      event: isIndiana ? 'Initial Hearing' : 'Preliminary Hearing',
      timeframe: 'The court or counsel can confirm whether a hearing is available and when a request is due',
      description: isIndiana
        ? 'Court reviews probable cause and advises rights (Indiana uses "initial hearing" rather than a separate preliminary hearing — IC § 35-33-7-1)'
        : 'Court determines probable cause for charges',
      priority: 'important',
      ...(isPreliminaryHearingEstimate && { isEstimate: true }),
    });
  }

  if (normalizeJurisdictionCode(jurisdiction) === 'az') {
    if (!['arraignment','pretrial','pre-trial'].includes(caseData.caseStage)) return [];
    const text = arizonaText(caseData.language);
    return [{
      event: text('Disclosure', 'Divulgación de pruebas', '证据披露'),
      timeframe: text('See court order and Rule 15.1', 'Según la orden judicial y la regla 15.1', '参见法院命令和规则15.1'),
      description: text('Timing depends on the court and the materials involved.',
        'Los plazos dependen del tribunal y de los materiales.', '时间取决于法院和涉及的材料。'),
      priority: 'normal',
    }];
  }
  deadlines.push({
    event: 'Discovery Deadline',
    timeframe: 'Check the court order and applicable disclosure rules with counsel',
    description: 'Exchange of evidence between prosecution and defense',
    priority: 'normal',
    ...(isDiscoveryDeadlineEstimate && { isEstimate: true }),
  });
  
  return deadlines;
}

function buildBasicRights(caseStage: string): string[] {
  const basicRights = [
    'Right to remain silent',
    'Right to attorney representation',
    'Protection against excessive bail; release is not guaranteed',
    'Right to fair and speedy trial',
    'Right to confront witnesses',
    'Right to present defense evidence'
  ];
  
  return basicRights;
}

function buildResources(jurisdiction: string, hasAttorney: boolean | null | undefined): GuidanceResource[] {
  const resources: GuidanceResource[] = [];
  
  if (hasAttorney === false) {
    resources.push({
      type: 'Public Defender Office',
      description: 'Court-appointed representation depends on applicable eligibility rules, including financial eligibility. Income figures shown are approximate; this roadmap does not decide eligibility or when appointment occurs.',
      contact: 'Local public defender office or court information about appointed counsel',
      hours: 'Monday-Friday 8:00 AM - 5:00 PM'
    });
  }
  
  resources.push(
    {
      type: 'Legal Aid Society',
      description: 'Additional legal assistance and resources',
      contact: 'Local legal aid organizations',
      hours: 'Varies by location'
    },
    {
      type: 'Court Self-Help Center',
      description: 'Information about court procedures and forms',
      contact: 'Located at courthouse',
      hours: 'Court business hours'
    }
  );
  
  return resources;
}

function buildOverview(caseData: CaseData, specificCharges: any[]): string {
  const { caseStage, custodyStatus, hasAttorney } = caseData;
  
  const text = arizonaText(caseData.language);
  const status = custodyStatus === 'detained' || custodyStatus === 'yes'
    ? text('You are currently in custody.', 'Actualmente está bajo custodia.', '您目前被拘留。')
    : ['released', 'ownRecognizance', 'recognizance', 'bail', 'on_bail', 'out_on_bail', 'released_on_bail', 'or_release'].includes(custodyStatus)
    ? text('You have been released. Your release papers may list conditions or a return date.',
      'Está en libertad. Sus documentos de puesta en libertad pueden indicar condiciones o una fecha de regreso.', '您已获释。释放文件可能列有附加条件或下次出庭日期。')
    : ['notArrested', 'notInCustody', 'no'].includes(custodyStatus)
    ? text('You are not currently in custody. Any citation or court notice may list a date to appear.',
      'Actualmente no está bajo custodia. Una citación o un aviso judicial puede indicar cuándo comparecer.', '您目前未被拘留。传票或法院通知上可能列有出庭日期。')
    : '';
  const stage = ({
    arrest: text('At the arrest or investigation stage, a citation or court notice can help distinguish a first appearance from an arraignment.',
      'Durante la investigación o el arresto, una citación o un aviso judicial puede ayudar a distinguir la primera comparecencia de la lectura de cargos.', '在调查或逮捕阶段，传票或法院通知有助于区分首次出庭和提审。'),
    arraignment: text('At arraignment the court addresses the charges and a plea.', 'En la lectura de cargos se tratan los cargos y la declaración.', '提审时，法院会处理指控和答辩。'),
    pretrial: text('The pretrial stage can include disclosure of evidence and motions.', 'Antes del juicio puede haber intercambio de pruebas y mociones.', '审前程序可能包括证据披露和动议。'),
    trial: text('At trial, the court hears evidence about the charges.', 'En el juicio se presentan pruebas sobre los cargos.', '审判时，法庭会听取有关指控的证据。'),
    sentencing: text('The sentencing hearing concerns possible penalties.', 'La audiencia de sentencia trata sobre las posibles sanciones.', '量刑听证会涉及可能的刑罚。'),
    appeal: text('An appeal involves review of a court decision.', 'Una apelación implica revisar una decisión judicial.', '上诉涉及复审法院的裁决。'),
  } as Record<string, string>)[caseStage === 'pre-trial' ? 'pretrial' : caseStage];
  const counsel = hasAttorney === true
    ? text('Your lawyer can explain the exact charge, any release conditions and dates in your paperwork.',
      'Su abogado puede explicarle el cargo exacto, las condiciones de libertad y las fechas de sus documentos.', '您的律师可以解释具体指控、释放条件和文件上的日期。')
    : hasAttorney == null
    ? text('If you have a lawyer, they can review the charge and dates with you. Otherwise, the court can explain how to apply for counsel.',
      'Si tiene abogado, puede revisar el cargo y las fechas con usted. Si no, el tribunal puede explicar cómo solicitar uno.', '如果您有律师，可以一起核对指控和日期。如果没有，法院可以说明如何申请律师。')
    : text('Court-appointed counsel may be available. The court or public defender’s office can explain eligibility and how to apply.',
      'Podría tener derecho a un abogado de oficio. El tribunal o la defensoría pública puede explicar los requisitos y cómo solicitarlo.', '您可能有资格获得法院指定的律师。法院或公设辩护人办公室可以说明申请条件和流程。');
  const context = specificCharges.some(charge => charge.categories?.length > 1)
    ? text('More than one grade is possible. The exact subsection and any additional allegations in the charging papers matter.',
      'Hay más de una clasificación posible. Importan el apartado exacto y las alegaciones adicionales del documento de acusación.', '指控可能有不同等级，具体取决于起诉文件所列的条款和其他指控事实。') : '';
  return [status, stage, context, counsel].filter(Boolean).join(caseData.language === 'zh' ? '' : ' ');

}

function buildCaseTimeline(caseStage: string, jurisdiction?: string, language?: string): Array<{stage: string; description: string; timeframe: string; completed: boolean; isEstimate?: boolean}> {
  const isIndiana = (jurisdiction || '').toUpperCase() === 'IN';
  // Retain coverage notices without importing another jurisdiction’s clock.
  const isUnknownJurisdiction = !KNOWN_JURISDICTIONS.includes((jurisdiction || '').toUpperCase());
  const timeline = [
    {
      stage: 'Arrest',
      description: 'An arrest or citation may lead to a court appearance.',
      timeframe: 'Depends on the circumstances',
      completed: false
    },
    {
      stage: 'Arraignment',
      description: 'The court addresses the charge and may ask for a plea.',
      timeframe: 'See the court notice for the hearing date and time',
      completed: false,
      ...(isUnknownJurisdiction && { isEstimate: true }),
    },
    {
      stage: isIndiana ? 'Initial Hearing' : 'Preliminary Hearing',
      description: isIndiana
        ? 'Court reviews probable cause and advises rights (Indiana uses "initial hearing" — IC § 35-33-7-1)'
        : 'Court determines probable cause',
      timeframe: 'If available, timing may depend on a request or filing',
      completed: false,
      ...(isUnknownJurisdiction && { isEstimate: true }),
    },
    {
      stage: 'Discovery',
      description: 'Evidence exchange and investigation',
      timeframe: 'Ongoing process',
      completed: false
    },
    {
      stage: 'Trial',
      description: 'Presentation of evidence and verdict',
      timeframe: 'The trial date and applicable time limits can differ',
      completed: false,
      ...(isUnknownJurisdiction && { isEstimate: true }),
    }
  ];
  
  // The Arizona arrest schedule is built separately. For later stages avoid
  // treating booking, a plea, or a preliminary hearing as completed facts.
  if (jurisdiction === 'AZ') {
    if (!['arraignment','pretrial','pre-trial'].includes(caseStage)) return [];
    const text = arizonaText(language);
    return [
      ...(caseStage === 'arraignment' ? [{
        stage: text('Arraignment', 'Lectura de cargos', '提审'),
        description: text('The court addresses the charges and plea.', 'El tribunal trata los cargos y la declaración.', '法院处理指控和答辩。'),
        timeframe: text('See court notice', 'Según el aviso judicial', '以法院通知为准'), completed: false,
      }] : []),
      { stage: text('Disclosure', 'Divulgación de pruebas', '证据披露'),
        description: text('Exchange of evidence and information', 'Intercambio de pruebas e información', '交换证据和信息'),
        timeframe: text('See court order', 'Según la orden judicial', '以法院命令为准'), completed: false },
      { stage: text('Possible trial', 'Posible juicio', '可能的审判'),
        description: text('The case may be resolved before trial.', 'El caso puede resolverse antes del juicio.', '案件可能在审判前解决。'),
        timeframe: text('Depends on the court schedule', 'Depende del calendario judicial', '取决于法院安排'), completed: false },
    ];
  }
  return timeline;
}

// Exported so tests can assert that every key in CHARGE_KEYWORDS has a corresponding entry here.
// When adding a new charge type to CHARGE_KEYWORDS you MUST add an entry here too (or the
// charge-coverage Vitest test will fail).
export const CHARGE_CONSEQUENCE_MAP: Record<string, CollateralConsequenceItem[]> = {
  dui: [
    {
      category: 'drivers_license',
      consequence: 'A qualifying test result or test refusal may trigger administrative license action independently of the criminal case. A conviction can have separate licensing consequences, and ignition-interlock requirements depend on the applicable law.',
      timing: 'Administrative notice and criminal disposition follow separate procedures',
      actionNote: 'DMV hearing deadlines and their starting events vary by state and notice type. The applicable notice and state DMV information identify the process; a lawyer can explain how it relates to the criminal case. Other consequences depend on the jurisdiction and circumstances.',
    },
  ],
  assault: [
    {
      category: 'firearms',
      consequence: 'Certain assault convictions — particularly felonies or offenses involving domestic partners — result in a federal prohibition on firearm possession under 18 U.S.C. § 922(g).',
      timing: 'Upon felony conviction or qualifying misdemeanor conviction',
      actionNote: 'Ask your attorney whether the specific charge carries a firearms disability. Even misdemeanor assault can trigger this prohibition in some circumstances.',
    },
  ],
  drug: [
    {
      category: 'benefits',
      // Federal Student Aid Handbook, Vol. 1, Ch. 1, Drug abuse hold.
      // https://fsapartners.ed.gov/knowledge-center/fsa-handbook/2026-2027/vol1/ch1-school-determined-requirements
      consequence: 'A drug conviction alone does not automatically end eligibility for federal student aid. A separate court order denying federal benefits can affect aid.',
      timing: 'If a court orders a benefits restriction',
      actionNote: 'Is there a court order that covers student aid? A lawyer or financial aid office can help clarify its scope.',
    },
  ],
  theft: [
    {
      category: 'background_check',
      consequence: 'Theft convictions — especially felonies — appear on background checks and commonly disqualify individuals from jobs in finance, retail, healthcare, and government. The conviction must typically be disclosed on job applications.',
      timing: 'Upon conviction',
      actionNote: 'Discuss with your attorney whether expungement or record sealing is available in your jurisdiction after the case resolves. This is one of the more common consequences — theft charges can carry additional impacts depending on your specific circumstances and state. Use the [full collateral consequences screener](/collateral-consequences) for a more complete picture.',
    },
  ],
  domestic: [
    {
      category: 'firearms',
      consequence: 'A qualifying misdemeanor conviction for domestic violence can restrict firearm possession under 18 U.S.C. § 922(g)(9). The offense and relationship matter.',
      timing: 'Upon conviction',
      actionNote: 'Does the particular offense and relationship meet the federal definition?',
    },
  ],
  fraud: [
    {
      category: 'employment',
      consequence: 'Fraud convictions — particularly felonies — can permanently bar individuals from working in finance, banking, or government-regulated industries, and often require disclosure on professional license applications.',
      timing: 'Upon conviction',
      actionNote: 'If you hold or are pursuing a professional license, tell your attorney immediately — fraud charges can trigger separate licensing board proceedings.',
    },
  ],
  burglary: [
    {
      category: 'housing',
      consequence: 'Burglary convictions — especially felonies — can result in denial of public housing, loss of housing vouchers, and barriers to renting private housing due to background check policies.',
      timing: 'Upon conviction',
      actionNote: 'If you rely on public housing or housing assistance, notify your attorney so the housing impact is considered in any plea or defense strategy.',
    },
  ],
  traffic: [
    {
      category: 'drivers_license',
      consequence: 'Serious traffic violations — including reckless driving, hit-and-run, or habitual offenses — can result in license suspension, revocation, or points accumulation leading to disqualification.',
      timing: 'Upon conviction or administrative action',
      actionNote: 'Administrative hearing options and deadlines depend on the applicable notice and state rules. Commercial driver\'s license (CDL) holders can face additional consequences.',
    },
  ],
  weapons: [
    {
      category: 'firearms',
      consequence: 'Restrictions on firearms or ammunition can depend on the exact charge, the outcome and any court orders.',
      timing: 'Depends on the order or case outcome',
      actionNote: 'Which restrictions, if any, apply now and which could change with the outcome?',
    },
  ],
};

// Build personalized collateral consequences from background fields + charge type(s).
// Accepts a single charge type string for backwards compatibility, or an array when
// multiple charges are present so consequences for each type are merged.
function buildCollateralConsequences(caseData: CaseData, chargeType: string | string[]): CollateralConsequenceItem[] {
  const items: CollateralConsequenceItem[] = [];
  const text = arizonaText(caseData.language);

  // Supervision / probation / parole
  if (['probation', 'parole', 'both'].includes(caseData.supervisionStatus ?? '')) {
    const isParole = caseData.supervisionStatus === 'parole';
    items.push({
      category: 'supervision_revocation',
      consequence: isParole
        ? 'A new arrest or conviction can trigger a parole revocation hearing and return you to prison to serve the remainder of your sentence.'
        : 'A new charge may be reported to your probation officer and can trigger a revocation hearing, leading to incarceration.',
      timing: 'Upon arrest or conviction',
      actionNote: `Tell your attorney about your ${isParole ? 'parole' : 'probation'} status immediately — they must factor this into every decision, including bail and plea discussions.`,
    });
  }

  // Immigration status
  if (caseData.citizenshipStatus === 'non_citizen') {
    items.push({
      category: 'immigration',
      consequence: 'Non-citizens — including green card holders — can face deportation, inadmissibility, or bars to naturalization as a result of certain criminal convictions (Padilla v. Kentucky, 2010).',
      timing: 'Upon conviction or guilty plea',
      actionNote: 'Request that your attorney assess the immigration consequences of every charge and every plea option before you make any decisions.',
    });
  }

  // Minor children / custody
  if (caseData.hasMinorChildren === true) {
    items.push({
      category: 'custody',
      consequence: text('The effects on an existing custody arrangement depend on the circumstances and any court orders.',
        'Los efectos en los acuerdos de cuidado de sus hijos dependen de las circunstancias y las órdenes judiciales.', '对现有子女照护安排的影响取决于具体情况和法院命令。'),
      timing: text('If a parenting issue arises', 'Si surgen dudas sobre la custodia', '如出现子女监护问题'),
      actionNote: text('Are there custody or visitation orders that a lawyer should know about?',
        '¿Hay órdenes de custodia o visitas que su abogado deba conocer?', '是否有需要律师了解的监护或探视令？'),
    });
  }

  // Professional license
  if (caseData.hasProfessionalLicense === true) {
    items.push({
      category: 'employment',
      consequence: 'Most state licensing boards (medical, legal, nursing, teaching, contracting, financial, etc.) require self-reporting of arrests and convictions. Failure to report can result in separate disciplinary action beyond the criminal case.',
      timing: 'Upon arrest, charge, or conviction (varies by board)',
      actionNote: 'Review your license board\'s reporting rules with your attorney. Proactive disclosure is almost always better than discovery by the board.',
    });
  }

  // Public housing / housing assistance
  if (caseData.hasHousingAssistance === true) {
    items.push({
      category: 'housing',
      consequence: text('Housing consequences can depend on the program, lease terms and the facts of the case.',
        'Los posibles efectos en la vivienda dependen del programa, del contrato y de los hechos del caso.', '对住房的影响取决于住房计划、租约条款和案件事实。'),
      timing: text('Depends on the program and any notice', 'Depende del programa y de los avisos recibidos', '取决于住房计划和收到的通知'),
      actionNote: text('Does a housing notice include a response deadline?',
        '¿Indica el aviso de vivienda un plazo para responder?', '住房通知是否列有回复期限？'),
    });
  }

  // Charge-based consequences — look up each charge type independently so that
  // multi-charge inputs (e.g. drug + weapons) produce consequences for every type.
  const chargeTypes = Array.isArray(chargeType) ? chargeType : [chargeType];
  for (const type of chargeTypes) {
    const chargeSpecific = CHARGE_CONSEQUENCE_MAP[type] || [];
    for (const item of chargeSpecific) {
      if (!items.some(i => i.category === item.category)) {
        if (type === 'drug' && item.category === 'benefits') {
          items.push({ ...item,
            consequence: text(item.consequence, 'Una condena por drogas por sí sola no elimina automáticamente el derecho a la ayuda federal estudiantil. Una orden judicial que deniegue beneficios federales puede afectar la ayuda.', '仅因毒品犯罪被定罪不会自动失去联邦学生资助资格。法院另行作出的取消联邦福利的命令可能会影响资助。'),
            timing: text(item.timing, 'Si el tribunal restringe los beneficios', '如果法院限制福利'),
            actionNote: text(item.actionNote, '¿Hay una orden que incluya la ayuda estudiantil? Un abogado o la oficina de ayuda financiera puede aclarar su alcance.', '是否有涉及学生资助的法院命令？律师或助学金办公室可以解释其适用范围。'),
          });
        } else if (type === 'weapons' && item.category === 'firearms') {
          items.push({ ...item,
            consequence: text(item.consequence, 'Las restricciones sobre armas de fuego o municiones pueden depender del cargo, del resultado del caso y de las órdenes judiciales.', '对枪支或弹药的限制可能取决于具体指控、案件结果和法院命令。'),
            timing: text(item.timing, 'Depende de la orden o del resultado del caso', '取决于法院命令或案件结果'),
            actionNote: text(item.actionNote, '¿Qué restricciones se aplican ahora y cuáles podrían cambiar según el resultado?', '目前有哪些限制？哪些可能随案件结果而改变？'),
          });
        } else items.push(item);
      }
    }
  }

  return items;
}

// Build uncertainty notices when key background information is missing or jurisdiction is generic
function buildUncertainties(caseData: CaseData, fallbackChargeType?: string | string[]): UncertaintyItem[] {
  const items: UncertaintyItem[] = [citationReminder(caseData.language)];
  const jurisdiction = caseData.jurisdiction?.toUpperCase() || '';

  // No local procedure record is available.
  if (!KNOWN_JURISDICTIONS.includes(jurisdiction)) {
    items.push({
      area: 'Jurisdiction-Specific Deadlines',
      note: `Specific court deadlines and procedures for ${jurisdiction || 'your state'} were not available in our rules database. Verify all deadlines with a local attorney or your court clerk.`,
    });
  }

  if (isUnknownStage(caseData.caseStage)) {
    items.push({ area: 'Case Stage', note: 'The stage was not specified. Check your court notice for the hearing type and date.' });
  }

  // Supervision status not provided — couldn't assess revocation risk
  if (!caseData.supervisionStatus || caseData.supervisionStatus === 'unsure') {
    items.push({
      area: 'Probation / Parole Status',
      note: 'You did not indicate whether you are currently on probation or parole. If you are, a new charge may trigger a revocation proceeding — a serious additional risk that your attorney must know about immediately.',
    });
  }

  // Immigration status not provided
  if (!caseData.citizenshipStatus) {
    items.push({
      area: 'Immigration Consequences',
      note: 'If you are not a U.S. citizen, criminal charges can have deportation or inadmissibility consequences. Because you did not indicate your citizenship status, these consequences could not be assessed. Let your attorney know your status right away.',
    });
  }

  // Minor children — null means unanswered, not "no"
  if (caseData.hasMinorChildren === null || caseData.hasMinorChildren === undefined) {
    items.push({
      area: 'Minor Children / Custody Risk',
      note: 'You did not indicate whether you have minor children in your care. If you do, a new arrest or conviction can be used to modify custody or visitation arrangements. Let your attorney know so they can factor this into your case strategy.',
    });
  }

  // Professional license — null means unanswered, not "no"
  if (caseData.hasProfessionalLicense === null || caseData.hasProfessionalLicense === undefined) {
    items.push({
      area: 'Professional License',
      note: 'You did not indicate whether you hold a professional license (nursing, teaching, CDL, contracting, etc.). Most licensing boards require self-reporting of arrests and convictions — failure to report can result in separate disciplinary action. Tell your attorney if this applies to you.',
    });
  }

  // Housing assistance — null means unanswered, not "no"
  if (caseData.hasHousingAssistance === null || caseData.hasHousingAssistance === undefined) {
    items.push({
      area: 'Public / Subsidized Housing',
      note: arizonaText(caseData.language)('If you receive housing assistance, a lawyer or housing advocate can explain how program rules or a notice may affect you.',
        'Si recibe ayuda de vivienda, un abogado o asesor de vivienda puede explicarle las reglas del programa o un aviso.', '如果您领取住房补助，律师或住房顾问可以解释住房计划的规定或通知对您的影响。'),
    });
  }

  // Custody status — in custody increases urgency of many deadlines
  if (caseData.custodyStatus === 'unknown' || caseData.custodyStatus === 'unsure' || !caseData.custodyStatus) {
    items.push({
      area: 'Custody Status',
      note: 'Your custody status was not specified. Deadlines and procedural timelines are generally shorter when a defendant is in custody. If you are currently detained, confirm all deadlines with your attorney or the court.',
    });
  }

  const chargeIds = (Array.isArray(caseData.charges) ? caseData.charges : [caseData.charges])
    .map(normalizeChargeId);
  if (
    jurisdiction === 'NY' &&
    chargeIds.some(id => isNewYorkDrugChargeId(String(id))) &&
    (!caseData.schoolZoneStatus || caseData.schoolZoneStatus === 'unsure')
  ) {
    items.push({
      area: 'School-Zone or Proximity Facts',
      note: 'We do not know whether the facts involve a school, school grounds, or another location-based allegation. Do not assume this applies; ask your attorney to confirm the exact location, distance, date, and statute if the charging papers mention it.',
    });
  }

  // Default charge bucket — no keyword match, so guidance is generic.
  // For multi-charge inputs, fire only if ALL charges fell into the default bucket
  // (i.e. no specific guidance is available for any of them).
  const chargeTypeArr = fallbackChargeType === undefined
    ? []
    : Array.isArray(fallbackChargeType)
      ? fallbackChargeType
      : [fallbackChargeType];
  const allDefault = chargeTypeArr.length === 0 || chargeTypeArr.every(t => t === 'default');
  if (allDefault) {
    items.push({
      area: 'Charge-Specific Guidance Not Available',
      note: "We don't have detailed guidance for this specific charge type. The information shown is general and applies to most criminal cases. An attorney familiar with this charge type in your state will have more specific guidance on defenses, collateral consequences, and deadlines that apply to your situation.",
    });
  }

  return items;
}
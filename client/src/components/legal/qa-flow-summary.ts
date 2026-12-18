import type { TFunction } from 'i18next';
import type { QAFormData } from './qa-flow';
import { getChargeById } from '@shared/criminal-charges';

// Presentation only. Questions, allowed values, validation and payloads remain in QAFlow.
export function summarizeIntakeStep(step: number, data: QAFormData, t: TFunction): string[] {
  const prefix = 'legalGuidance.qaFlow';
  const skipped = () => [t('design.chatOptionalSkipped')];
  if (step === 0) return [t(`${prefix}.consent.${data.guidanceMode === 'rules' ? 'cardBTitle' : 'cardATitle'}`)];
  if (step === 1) {
    const territories: Record<string, string> = { PR: 'Puerto Rico', GU: 'Guam', VI: 'U.S. Virgin Islands', AS: 'American Samoa', MP: 'Northern Mariana Islands' };
    return [territories[data.jurisdiction] || t(`${prefix}.jurisdiction.states.${data.jurisdiction}`)];
  }
  if (step === 2) return data.chargesUnknown
    ? [t('design.chatChargesUnknown')]
    : data.charges.map(id => getChargeById(id)?.name || t('design.chatSelectedCharge'));
  if (step === 3) {
    const custody: Record<string, string> = { detained: 'yes', released: 'bail', ownRecognizance: 'recognizance', notArrested: 'no', unsure: 'unsure' };
    return [
      `${t(`${prefix}.status.caseStageLabel`)}: ${t(`${prefix}.status.stages.${data.caseStage}`)}`,
      `${t(`${prefix}.status.custodyLabel`)}: ${t(`${prefix}.status.custodyOptions.${custody[data.custodyStatus]}`)}`,
      ...(typeof data.hasAttorney !== 'boolean' ? [] : [`${t('chat.casePanel.attorney', 'Attorney')}: ${t(data.hasAttorney ? 'chat.casePanel.hasAttorney' : 'chat.casePanel.noAttorney')}`]),
    ];
  }
  if (step === 4) {
    const answers: string[] = [];
    const copy = (key: string) => t(`${prefix}.background.${key}`);
    const add = (label: string, answer: string) => answers.push(`${copy(label)}: ${copy(answer)}`);
    if (data.supervisionStatus) add('supervisionLabel', `supervisionOptions.${data.supervisionStatus}`);
    if (data.schoolZoneStatus) add('schoolZoneQuestion', `schoolZoneOptions.${data.schoolZoneStatus}`);
    const addOptional = (label: string, answer: boolean | null | undefined, neutral = 'preferNot') => {
      if (typeof answer === 'boolean') add(label, answer ? 'priorYes' : 'priorNo');
      else if (answer === null) add(label, neutral);
    };
    addOptional('priorLabel', data.priorConvictions, 'priorUnsure');
    if (data.citizenshipStatus) {
      add('citizenshipLabel', data.citizenshipStatus === 'prefer_not' ? 'preferNot' : `citizenshipOptions.${data.citizenshipStatus}`);
    }
    addOptional('childrenLabel', data.hasMinorChildren);
    addOptional('licenseLabel', data.hasProfessionalLicense);
    addOptional('housingLabel', data.hasHousingAssistance);
    return answers.length ? answers : skipped();
  }
  if (step === 5) return data.selectedConcerns.length
    ? data.selectedConcerns.map(id => t(`${prefix}.additionalDetails.concernsCategories.${id}.label`))
    : skipped();
  return [];
}

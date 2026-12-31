import type { QAFormData } from "@/components/legal/qa-flow";
import type { SupportTopic } from "@/locales/guidance-support";

type Answers = Partial<Pick<QAFormData,
  "supervisionStatus" | "priorConvictions" | "citizenshipStatus" | "hasMinorChildren" |
  "hasProfessionalLicense" | "hasHousingAssistance" | "selectedConcerns" | "civilUrgency" |
  "custodyStatus"
>>;

// This is a reading aid, not a prediction of a legal outcome. Keep only the
// topics needed for this render. Never infer background facts from prose.
export function supportTopics(answers: Answers): SupportTopic[] {
  const concerns = new Set(Array.isArray(answers.selectedConcerns) ? answers.selectedConcerns : []);
  const now: SupportTopic[] = [];
  const active: SupportTopic[] = [];
  const other: SupportTopic[] = [];
  const urgency = answers.civilUrgency;

  // Back navigation can leave an old follow-up answer behind. Only consult
  // it while the corresponding concern is still selected.
  const care = concerns.has("childcare") || concerns.has("familyCare");
  if (care && urgency?.dependents === "emergency") now.push("agency");
  else if (care && urgency?.dependents === "active") {
    (answers.custodyStatus === "detained" ? now : active).push(
      answers.custodyStatus === "detained" ? "careWhileDetained" : "careGap");
  } else if (answers.hasMinorChildren === true) other.push("children");
  else if (care) other.push("dependents");

  if (concerns.has("immigration") && urgency?.immigration === "emergency") now.push("immigrationNotice");
  else if (concerns.has("immigration") && urgency?.immigration === "active") active.push("immigrationCase");
  else if (answers.citizenshipStatus === "non_citizen") other.push("immigrationReview");
  else if (concerns.has("immigration")) other.push("immigrationHelp");

  if (concerns.has("housing") && urgency?.housing === "emergency") now.push("housingNotice");
  else if (concerns.has("housing") && urgency?.housing === "active") active.push("landlord");
  else if (concerns.has("housing") && answers.hasHousingAssistance !== true) other.push("housing");
  if (answers.hasHousingAssistance === true) other.push("assistance");

  if (concerns.has("employment")) {
    if (urgency?.employment === "emergency") now.push("workChange");
    else if (urgency?.employment === "active") active.push("employer");
    else other.push("work");
  }

  const questions: SupportTopic[] = [];
  switch (answers.supervisionStatus) {
    case "probation": questions.push("probation"); break;
    case "parole": questions.push("parole"); break;
    case "both": questions.push("both"); break;
    case "unsure": questions.push("supervision"); break;
  }
  if (answers.priorConvictions === true) questions.push("prior");
  if (answers.hasProfessionalLicense === true) questions.push("license");
  for (const topic of ["personalHealth", "mentalHealth", "transportation", "courtLogistics", "finances", "reputation"] as const) {
    if (concerns.has(topic)) other.push(topic);
  }
  return [...now, ...active, ...questions, ...other];
}

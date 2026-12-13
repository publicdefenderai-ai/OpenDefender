import { z } from 'zod';
export const letterTypes = ["employer-court-dates", "employer-explain-absence", "employer-record-disclosure", "landlord-payment-plan", "landlord-situation-notice", "utility-hardship"] as const;
export type LetterType = typeof letterTypes[number];
export const letterRequestSchema = z.object({ letterType: z.enum(letterTypes), answers: z.object({ response: z.enum(['written', 'conversation']) }).strict(), language: z.enum(['en', 'es', 'zh']).default('en') }).strict();
export const letterCopy = {
  "en": {
    "label": "How would you prefer a response?",
    "options": [
      "Written response",
      "Arrange a conversation"
    ],
    "privacy": "This tool assembles a neutral template in your browser. Your selections and letter are not sent to an AI provider. Add names and dates to your own copy after copying or printing.",
    "tip": "Replace bracketed placeholders in your own copy. Review the wording before sending; do not add case facts, defense notes, or admissions.",
    "greeting": "Dear [RECIPIENT],",
    "closing": "Thank you,\n[YOUR NAME]",
    "replies": [
      "Please respond in writing with the available options and next steps.",
      "Please let me know a suitable time to discuss the available options and next steps."
    ],
    "titles": [
      "Request time off for court",
      "Discuss an absence",
      "Ask about hiring requirements",
      "Ask about rent payment options",
      "Ask about housing communication",
      "Ask about utility assistance"
    ],
    "bodies": [
      "I would like to request time away from work for a court appointment on [DATE]. Please let me know the process for requesting this time and any scheduling or documentation requirements.",
      "I would like to discuss an absence on [DATE]. Please let me know the applicable attendance procedures and any next steps.",
      "Please let me know the hiring requirements for [ROLE], including what information is required, when it is needed, and how it should be provided.",
      "Please let me know what rent payment arrangements may be available and how to request one. I would like to review the terms before deciding whether to enter an arrangement.",
      "I would like to discuss communication about my housing. Please let me know the appropriate contact and how to arrange a conversation.",
      "Please let me know what assistance programs, payment arrangements, or service-continuation options may be available and how to apply. I would like to review the terms before deciding whether to enter an arrangement."
    ]
  },
  "es": {
    "label": "¿Cómo prefiere recibir una respuesta?",
    "options": [
      "Por escrito",
      "Concertar una conversación"
    ],
    "privacy": "Esta herramienta prepara una plantilla neutral en su navegador. Sus selecciones y carta no se envían a un proveedor de IA. Añada nombres y fechas a su propia copia después de copiarla o imprimirla.",
    "tip": "Sustituya los campos entre corchetes en su propia copia. Revise el texto antes de enviarlo; no añada hechos del caso, notas de defensa ni admisiones.",
    "greeting": "Estimado/a [DESTINATARIO]:",
    "closing": "Gracias,\n[SU NOMBRE]",
    "replies": [
      "Por favor, responda por escrito con las opciones disponibles y los siguientes pasos.",
      "Por favor, indíqueme un horario adecuado para conversar sobre las opciones disponibles y los siguientes pasos."
    ],
    "titles": [
      "Solicitar tiempo libre para el tribunal",
      "Consultar sobre una ausencia",
      "Consultar requisitos de contratación",
      "Consultar opciones de pago del alquiler",
      "Consultar sobre comunicación de vivienda",
      "Consultar asistencia de servicios públicos"
    ],
    "bodies": [
      "Quisiera solicitar tiempo libre para una cita en el tribunal el [FECHA]. Por favor, indíqueme el procedimiento para solicitarlo y los requisitos de horario o documentación.",
      "Quisiera conversar sobre una ausencia el [FECHA]. Por favor, indíqueme los procedimientos de asistencia aplicables y los siguientes pasos.",
      "Por favor, indíqueme los requisitos de contratación para [PUESTO], incluida la información necesaria, cuándo se requiere y cómo debe proporcionarse.",
      "Por favor, indíqueme qué acuerdos de pago del alquiler podrían estar disponibles y cómo solicitarlos. Quisiera revisar las condiciones antes de decidir si acepto un acuerdo.",
      "Quisiera conversar sobre la comunicación relativa a mi vivienda. Por favor, indíqueme a quién contactar y cómo concertar una conversación.",
      "Por favor, indíqueme qué programas de asistencia, acuerdos de pago u opciones para mantener el servicio podrían estar disponibles y cómo solicitarlos. Quisiera revisar las condiciones antes de decidir si acepto un acuerdo."
    ]
  },
  "zh": {
    "label": "您希望如何收到回复？",
    "options": [
      "书面回复",
      "安排交谈"
    ],
    "privacy": "本工具在您的浏览器中生成中性模板。您的选择和信件不会发送给人工智能服务商。复制或打印后，请在您自己的副本中添加姓名和日期。",
    "tip": "请在您自己的副本中替换方括号内容。发送前请核对措辞，不要添加案情、辩护笔记或承认责任的陈述。",
    "greeting": "尊敬的[收件人]：",
    "closing": "谢谢！\n[您的姓名]",
    "replies": [
      "请以书面形式告知可选方案和后续步骤。",
      "请告知适合讨论可选方案和后续步骤的时间。"
    ],
    "titles": [
      "申请出庭请假",
      "讨论缺勤事宜",
      "询问招聘要求",
      "询问租金付款选项",
      "询问住房沟通方式",
      "询问公共事业援助"
    ],
    "bodies": [
      "我希望申请在[日期]请假参加法院预约。请告知请假流程以及时间安排或文件方面的要求。",
      "我希望讨论[日期]的缺勤事宜。请告知适用的考勤程序及后续步骤。",
      "请告知[职位]的招聘要求，包括需要提供哪些信息、何时提供以及如何提交。",
      "请告知可能提供的租金付款安排及申请方法。我希望先查看条款，再决定是否接受某项安排。",
      "我希望讨论有关住房的沟通事宜。请告知适当的联系人以及如何安排交谈。",
      "请告知可能提供的援助计划、付款安排或维持服务的选项及申请方法。我希望先查看条款，再决定是否接受某项安排。"
    ]
  }
} as const;
export function buildLetter(input: unknown) {
  const { letterType, answers, language } = letterRequestSchema.parse(input);
  const copy = letterCopy[language];
  const index = letterTypes.indexOf(letterType);
  return { subject: copy.titles[index], letter: [copy.greeting, copy.bodies[index], copy.replies[answers.response === 'written' ? 0 : 1], copy.closing].join('\n\n'), tips: [copy.tip] };
}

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
    "privacy": "This letter is created in your browser. Your choices and details stay on this page until you copy or print it.",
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
    "request": "Choose a request",
    "recipient": "Recipient name",
    "employer": "Employer",
    "date": "Date",
    "optional": "Optional details",
    "hint": "Leave blank to fill in later. Use names and dates only.",
    "choices": [
      [
        {
          "label": "One date",
          "body": "I would like to request time away from work for a court appointment on [DATE]. Please let me know the process for requesting this time and any scheduling or documentation requirements."
        },
        {
          "label": "Multiple dates",
          "body": "I would like to request time away from work for court appointments on [DATES]. Please let me know how to submit these dates and what documentation is needed."
        },
        {
          "label": "Recurring appointments",
          "body": "I would like to discuss scheduling time off for recurring court appointments. How should I provide dates as they become available?"
        }
      ],
      [
        {
          "label": "Discuss an absence",
          "body": "I would like to arrange a meeting to discuss an absence on [DATE]."
        },
        {
          "label": "Attendance procedures",
          "body": "Please share the attendance procedures and documentation requirements for an absence on [DATE]."
        },
        {
          "label": "Return-to-work instructions",
          "body": "Please let me know the steps for returning to work after an absence on [DATE]."
        }
      ],
      [
        {
          "label": "Hiring requirements",
          "body": "Please let me know the hiring requirements for [ROLE], including what information is required, when it is needed, and how it should be provided."
        },
        {
          "label": "Background checks",
          "body": "Please explain your background check policy for [ROLE], including when checks take place and what information applicants need to provide."
        },
        {
          "label": "Required documents",
          "body": "Which documents are required for [ROLE], and how and when should I submit them?"
        }
      ],
      [
        {
          "label": "Payment plan",
          "body": "Please let me know what rent payment arrangements may be available and how to request one. I would like to review the terms before deciding whether to enter an arrangement."
        },
        {
          "label": "Temporary deferral",
          "body": "Please explain the options for temporarily deferring rent, including any fees, deadlines and application requirements."
        },
        {
          "label": "Available assistance",
          "body": "Please share any available rent assistance programs and how to apply."
        }
      ],
      [
        {
          "label": "Request a meeting",
          "body": "I would like to schedule a meeting about my housing. Who should I contact to arrange this?"
        },
        {
          "label": "Written communication",
          "body": "I would prefer to receive housing updates in writing. Please let me know how to set this up."
        },
        {
          "label": "Update contact details",
          "body": "How can I update my contact details for housing notices?"
        }
      ],
      [
        {
          "label": "Payment plan",
          "body": "Please send the available utility payment plans, their terms and how to apply."
        },
        {
          "label": "Extension",
          "body": "Please explain how to request a payment extension and whether any fees apply."
        },
        {
          "label": "Hardship assistance",
          "body": "Please send information about hardship assistance programs, eligibility and application steps."
        },
        {
          "label": "Keep service connected",
          "body": "Please explain the options for keeping service connected and any deadlines for applying."
        }
      ]
    ]
  },
  "es": {
    "label": "¿Cómo prefiere recibir una respuesta?",
    "options": [
      "Por escrito",
      "Concertar una conversación"
    ],
    "privacy": "La carta se crea en su navegador. Sus opciones y datos permanecen en esta página hasta que la copie o imprima.",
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
    "request": "Elija una solicitud",
    "recipient": "Nombre del destinatario",
    "employer": "Empleador",
    "date": "Fecha",
    "optional": "Datos opcionales",
    "hint": "Deje los campos en blanco para completarlos después. Use solo nombres y fechas.",
    "choices": [
      [
        {
          "label": "Una fecha",
          "body": "Quisiera solicitar tiempo libre para una cita en el tribunal el [FECHA]. Por favor, indíqueme el procedimiento para solicitarlo y los requisitos de horario o documentación."
        },
        {
          "label": "Varias fechas",
          "body": "Quisiera solicitar tiempo libre para citas judiciales en [FECHAS]. ¿Cómo presento las fechas y qué documentos necesito?"
        },
        {
          "label": "Citas periódicas",
          "body": "Quisiera coordinar permisos para citas judiciales periódicas. ¿Cómo comunico las fechas cuando las conozca?"
        }
      ],
      [
        {
          "label": "Hablar de una ausencia",
          "body": "Quisiera concertar una reunión para hablar de una ausencia el [FECHA]."
        },
        {
          "label": "Procedimientos de asistencia",
          "body": "Por favor, indíqueme las normas de asistencia y los documentos necesarios para una ausencia el [FECHA]."
        },
        {
          "label": "Regreso al trabajo",
          "body": "¿Cuáles son los pasos para volver al trabajo tras una ausencia el [FECHA]?"
        }
      ],
      [
        {
          "label": "Requisitos de contratación",
          "body": "Por favor, indíqueme los requisitos de contratación para [PUESTO], incluida la información necesaria, cuándo se requiere y cómo debe proporcionarse."
        },
        {
          "label": "Verificación de antecedentes",
          "body": "¿Cuál es su política de verificación de antecedentes para [PUESTO]? ¿Cuándo se aplica y qué información se solicita?"
        },
        {
          "label": "Documentos requeridos",
          "body": "¿Qué documentos se requieren para [PUESTO] y cómo y cuándo debo presentarlos?"
        }
      ],
      [
        {
          "label": "Plan de pago",
          "body": "Por favor, indíqueme qué acuerdos de pago del alquiler podrían estar disponibles y cómo solicitarlos. Quisiera revisar las condiciones antes de decidir si acepto un acuerdo."
        },
        {
          "label": "Aplazamiento temporal",
          "body": "Quisiera conocer las opciones para aplazar temporalmente el alquiler, incluidos cargos, plazos y requisitos."
        },
        {
          "label": "Ayuda disponible",
          "body": "¿Qué programas de ayuda para el alquiler hay y cómo puedo solicitarlos?"
        }
      ],
      [
        {
          "label": "Solicitar una reunión",
          "body": "Quisiera concertar una reunión sobre mi vivienda. ¿Con quién debo comunicarme?"
        },
        {
          "label": "Comunicación por escrito",
          "body": "Prefiero recibir avisos de vivienda por escrito. ¿Cómo puedo solicitarlo?"
        },
        {
          "label": "Actualizar datos de contacto",
          "body": "¿Cómo puedo actualizar mis datos de contacto para avisos de vivienda?"
        }
      ],
      [
        {
          "label": "Plan de pago",
          "body": "Quisiera conocer los planes de pago de servicios, sus condiciones y cómo solicitarlos."
        },
        {
          "label": "Prórroga",
          "body": "¿Cómo puedo solicitar una prórroga de pago? ¿Hay cargos?"
        },
        {
          "label": "Ayuda económica",
          "body": "¿Qué programas de ayuda económica hay? ¿Cuáles son los requisitos y cómo se solicitan?"
        },
        {
          "label": "Mantener el servicio",
          "body": "¿Qué opciones hay para mantener el servicio y qué plazos se aplican?"
        }
      ]
    ]
  },
  "zh": {
    "label": "您希望如何收到回复？",
    "options": [
      "书面回复",
      "安排交谈"
    ],
    "privacy": "信件在浏览器中生成。您的选择和信息会留在本页，您可以自行复制或打印。",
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
    "request": "选择请求",
    "recipient": "收件人姓名",
    "employer": "雇主",
    "date": "日期",
    "optional": "选填信息",
    "hint": "可以留空，稍后填写。请仅填写姓名、单位名称和日期。",
    "choices": [
      [
        {
          "label": "单个日期",
          "body": "我希望申请在[日期]请假参加法院预约。请告知请假流程以及时间安排或文件方面的要求。"
        },
        {
          "label": "多个日期",
          "body": "我希望申请在[多个日期]请假出庭。请告知如何提交日期以及所需材料。"
        },
        {
          "label": "定期出庭",
          "body": "我希望讨论定期出庭的请假安排。请告知日期确定后应如何提交。"
        }
      ],
      [
        {
          "label": "讨论缺勤",
          "body": "我希望安排会面，讨论[日期]的缺勤事宜。"
        },
        {
          "label": "考勤程序",
          "body": "请告知[日期]缺勤适用的考勤程序和文件要求。"
        },
        {
          "label": "返岗说明",
          "body": "请告知[日期]缺勤后的返岗步骤。"
        }
      ],
      [
        {
          "label": "招聘要求",
          "body": "请告知[职位]的招聘要求，包括需要提供哪些信息、何时提供以及如何提交。"
        },
        {
          "label": "背景调查",
          "body": "请说明[职位]的背景调查政策、调查时间和申请人需要提供的信息。"
        },
        {
          "label": "所需文件",
          "body": "请告知申请[职位]需要哪些文件、何时以及如何提交。"
        }
      ],
      [
        {
          "label": "付款计划",
          "body": "请告知可能提供的租金付款安排及申请方法。我希望先查看条款，再决定是否接受某项安排。"
        },
        {
          "label": "暂缓付款",
          "body": "请说明暂缓支付租金的选项、费用、期限和申请要求。"
        },
        {
          "label": "可用援助",
          "body": "请告知有哪些租金援助计划以及如何申请。"
        }
      ],
      [
        {
          "label": "申请会面",
          "body": "我希望安排会面讨论住房事宜。请告知应联系谁。"
        },
        {
          "label": "书面沟通",
          "body": "我希望以书面方式收到住房通知。请告知如何办理。"
        },
        {
          "label": "更新联系方式",
          "body": "请告知如何更新接收住房通知的联系方式。"
        }
      ],
      [
        {
          "label": "付款计划",
          "body": "请告知公共事业付款计划、条款和申请方法。"
        },
        {
          "label": "延期付款",
          "body": "请告知如何申请延期付款以及是否收费。"
        },
        {
          "label": "困难援助",
          "body": "请介绍困难援助计划、申请条件及步骤。"
        },
        {
          "label": "保持服务",
          "body": "请告知保持服务的选项和申请截止日期。"
        }
      ]
    ]
  }
} as const;

export function buildLetter(input: unknown, choice = 0) {
  const { letterType, answers, language } = letterRequestSchema.parse(input);
  const copy = letterCopy[language];
  const index = letterTypes.indexOf(letterType);
  const request = copy.choices[index][choice];
  if (!request) throw new Error('Invalid letter option');
  const reply = copy.replies[answers.response === 'written' ? 0 : 1];
  return {
    subject: copy.titles[index],
    letter: [copy.greeting, request.body, reply, copy.closing].join('\n\n'),
    tips: [copy.tip],
  };
}

// Original preparation questions and practical options. No charge-specific
// conclusions, reporting periods, or assumptions about undisclosed answers.
type Entry = readonly [title: string, detail: string];
type Topic = { priority?: boolean; href?: string; en: Entry; es: Entry; zh: Entry };
const topics = {
  savedLimit: {
    en: ["Reopened guidance", "Some answers, including urgent follow-ups, may be missing here. A missing topic does not mean a concern has ended. A new session can include updated answers."],
    es: ["Orientación reabierta", "Aquí pueden faltar respuestas, incluidas las de seguimiento urgente. Que no aparezca un tema no significa que se haya resuelto. Una nueva sesión permite actualizar las respuestas."],
    zh: ["重新打开的指导", "这里可能缺少部分回答，包括关于紧急情况的后续回答。未显示某个问题并不代表问题已解决。可以在新会话中更新回答。"],
  },
  detainedWork: {
    href: "/support/employment",
    en: ["Work during detention", "Who can check the absence policy and help communicate with work without discussing the allegations?"],
    es: ["Trabajo durante la detención", "¿Quién puede revisar las normas sobre ausencias y ayudar a comunicarse con el trabajo sin hablar de las acusaciones?"],
    zh: ["拘留期间的工作安排", "谁可以核实缺勤规定，并在不讨论指控的情况下协助联系单位？"],
  },
  detainedTransport: {
    href: "/support/court-logistics",
    en: ["Attending court from custody", "Who at the facility can confirm whether the hearing is by video or requires transport?"],
    es: ["Comparecer desde el centro de detención", "¿Quién en el centro puede confirmar si la audiencia será por video o si se requiere traslado?"],
    zh: ["拘留期间出庭", "拘留场所的哪位工作人员能确认是视频出庭还是需要押送到法院？"],
  },
  detainedHealth: {
    href: "/support/personal-health",
    en: ["Medical care in custody", "How can I reach the medical team at the facility about a prescription or interruption in care?"],
    es: ["Atención médica en detención", "¿Cómo puedo hablar con el equipo médico del centro sobre una receta o interrupción del tratamiento?"],
    zh: ["拘留期间的医疗服务", "处方用药或治疗中断时，如何联系拘留场所的医务人员？"],
  },
  probation: {
    en: ["Probation", "What does my probation order say about reporting an arrest, citation or charge? Is there a separate hearing or deadline to check?"],
    es: ["Libertad condicional (probation)", "¿Qué dice mi orden de probation sobre informar de un arresto, una citación o un cargo? ¿Hay otra audiencia o algún plazo que confirmar?"],
    zh: ["缓刑监管（probation）", "缓刑监管令对报告被捕、收到传票或被起诉有何规定？是否另有听证会或期限需要确认？"],
  },
  parole: {
    en: ["Parole", "Which conditions in my parole papers relate to this case? Who can confirm any reporting dates or separate review?"],
    es: ["Libertad bajo palabra (parole)", "¿Qué condiciones de mi libertad bajo palabra se relacionan con este caso? ¿Quién puede confirmar si hay fechas para informar o una revisión aparte?"],
    zh: ["假释", "我的假释文件中哪些条件与此案有关？谁能确认是否有报告期限或单独的审查？"],
  },
  both: {
    en: ["Probation and parole", "For each order, who handles reporting and what dates matter? Are there separate hearings, possibly in different courts or states?"],
    es: ["Probation y parole", "Para cada orden, ¿a quién se informa y qué fechas importan? ¿Hay audiencias separadas, quizá en distintos tribunales o estados?"],
    zh: ["缓刑监管和假释", "按每份监管令，我需要向谁报告，哪些日期重要？是否有不同的听证会，可能涉及不同的法院或州？"],
  },
  supervision: {
    en: ["Checking supervision", "A sentencing or release order can help a lawyer check whether supervision is still in effect and which office handles it."],
    es: ["Verificar la supervisión", "La sentencia o la orden de libertad puede ayudar a un abogado a verificar si sigue bajo supervisión y qué oficina se encarga."],
    zh: ["核实监管情况", "律师可以根据判决书或释放令核实监管是否仍然有效，以及由哪个机构负责。"],
  },
  prior: {
    en: ["Prior convictions", "Do the charging papers refer to a prior conviction? Would its type or date matter for this charge, the possible penalties or diversion options?"],
    es: ["Condenas anteriores", "¿La acusación menciona una condena anterior? ¿Importan el tipo o la fecha de esa condena para este cargo, las posibles penas o los programas alternativos?"],
    zh: ["既往定罪", "起诉文件是否提到以前的定罪？定罪的类型或日期会影响这项指控、可能的处罚或分流计划的选择吗？"],
  },
  children: {
    href: "/support/childcare",
    en: ["Childcare on court days", "If a hearing runs late, a backup plan can cover school pickup, medication and who can reach the caregiver."],
    es: ["Cuidado infantil los días de audiencia", "Si la audiencia se prolonga, un plan alternativo puede prever la salida de la escuela, los medicamentos y cómo contactar a quien cuida a los niños."],
    zh: ["出庭当天的儿童照护", "如果庭审延长，备用安排可包括放学接送、用药以及如何联系照护人。"],
  },
  dependents: {
    href: "/support/family-care",
    en: ["Backup care", "A backup plan can cover meals, medication, transport and who can step in if a court visit takes longer than expected."],
    es: ["Cuidado de respaldo", "Un plan alternativo puede cubrir comidas, medicamentos, transporte y quién puede ayudar si la visita al tribunal se prolonga."],
    zh: ["备用照护安排", "如果在法院停留的时间比预计长，备用计划可涵盖用餐、用药、交通和临时照护人。"],
  },
  careGap: {
    priority: true,
    href: "/support/family-care",
    en: ["Finding a caregiver", "Who could help with care, and when? A second contact, a handoff time and a list of care needs can help if the first person is unavailable."],
    es: ["Encontrar a alguien que cuide", "¿Quién podría ayudar con el cuidado y cuándo? Si esa persona no está disponible, puede servir tener otro contacto, un horario de relevo y una lista de necesidades."],
    zh: ["寻找照护人", "谁可以帮忙照护，什么时候可以帮忙？如果首选的人无法前来，备用联系人、交接时间和照护清单会有帮助。"],
  },
  careWhileDetained: {
    priority: true,
    href: "/support/family-care",
    en: ["Care during detention", "Personal calls from jail may be recorded. If you can reach someone you trust, could they confirm who is providing care now, who can take over and what medication or other supplies are needed?"],
    es: ["Cuidados durante la detención", "Las llamadas personales desde la cárcel pueden grabarse. Si puede comunicarse con alguien de confianza, ¿podría confirmar quién cuida ahora, quién puede relevarle y qué medicamentos u otros suministros hacen falta?"],
    zh: ["拘留期间的照护", "拘留期间的私人通话可能会被录音。如果能联系到信任的人，对方能否确认目前由谁照护、谁能接替，以及需要哪些药物或用品？"],
  },
  agency: {
    priority: true,
    href: "/support/family-care",
    en: ["Child welfare contact", "What meeting or court dates are coming up? Could I speak with a lawyer before discussing the allegations with the agency?"],
    es: ["Contacto con protección infantil", "¿Qué reuniones o citas judiciales se acercan? ¿Podría hablar con un abogado antes de comentar las acusaciones con la agencia?"],
    zh: ["儿童福利机构的联系", "有哪些即将到来的会面或开庭日期？在与该机构讨论指控前，我能否先咨询律师？"],
  },
  immigrationNotice: {
    priority: true,
    href: "/immigration-guidance/know-your-rights",
    en: ["Immigration contact or notice", "What does the contact, notice or ICE detainer request mean for me? Are there dates separate from criminal court that an immigration lawyer can check?"],
    es: ["Contacto o aviso de inmigración", "¿Qué significa para mí el contacto, el aviso o la solicitud de retención de ICE? ¿Hay fechas distintas a las del tribunal penal que pueda revisar un abogado de inmigración?"],
    zh: ["移民部门的联系或通知", "这次联系、通知或美国移民与海关执法局（ICE）的拘留请求对我意味着什么？除了刑事法院的日期，是否还有其他日期需要移民律师核实？"],
  },
  immigrationCase: {
    priority: true,
    href: "/immigration-guidance/find-attorney",
    en: ["Coordinating legal help", "How can a defense lawyer and an immigration lawyer compare upcoming dates and review possible outcomes together?"],
    es: ["Coordinar la ayuda legal", "¿Cómo pueden un abogado defensor y uno de inmigración comparar las próximas fechas y revisar juntos los posibles resultados?"],
    zh: ["协调法律援助", "刑事辩护律师和移民律师如何核对近期的重要日期并共同评估可能的结果？"],
  },
  immigrationReview: {
    href: "/immigration-guidance/find-attorney",
    en: ["Immigration review", "What would each proposed resolution mean for my immigration status? Can an immigration lawyer review the exact charge and any proposed plea?"],
    es: ["Revisión migratoria", "¿Qué implicaría cada propuesta para mi situación migratoria? ¿Puede un abogado de inmigración revisar el cargo exacto y cualquier propuesta de declaración de culpabilidad?"],
    zh: ["移民身份评估", "每种拟议的结案方式会对我的移民身份有何影响？移民律师能否审查具体指控和任何认罪提议？"],
  },
  immigrationHelp: {
    href: "/immigration-guidance",
    en: ["Immigration support", "Is the concern about a court appearance, finding legal help or family planning? Each has a separate guide."],
    es: ["Apoyo de inmigración", "¿Le preocupa una audiencia, encontrar ayuda legal o hacer un plan familiar? Hay guías para cada tema."],
    zh: ["移民支持", "您关心的是出庭、寻找法律援助还是家庭应急安排？每个主题都有相应的指南。"],
  },
  housingNotice: {
    priority: true,
    href: "/support/housing",
    en: ["Housing deadlines", "Missing a response deadline or hearing in an eviction or lease termination case can have serious consequences. Can a housing advocate check the dates on the notice with me?"],
    es: ["Plazos de vivienda", "En un proceso de desalojo o terminación del contrato, dejar pasar el plazo para responder o faltar a una audiencia puede tener consecuencias graves. ¿Puede un asesor de vivienda revisar las fechas del aviso conmigo?"],
    zh: ["住房相关期限", "在驱逐或终止租约的程序中，错过答复期限、听证日期或开庭日期可能会有严重后果。住房援助人员能否帮我核实通知上的日期？"],
  },
  landlord: {
    priority: true,
    href: "/support/housing",
    en: ["Landlord contact", "The message, its date and any request for a response can help a tenant advocate understand what is pending."],
    es: ["Contacto del arrendador", "El mensaje, la fecha y cualquier solicitud de respuesta pueden ayudar a un asesor de inquilinos a entender qué queda pendiente."],
    zh: ["房东来信或来电", "消息内容、联系日期和回复要求可帮助租客援助人员了解待处理的事项。"],
  },
  assistance: {
    href: "/support/housing",
    en: ["Housing assistance", "Which lease or program rules apply to my household? Do they distinguish an arrest, a charge and a conviction?"],
    es: ["Ayuda de vivienda", "¿Qué reglas del contrato o del programa se aplican a mi hogar? ¿Distinguen entre un arresto, un cargo y una condena?"],
    zh: ["住房补助", "我的家庭适用哪些租约或补助计划规定？这些规定是否区分被捕、被起诉和被定罪？"],
  },
  housing: {
    href: "/support/housing",
    en: ["Keeping housing stable", "If court dates affect income, which local programs can help with rent or utilities this month?"],
    es: ["Estabilidad de la vivienda", "Si las citas judiciales afectan sus ingresos, ¿qué programas locales pueden ayudar con el alquiler o los servicios este mes?"],
    zh: ["维持住房稳定", "如果出庭影响收入，本月有哪些当地项目可帮助支付房租或水电费？"],
  },
  workChange: {
    priority: true,
    href: "/support/employment",
    en: ["A change at work", "A written decision, the date it took effect and any review instructions can help an employment adviser identify time-sensitive options."],
    es: ["Un cambio en el trabajo", "La decisión escrita, la fecha en que entró en vigor y las instrucciones de revisión pueden ayudar a un asesor laboral a identificar opciones con plazos."],
    zh: ["工作情况发生变化", "书面决定、生效日期和复核说明可帮助就业顾问了解哪些选择有时间限制。"],
  },
  employer: {
    priority: true,
    href: "/support/employment",
    en: ["Workplace questions", "What does the workplace policy say about a pending case? A lawyer can help distinguish scheduling needs from questions about the allegation."],
    es: ["Preguntas del trabajo", "¿Qué dice la política laboral sobre casos pendientes? Un abogado puede ayudar a distinguir los asuntos de horario de las preguntas sobre la acusación."],
    zh: ["工作单位的问题", "单位对尚未结案的情况有何规定？律师可帮助区分排班需求和关于指控的问题。"],
  },
  work: {
    href: "/support/employment",
    en: ["Time away from work", "A schedule request can focus on the time away, shift coverage and when an update will be available."],
    es: ["Ausencia del trabajo", "Una solicitud de cambio de horario puede centrarse en la ausencia, quién cubrirá el turno y cuándo habrá más información."],
    zh: ["工作请假", "调整排班时可以说明请假时段、代班安排和下次确认时间。"],
  },
  license: {
    en: ["Professional license", "Which board rules apply to my license? Is there a reporting deadline, and does it depend on an arrest, a charge or a conviction?"],
    es: ["Licencia profesional", "¿Qué normas de la junta se aplican a mi licencia? ¿Hay un plazo para informar y depende de un arresto, un cargo o una condena?"],
    zh: ["职业执照", "我的执照适用哪些监管规定？被捕、被起诉或被定罪是否会触发报告义务？如需报告，期限是多久？"],
  },
  mentalHealth: {
    href: "/support/mental-health",
    en: ["Mental health support", "What support would help before or after a hearing? Options include a check-in with someone you trust or time with a counselor."],
    es: ["Apoyo emocional", "¿Qué apoyo sería útil antes o después de una audiencia? Una conversación con alguien de confianza o una cita con un consejero son dos opciones."],
    zh: ["心理支持", "庭审前后需要什么支持？可以和信任的人聊聊，或约时间与心理咨询师交谈。"],
  },
  personalHealth: {
    href: "/support/personal-health",
    en: ["Continuing medical care", "If an appointment or refill overlaps with court, who at the clinic or pharmacy can help arrange an alternative?"],
    es: ["Continuidad médica", "Si una cita o la reposición de un medicamento coincide con una audiencia, ¿quién en la clínica o farmacia puede ayudar a buscar otra opción?"],
    zh: ["继续就医", "如果看诊或续药时间与出庭冲突，诊所或药房的谁可以帮忙另作安排？"],
  },
  transportation: {
    href: "/support/transportation",
    en: ["Getting to court", "Travel plans can include time for security screening, a backup ride and a way home if the hearing runs late."],
    es: ["Transporte al tribunal", "El plan puede incluir tiempo para el control de seguridad, transporte alternativo y cómo volver si se prolonga la audiencia."],
    zh: ["前往法院", "出行计划可包括安检时间、备用交通方式，以及庭审延长时的返程安排。"],
  },
  courtLogistics: {
    href: "/support/court-logistics",
    en: ["Planning for a hearing", "Does the latest notice list a room, a remote link or both? The court clerk can help confirm how to attend and request an interpreter."],
    es: ["Preparar la audiencia", "¿El aviso más reciente indica una sala, un enlace virtual o ambos? La secretaría puede ayudar a confirmar cómo asistir y solicitar un intérprete."],
    zh: ["庭审准备", "最新通知上列了法庭房间号、远程链接还是两者都有？法院书记员可帮助确认出庭方式和口译申请流程。"],
  },
  finances: {
    href: "/support/finances",
    en: ["Court expenses", "If a notice lists a payment, does it explain the due date and where to ask about payment plans or a fee waiver?"],
    es: ["Gastos judiciales", "Si el aviso indica un pago, ¿incluye la fecha límite y dónde preguntar por planes de pago o exenciones?"],
    zh: ["法院费用", "如果通知列有应付款项，是否写明了付款期限，以及在哪里咨询分期付款或费用减免？"],
  },
  reputation: {
    href: "/support/reputation",
    en: ["Checking a record", "Does a background report show the correct case status? A court record can help identify missing or outdated information."],
    es: ["Revisión de antecedentes", "¿El informe muestra el estado correcto del caso? El expediente judicial puede ayudar a detectar datos faltantes o desactualizados."],
    zh: ["核对记录", "背景调查报告中的案件状态准确吗？法院记录可帮助找出遗漏或过时的信息。"],
  },
} satisfies Record<string, Topic>;

export type SupportTopic = keyof typeof topics | "routineDetainedCare";

export function supportCopy(keys: readonly SupportTopic[], language: string) {
  const locale = language.startsWith("es") ? "es" : language.startsWith("zh") ? "zh" : "en";
  return {
    heading: { en: "Practical options and questions", es: "Opciones prácticas y preguntas", zh: "实用选择和可讨论的问题" }[locale],
    urgent: { en: "Time-sensitive", es: "Requiere atención pronta", zh: "需尽快关注" }[locale],
    exportNotice: {
      en: "Printouts and PDFs include all preparation topics, even those folded away. They may reveal sensitive details.",
      es: "Las copias impresas y los PDF incluyen todos los temas de preparación, incluso los contraídos. Pueden revelar datos sensibles.",
      zh: "打印件和 PDF 包含所有准备事项，包括已折叠的内容，可能会透露敏感信息。",
    }[locale],
    more: { en: "More topics", es: "Más temas", zh: "更多主题" }[locale],
    items: keys.map(key => {
      const topic: Topic = key === "routineDetainedCare"
        ? { ...topics.careWhileDetained, priority: false }
        : topics[key];
      const [title, detail] = topic[locale];
      const pinned = topic.priority || ["savedLimit","immigrationReview","probation","parole","both","supervision"].includes(key);
      return { key, title, detail, href: topic.href, priority: topic.priority, pinned };
    }),
  };
}

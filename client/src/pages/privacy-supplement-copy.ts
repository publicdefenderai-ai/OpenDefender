export const privacySupplementCopy = {
  en: {
    externalLinks: {
      title: "Links to Other Websites",
      body: "We provide links to third-party resources for convenience. We do not send your case answers or documents to those sites through these links. Their own privacy and data policies apply when you visit or use them; review those policies before using their services."
    },
    government: {
      title: "Government and Legal Requests",
      body: "Because temporary records and provider logs can exist, we cannot promise that information could never be disclosed. We may preserve or disclose information when legally required by a valid subpoena, court order, or other binding process, and may challenge requests where appropriate. Data already cleared from our systems cannot be recovered by us.",
    },
    privilege: {
      title: "No Attorney-Client Privilege",
      body: "OpenDefender is not a law firm, does not provide legal representation, and does not form an attorney-client relationship. Information submitted to public tools or AI features is not protected by attorney-client privilege. Do not submit confidential facts that you would share only with your lawyer.",
    },
    aiUse: {
      title: "Use of Artificial Intelligence",
      intro: "Identified features use Anthropic's Claude Sonnet 4.6 to generate text. AI-assisted features include:",
      bullets: [
        "Case Roadmap and chat guidance",
        "Document Summarizer and Letter Generator",
        "Mitigation Memo AI Polish and attorney document generation or summarization",
      ],
      callout: "OpenDefender provides general educational information, not legal advice. AI can omit facts, make errors, or give outdated citations. Verify important details, deadlines, and citations with a qualified attorney and a current official source.",
    },
    api: {
      title: "Public API",
      body: "The public API serves curated or sometimes synthesized legal-reference data and is subject to rate limits. Requests can create standard server and infrastructure logs such as IP address, route, time, and user agent. API data is not legal advice and may be incomplete, estimated, outdated, mistranslated, or incorrect. Integrators must verify important fields and preserve OpenDefender attribution and disclosures.",
    },
    inventory: {
      title: "AI Feature Data Inventory",
      subtitle: "What each AI-assisted feature sends and how long processing records may remain",
      headers: ["Feature", "Data sent for AI processing", "OpenDefender retention and limits"],
      rows: [
        ["Case Roadmap and Chat", "Selected jurisdiction, charges, stage and concerns, plus chat messages and other free-text input; common identifiers are redacted where detected", "Temporary case records expire after about six hours; guidance cache about 15 minutes"],
        ["Document Summarizer", "Extracted document text; automated redaction may miss sensitive content", "No permanent public document library; temporary server processing"],
        ["Letter Generator", "Form fields needed to draft the requested letter; automated redaction may miss sensitive content", "No permanent public letter database; temporary processing"],
        ["Mitigation AI Polish", "Populated mitigation fields; common identifiers are redacted where detected", "Core form and export stay in the browser; optional AI Polish sends fields for processing"],
        ["Attorney Generation and Summarization", "Attorney-entered facts, instructions or extracted document text; automated redaction may miss sensitive content", "Attorney session records normally expire within one hour or on restart"],
      ],
      termsBeforeLink: "For all AI features listed above, Anthropic generally deletes API inputs and outputs within 30 days, with exceptions for safety and legal requirements. Infrastructure and security logs have separate provider retention practices. See ",
      termsLink: "Anthropic’s commercial API terms",
      termsAfterLink: " for more details about their data retention.",
    },
  },
  es: {
    externalLinks: {
      title: "Enlaces a otros sitios web",
      body: "Ofrecemos enlaces a recursos de terceros para su comodidad. No enviamos sus respuestas sobre el caso ni sus documentos a esos sitios mediante estos enlaces. Al visitarlos o usarlos, se aplican sus propias políticas de privacidad y datos; revíselas antes de usar sus servicios."
    },
    government: {
      title: "Solicitudes Gubernamentales y Legales",
      body: "Como pueden existir registros temporales y registros de proveedores, no podemos prometer que la información nunca pueda divulgarse. Podemos conservar o divulgar información cuando lo exija una citación, orden judicial u otro proceso vinculante válido, y podemos impugnar solicitudes cuando corresponda. No podemos recuperar datos ya eliminados de nuestros sistemas.",
    },
    privilege: {
      title: "Sin Privilegio Abogado-Cliente",
      body: "OpenDefender no es un bufete, no ofrece representación legal y no crea una relación abogado-cliente. La información enviada a herramientas públicas o funciones de IA no está protegida por ese privilegio. No envíe hechos confidenciales que compartiría solo con su abogado.",
    },
    aiUse: {
      title: "Uso de Inteligencia Artificial",
      intro: "Las funciones identificadas usan Claude Sonnet 4.6 de Anthropic para generar texto. Incluyen:",
      bullets: [
        "Hoja de Ruta del Caso y orientación por chat",
        "Resumidor de Documentos y Generador de Cartas",
        "Pulido con IA de mitigación y generación o resumen de documentos para abogados",
      ],
      callout: "OpenDefender ofrece información educativa general, no asesoramiento legal. La IA puede omitir hechos, equivocarse o dar citas desactualizadas. Verifique detalles, plazos y citas importantes con un abogado y una fuente oficial vigente.",
    },
    api: {
      title: "API Pública",
      body: "La API pública ofrece datos legales seleccionados o a veces sintetizados y tiene límites de uso. Las solicitudes pueden crear registros técnicos estándar como IP, ruta, hora y navegador. Los datos no son asesoramiento legal y pueden estar incompletos, estimados, desactualizados, mal traducidos o ser incorrectos. Los integradores deben verificar campos importantes y conservar la atribución y los avisos.",
    },
    inventory: {
      title: "Inventario de Datos de Funciones de IA",
      subtitle: "Qué envía cada función asistida por IA y cuánto tiempo pueden permanecer los registros",
      headers: ["Función", "Datos enviados para procesamiento de IA", "Retención y límites de OpenDefender"],
      rows: [
        ["Hoja de Ruta y Chat", "Jurisdicción, cargos, etapa y preocupaciones seleccionados, además de mensajes de chat y otros textos ingresados libremente; se ocultan identificadores comunes cuando se detectan", "Los registros temporales del caso caducan después de unas seis horas; caché de orientación de unos 15 minutos"],
        ["Resumidor de Documentos", "Texto extraído del documento; la ocultación automática puede omitir contenido sensible", "Sin biblioteca pública permanente de documentos; procesamiento temporal en el servidor"],
        ["Generador de Cartas", "Campos necesarios para redactar la carta; la ocultación automática puede omitir contenido sensible", "Sin base pública permanente de cartas; procesamiento temporal"],
        ["Pulido con IA de Mitigación", "Campos de mitigación completados; se ocultan identificadores comunes cuando se detectan", "El formulario básico y la exportación permanecen en el navegador; el Pulido con IA opcional envía campos para procesarlos"],
        ["Generación y Resumen para Abogados", "Hechos, instrucciones o texto extraído de documentos ingresados por el abogado; la ocultación automática puede omitir contenido sensible", "Los registros de sesión del abogado normalmente caducan en una hora o al reiniciarse el servicio"],
      ],
      termsBeforeLink: "Para todas las funciones de IA indicadas, Anthropic generalmente elimina las entradas y salidas de la API dentro de 30 días, con excepciones por motivos de seguridad y requisitos legales. Los registros de infraestructura y seguridad tienen prácticas de conservación propias del proveedor. Consulte ",
      termsLink: "las condiciones comerciales de Anthropic",
      termsAfterLink: " para obtener más información sobre su retención de datos.",
    },
  },
  zh: {
    externalLinks: {
      title: "其他网站的链接",
      body: "我们提供第三方资源链接以方便您使用。我们不会通过这些链接向相关网站发送您的案件答案或文件。访问或使用这些网站时，适用其各自的隐私和数据政策；使用其服务前，请先阅读这些政策。"
    },
    government: {
      title: "政府与法律请求",
      body: "由于可能存在临时记录和提供商日志，我们无法承诺信息绝不会被披露。收到有效传票、法院命令或其他具有约束力的法律程序时，我们可能依法保存或披露信息，并在适当情况下提出异议。已经从我们系统清除的数据无法由我们恢复。",
    },
    privilege: {
      title: "不享有律师-委托人保密特权",
      body: "OpenDefender 不是律师事务所，不提供法律代理，也不会建立律师-委托人关系。提交给公共工具或 AI 功能的信息不受律师-委托人保密特权保护。请勿提交只会与律师分享的机密事实。",
    },
    aiUse: {
      title: "人工智能的使用",
      intro: "明确标注的功能使用 Anthropic Claude Sonnet 4.6 生成文字，包括：",
      bullets: [
        "案件路线图与聊天指导",
        "文件摘要和信函生成",
        "减轻情节 AI 润色，以及律师文件生成或摘要",
      ],
      callout: "OpenDefender 提供一般教育信息，并非法律建议。AI 可能遗漏事实、出错或给出过时引证。请向合格律师和最新官方来源核实重要细节、截止日期和引证。",
    },
    api: {
      title: "公共 API",
      body: "公共 API 提供精选或有时经过综合的法律参考数据，并设有速率限制。请求可能生成 IP 地址、路径、时间和浏览器等标准技术日志。API 数据并非法律建议，可能不完整、属于估算、已过时、翻译有误或不正确。集成方必须核实重要字段，并保留 OpenDefender 署名和披露。",
    },
    inventory: {
      title: "AI 功能数据清单",
      subtitle: "各 AI 辅助功能发送哪些数据，以及处理记录可能保留多久",
      headers: ["功能", "发送用于 AI 处理的数据", "OpenDefender 的保留期限与限制"],
      rows: [
        ["案件路线图与聊天", "所选司法辖区、指控、阶段和关注事项，以及聊天消息和其他自由输入的文字；检测到的常见身份信息会被遮盖", "临时案件记录约六小时后失效；指导缓存约15分钟"],
        ["文件摘要", "提取的文件文字；自动遮盖可能遗漏敏感内容", "不设永久的公共文件库；在服务器上临时处理"],
        ["信函生成", "起草所需信函的表单字段；自动遮盖可能遗漏敏感内容", "不设永久的公共信函数据库；临时处理"],
        ["减轻情节 AI 润色", "已填写的减轻情节字段；检测到的常见身份信息会被遮盖", "基本表单和导出在浏览器中进行；可选 AI 润色会发送字段进行处理"],
        ["律师文件生成与摘要", "律师输入的事实、指示或提取的文件文字；自动遮盖可能遗漏敏感内容", "律师会话记录通常在一小时内失效，或于服务重启时清除"],
      ],
      termsBeforeLink: "对于上述所有 AI 功能，Anthropic 通常在30天内删除 API 输入和输出，但安全和法律要求可能构成例外。基础设施和安全日志适用提供商各自的保留规则。请参阅 ",
      termsLink: "Anthropic 的商业 API 条款",
      termsAfterLink: "，了解其数据保留的更多信息。",
    },
  },
} as const;
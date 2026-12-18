import { readerCopy } from "./guidance-reader";
// Shared reviewed wording: compact summaries for cards/lists, full text for detailed sections.
const reviewedRightsCopy = {
  "phoneDetail": "能否打电话、通话时间和次数因州和拘押设施而异。联系律师受到法律保护，但不一定通过电话进行。可询问工作人员如何联系律师并安排保密的法律通话。",
  "callsDetail": "普通监所电话可能被录音或监听，并被用作证据。与律师的保密沟通可能受到律师与当事人保密特权的保护，但拨打律师电话本身并不意味着线路保密。讨论案情前，可向律师和拘押设施确认如何使用指定的保密渠道。",
  "pleaDetail": "常见答辩包括认罪和不认罪；部分法院允许不抗辩。一些司法管辖区还将因精神障碍而不负刑事责任的不认罪答辩列为单独选项，并有特殊要求。可用选项及其后果取决于当地法律和案件。律师可以在您答辩前解释这些选项。",
  "phoneShort": "询问如何与律师保密联系；电话使用规则因地而异。",
  "callsShort": "普通电话可能被录音。询问如何安排与律师的保密通话。",
  "pleaShort": "答辩选项因地而异。作出答辩前，可请律师解释各项选择。",
  "timingShort": "询问何时见法官；时间取决于所在州和羁押状况。",
  "californiaDetail": "《加利福尼亚州刑法》第851.5条规定，被捕者在完成登记后应立即获准完成至少三次通话，且除非客观上无法做到，最迟不得超过被捕后三小时。其他州和拘留设施的规则不同。请询问工作人员如何与律师保密联系。"
};

export default {
  translation: {
  design: {
    letterHeadline: "找到表达需求的合适措辞。",
    letterDescription: "选择用途和回复方式，然后复制或打印中性信函模板。",

    summaryHeadline: "读懂您面前的文件。",
    summaryDescription: "将文件转为通俗易懂的概述，并对照原文核实重要细节。",
    beforeSharing: "分享之前",
    aiSharingNotice: "这是人工智能工具，不是律师。您分享的信息不受律师与当事人之间的保密特权保护。",
    summaryRelated: "相关资源",
    summaryLegalHelp: "寻找法律帮助",
    summaryExplainers: "浏览文件说明",
    summaryAllResources: "所有资源",

    chatAnswers: "您的回答",
    chatReplying: "正在准备下一个问题",
    chatOptionalSkipped: "未添加可选信息",
    chatChargesUnknown: "我不知道自己面临什么指控",
    chatSelectedCharge: "已选指控",

    guidanceUrgencyUrgent: "紧急",
    guidanceUrgencyHigh: "高优先级",
    guidanceUrgencyMedium: "中优先级",
    guidanceUrgencyLow: "低优先级",
    guidanceUrgencyGeneral: "优先级",

    guidanceRoadmapTitle: "案件路线图：{{jurisdiction}}",
    ...readerCopy.zh,
    guidanceChargeTitle: "案件指引：{{name}}（{{jurisdiction}}）",

    guidanceSections: "指南章节",
    guidanceOverview: "概述",
    guidanceRights: "您的权利",
    guidanceResources: "资源",

    caseHeading: "了解您的案件。为下一步做好准备。",
    caseChooseOne: "请选择一个选项以继续。",
    caseOption: "选项 {{number}}",

    urgentHome: "返回首页",
    urgentOpenPage: "在完整页面中打开本指南",
    urgentAll: "所有紧急情况",
    urgentArrestTitle: "被逮捕或拘留了吗？",
    urgentChargedTitle: "被指控后获释？为出庭做好准备。",
    urgentFamilyTitle: "您认识的人被逮捕了吗？",

      immigrationStart: '移民信息入口',
      guideContents: '本指南内容',
      yourState: '所在州',
      allStates: '所有州（一般信息）',
  "timelineNav": "案件时间线",
  "documentsNav": "文书资料库",
  "summarizerNav": "文书摘要工具",
  "letterNav": "信件生成工具",
  "advocateNav": "倡导者资源",
  "attorneyNav": "律师工具",
  "eyebrow": "刑事司法与移民资源",
  "headline": "被捕了？面临指控？",
  "start": "从这里开始。",
  "intro": "为您和支持您的人提供免费、通俗易懂的刑事案件与移民信息。了解您的权利、接下来的步骤，并寻找法律援助。",
  "urgent": "需要紧急帮助？",
  "urgentContext": "适用于正在发生的逮捕或执法接触。",
  "how": "如何使用本网站",
  "paths": "您需要什么帮助？",
  "arrest": "有人被捕了",
  "arrestDesc": "从最初24小时指南开始。",
  "case": "我想了解刑事案件",
  "caseDesc": "查看案件指导，了解接下来的步骤。",
  "immigration": "我需要移民信息",
  "immigrationDesc": "了解执法接触、拘留和法律援助。",
  "support": "我需要案件以外的生活帮助",
  "supportDesc": "住房、工作、家庭和实际支持。",
  "browse": "浏览全部资源",
  "resources": "资源",
  "all": "所有资源",
  "help": "寻找法律援助",
  "life": "生活与家庭支持",
  "caseNav": "案件指导",
  "immigrationNav": "移民",
  "helpGroup": "法律援助与日常支持",
  "toolsGroup": "工具与法律信息",
  "advocatesGroup": "倡导者与律师资源",
  "mission": "使命",
  "privacy": "隐私",
  "developers": "开发者",
  "menu": "菜单",
  "language": "语言",
  "dark": "切换到深色模式",
  "light": "切换到浅色模式"
},
  "header": {
    "title": "OpenDefender",
    "subtitle": "免费法律指导与权利信息",
    "menu": {
      "getHelp": "获取帮助",
      "getHelpDesc": "与我们的AI对话，获取个性化的法律指导",
      "knowRights": "了解你的权利",
      "knowRightsDesc": "了解你的宪法保护",
      "documentLibrary": "文件库",
      "documentLibraryDesc": "了解你案件中的法律文件",
      "findResources": "查找资源",
      "findResourcesDesc": "查找法院、公设辩护人和法律援助",
      "attorneyTools": "律师工具",
      "attorneyToolsDesc": "为法律专业人士提供文件起草工具",
      "friendsFamily": "家庭支持",
      "friendsFamilyDesc": "家庭成员被指控或拘留时的支持指南",
      "familySection": "家人与朋友"
    },
    "nav": {
      "first24Hours": "前24小时",
      "support": "生活与家庭",
      "caseGuidance": "获取指导",
      "immigration": "移民事务",
      "explore": "探索"
    },
    "dropdown": {
      "guidance": {
        "personalized": "案件路线图",
        "personalizedDesc": "根据您的指控和所在州，用简单语言说明您可以期待什么",
        "chat": "AI对话",
        "chatDesc": "与我们的AI助手进行开放对话",
        "summarizer": "文件摘要工具",
        "summarizerDesc": "了解您案件中的法律文件"
      },
      "immigration": {
        "general": "一般信息",
        "generalDesc": "移民权利与资源概述",
        "situational": "情境指南",
        "situationalDesc": "ICE遭遇、突击检查、拘留等情况",
        "rights": "了解您的权利",
        "rightsDesc": "无论移民身份，您的合法权利",
        "detained": "查找被拘留者",
        "detainedDesc": "查找ICE羁押中的人员",
        "lawyer": "寻找律师",
        "lawyerDesc": "移民法律代理",
        "afterDeportation": "被驱逐后",
        "afterDeportationDesc": "为驱逐令两侧家庭提供的帮助"
      },
      "support": {
        "resources": "支持资源",
        "resourcesDesc": "住房、就业、财务、心理健康等",
        "friendsFamily": "亲友支持",
        "friendsFamilyDesc": "帮助被捕的人"
      }
    },
    "mobile": {
      "navigate": "导航",
      "more": "更多"
    },
    "language": "语言",
    "theme": "主题",
    "darkMode": "深色模式",
    "lightMode": "浅色模式",
    "mobileMenu": "菜单"
  },
  "navigation": {
    "home": "首页",
    "mobileLabel": "移动导航",
    "breadcrumbLabel": "页面路径",
    "groups": {
      "case": "了解您的案件",
      "help": "寻找帮助",
      "trust": "来源与资源"
    },
    "browseAll": "浏览所有资源",
    "mobile": {
      "urgent": "前24小时",
      "roadmap": "案件路线图",
      "stage": "案件阶段",
      "legalHelp": "法律帮助"
    },
    "intents": {
      "urgent": { "label": "前24小时", "description": "被捕后或紧急法庭期限前该怎么做" },
      "roadmap": { "label": "案件路线图", "description": "根据指控、州和案件阶段获取易懂的计划" },
      "charges": { "label": "了解指控", "description": "从您的指控开始，了解其可能含义" },
      "legalHelp": { "label": "寻找律师或资源", "description": "查找公设辩护人、法律援助、法院和支持服务" },
      "stage": { "label": "了解案件阶段", "description": "了解从被捕到量刑的流程" },
      "sources": { "label": "核实来源", "description": "查看信息来源及其局限性" }
    }
  },
  "home": {
    "hero": {
      "headlinePart1": "被捕了？面临指控？",
      "headlinePart3": "从这里开始。",
      "subtitle": "为被告、家属及其倡导者提供免费、简明的法律指导，覆盖全部50个州，提供英语、西班牙语和中文服务。",
      "primaryCta": "立即获取帮助",
      "secondaryCta": "浏览所有资源"
    },
    "features": {
      "heading": "大多数人在见到律师之前就要经历最艰难的时刻。",
      "card1Title": "最初24小时",
      "card1Desc": "保释听证、起诉截止日期和您的沉默权，都发生在大多数人知道将面临什么之前。提前了解它们。",
      "card2Title": "不仅仅是案件本身",
      "card2Desc": "逮捕可能在几天内影响住房、就业、子女和福利，无论结果如何。立即了解哪些方面面临风险。",
      "card3Title": "提供英语、西班牙语和中文",
      "card3Desc": "法律信息不应该需要翻译。本网站的每个页面都提供三种语言。"
    },
    "trust": {
      "title": "我们的立场",
      "freeTitle": "始终免费",
      "freeDesc": "了解您的权利不应花钱。OpenDefender对任何有需要的人免费开放。",
      "privacyTitle": "隐私受到保护",
      "privacyDesc": "服务使用6小时会话 Cookie 和临时内存记录。详情请参阅隐私政策。",
      "earlyKnowledgeTitle": "早了解，结果更好",
      "earlyKnowledgeDesc": "研究表明，早期获得法律信息会带来更好的案件结果。保释条件、指控和警察问询发生在大多数人见到律师之前。我们的存在就是为了填补这一空白。",
      "multilingualTitle": "提供您所用的语言",
      "multilingualDesc": "英语、西班牙语和中文。了解您的权利不应需要翻译。"
    },
    "paths": {
      "searchPlaceholder": "搜索指控、主题和网站页面。"
    },
    "doors": {
      "sectionLabel": "您想从哪里开始？",
      "door1": {
        "badge": "有人刚刚被捕",
        "headline": "最初几小时至关重要",
        "desc": "从逮捕到保释、第一次电话以及预审的逐步指导。",
        "cta": "从这里开始",
        "link1": "查找被拘留者",
        "link2": "保释听证准备",
        "link3": "现在有什么风险"
      },
      "door2": {
        "badge": "我已被指控或获释",
        "headline": "了解接下来会发生什么",
        "desc": "用简单语言说明您的指控、权利以及从预审到判决的每个阶段。",
        "cta": "获取案件指导",
        "link1": "了解您的权利",
        "link2": "完整案件时间表",
        "link3": "附带后果筛查工具"
      },
      "door3": {
        "badge": "逮捕扰乱了生活",
        "headline": "保护最重要的事物",
        "desc": "逮捕影响的不仅是案件。住房、就业、子女和福利可能在几天内受到影响。在一切崩溃之前寻求支持。",
        "cta": "生活与家庭支持",
        "link1": "住房稳定",
        "link2": "就业权利",
        "link3": "子女与托儿"
      }
    },
    "secondary": {
      "title": "也可使用",
      "immigration": {
        "title": "移民权利",
        "desc": "美国所有人在ICE接触时的权利。",
        "cta": "了解您的权利"
      },
      "reentry": {
        "title": "已有犯罪记录？",
        "desc": "消除或封存过去的定罪记录，了解您在背景调查中的权利，并获得住房、就业和福利方面的重返社会支持。",
        "cta": "重返社会与记录消除"
      },
      "findHelp": {
        "title": "寻找法律帮助",
        "desc": "附近的公设辩护人、法律援助和法院资源。",
        "cta": "搜索目录"
      },
      "lifeSupport": {
        "title": "为倡导者和公设辩护人",
        "desc": "为案件工作者和倡导者提供的入案清单、减轻工具和即用客户资源。",
        "cta": "打开倡导者中心"
      }
    },
    "stats": {
      "label1": "语言",
      "label2": "司法管辖区",
      "label3": "费用",
      "badge1": "免费 · 始终",
      "badge2": "隐私优先",
      "badge3": "EN / ES / ZH"
    },
    "urgentHelp": {
      "modalTitle": "紧急法律情况",
      "arrestWarning": "如果你正在被逮捕：",
      "arrestWarningText": "你有权保持沉默，有权请律师。请立即行使这些权利。",
      "immediateActions": "现在该怎么做：",
      "stayCalmTitle": "保持冷静",
      "stayCalmText": "身体抵抗，即使是对非法逮捕，也可能使您处于人身危险之中并导致额外指控。在执法接触中保持双手可见并保持冷静更为安全，也为日后提出法律挑战保留了选择。",
      "assertRightsTitle": "行使您的权利",
      "assertRightsText1": "要行使沉默权和获得律师的权利，请清楚说出：「我要保持沉默。我要和律师谈话。」",
      "assertRightsText2": "一旦您清楚说出这些话，警察依法必须停止审问您。您无需进一步解释或说明任何内容。",
      "noConsentTitle": "拒绝搜查",
      "noConsentText": "明确拒绝允许搜查可保护某些权利和法律保障，即使警察仍然进行搜查。",
      "publicDefenderTitle": "法院指派律师",
      "publicDefenderText": "无力负担律师费用的人依宪法享有免费获得律师的权利。该权利通常在首次出庭时向法庭表明来行使。法官随后在任何讯问进行之前安排指派。",
      "rememberTitle": "请记住：",
      "rememberText": "你说的任何话都可能在法庭上被用作对你不利的证据。保护自己的最好方式就是在有律师之前保持沉默。",
      "triageLead": "哪项最能描述您目前的情况？",
      "scenario1Label": "我刚被逮捕或目前在押",
      "scenario1Sub": "接下来几小时该怎么做",
      "scenario2Label": "我被指控并获释——有即将到来的庭审日期",
      "scenario2Sub": "首次出庭前您需要做什么",
      "scenario3Label": "我认识的人被逮捕，我想帮助他们",
      "scenario3Sub": "如何找到他们以及该怎么做",
      "scenario4Label": "警察想和我谈话/我可能很快会被逮捕",
      "scenario4Sub": "逮捕发生前该怎么做",
      "scenario5Label": "正在面对移民执法",
      "scenario5Sub": "紧急热线及ICE遭遇期间的权利",
      "back": "← 返回",
      "chargedSectionTitle": "首次庭审日期前",
      "chargedStep1Title": "出庭前找好律师",
      "chargedStep1Body": "如果您请不起律师，请立即联系您被指控所在县的公设辩护人办公室。如果可以避免的话，不要在没有代理的情况下首次出庭。",
      "chargedStep2Title": "关于您案件的谈话不受保护",
      "chargedStep2Body": "您告诉朋友、家人的任何话或公开发布的内容都可能被检察官获取。这些人可能依法被要求出庭作证讲述您告诉他们的内容。",
      "chargedStep3Title": "了解您的保释条件",
      "chargedStep3Body": "如果您保释获释，请仔细阅读每一个条件。违反任何条件，即使是意外，都将导致立即重新被捕。",
      "chargedStep4Title": "不要错过庭审日期",
      "chargedStep4Body": "缺席听证将导致发出逮捕令。请设置多个提醒。",
      "bailChecklistLabel": "保释准备清单",
      "bailChecklistSub": "在保释听证会前收集相关文件",
      "chargedLinkLabel": "获取案件路线图",
      "chargedLinkSub": "针对您情况的个性化指导",
      "familySectionTitle": "如何帮助被逮捕的人",
      "familyStep1Title": "找出他们在哪里",
      "familyStep1Body": "拨打县监狱电话或使用在线囚犯查询系统。您需要他们的全名和出生日期。",
      "familyStep2Title": "为他们获得法律代理",
      "familyStep2Body": "联系刑事辩护律师或被逮捕所在县的公设辩护人办公室。如果可能，在保释听证前完成此事。",
      "familyStep3Title": "了解他们的登记号码和指控",
      "familyStep3Body": "您需要这些信息来支付保释金、联系律师并了解庭审日期。",
      "familyStep4Title": "注意您在电话中说的话",
      "familyStep4Body": "监狱电话是录音的。不要讨论案件或要求他们做任何与事件相关的事情。",
      "familyLink1Label": "完整家庭指南",
      "familyLink1Sub": "寻找、联系并支持在押人员",
      "familyLink2Label": "监狱电话",
      "familyLink2Sub": "该说什么以及该避免什么",
      "full24HourGuide": "完整24小时指南",
      "full24HourGuideSub": "逐步了解逮捕、保释和听证",
      "jailPhoneCallGuide": "监狱电话指南",
      "jailPhoneCallGuideSub": "该说什么以及永远不该说什么"
    },
    "whatWeDo": {
      "title": "我们做什么",
      "subtitle": "OpenDefender帮助人们了解自己的法律权利，并在刑事司法系统中获得指引。",
      "card1Title": "AI法律指导",
      "card1Desc": "根据你的具体情况获取个性化的法律信息",
      "card2Title": "权利信息",
      "card2Desc": "了解你在逮捕和法庭程序中的法律权利",
      "card3Title": "查找资源",
      "card3Desc": "查找公设辩护人、法律援助组织和法院信息"
    },
    "cta": {
      "title": "准备好开始了吗？",
      "subtitle": "为你的情况获取免费的法律帮助和信息。",
      "button": "开始使用"
    },
    "knowRights": {
      "title": "了解你的权利",
      "subtitle": "了解你的法律权利是保护自己的第一步。",
      "rightToRemainSilent": "沉默权",
      "rightToRemainSilentDesc": "没有律师在场时，你不需要回答问题",
      "rightToAttorney": "律师权",
      "rightToAttorneyDesc": "你有权获得法律代理，即使你负担不起",
      "rightToFairTrial": "公正审判权",
      "rightToFairTrialDesc": "你有权获得公正的法律程序和不偏不倚的陪审团",
      "searchWarrantRights": "搜查和扣押保护",
      "searchWarrantRightsDesc": "在大多数情况下，警察需要搜查令才能搜查你或你的财产",
      "selfIncrimination": "免于自证其罪的保护",
      "selfIncriminationDesc": "你不能被迫提供对自己不利的证词",
      "speedyTrial": "快速审判权",
      "speedyTrialDesc": "你有权在没有不合理延误的情况下接受审判",
      "learnMore": "了解更多关于你的权利",
      "showMore": "显示更多",
      "showLess": "收起"
    },
    "dataSources": {
      "title": "数据来源",
      "subtitle": "我们的信息来自值得信赖的权威法律数据库。",
      "courtlistener": "CourtListener API",
      "courtlistenerDesc": "来自Free Law Project的840多万份法院判例和联邦案卷",
      "recap": "RECAP Archive",
      "recapDesc": "由PACER用户众包共享的免费联邦法院记录",
      "cornell": "Cornell Legal Institute",
      "cornellDesc": "美国宪法、联邦法律和法律资源",
      "transparency": {
        "eyebrow": "透明度",
        "heading": "数据来源与方法",
        "intro": "这里以便于浏览的方式列出 OpenDefender 使用的法律、实务和公共资源内容。数量来自维护中的项目记录；链接或记录不等于法律核验。",
        "reviewed": "数据清单审核于 2026 年 8 月",
        "disclaimer": "教育信息，不是法律建议。",
        "limitationsHeading": "依赖结果前请先阅读",
        "limitationsIntro": "不同数据集和记录的覆盖范围与可信度不同。以下标签描述证据，并不保证答案适用于每个人或每个法院。",
        "limitations": [
          "部分刑事指控记录和解释是综合或一般性内容，并非逐字引用的现行法条。",
          "程序记录包括高可信度规则和五条中等可信度的属地记录；部分初步听证和证据开示字段仍为估算。",
          "转介、法律援助、拘留、领事馆和法院链接可能变化。链接检查不能确认资格、营业时间、受理情况或项目仍在运行。",
          "部分来源付费、无法访问、仅限本地，或依赖外部服务商。重要细节应向当前官方来源和律师核实。"
        ],
        "legendHeading": "如何理解可信度",
        "legendIntro": "这些通俗标签按数据集层级使用。“混合”表示同一数据集包含不同的证据标准。",
        "skipToInventory": "跳到主题清单",
        "inventoryHeading": "主题清单",
        "inventoryIntro": "使用主题链接可直接跳到数据集。每张卡片显示维护中的数量、最保守的更新时间说明、来源路径，以及始终可见的限制。",
        "topicNavigation": "数据来源主题导航",
        "additionalInformation": "其他透明度信息",
        "showEvidence": "显示证据说明",
        "hideEvidence": "隐藏证据说明",
        "openSource": "打开来源路径",
        "opensNewTab": "在新标签页打开",
        "outOfScopeHeading": "本页面不作出的声明",
        "outOfScopeIntro": "本清单有意不承诺所有地区的完整或实时覆盖。",
        "outOfScope": [
          "每一条地方​​法院规则、市政条例或县级做法。",
          "任何资源或转介项目的实时资格、资金、受理或可用性。",
          "律师审核、保证法律准确，或替代法律建议。",
          "实时判例法、审前结果或实时 BJS 分析。"
        ],
        "reportHeading": "发现来源或数据问题？",
        "reportBody": "请说明司法辖区、主题、记录或链接，以及建议的更正内容。我们用报告安排复查；记录只有在确认后才会更改。",
        "nySources": {
          "eyebrow": "纽约州指控来源",
          "title": "纽约州指控来源如何核验",
          "intro": "纽约州指控记录采用专门的来源追溯流程，让您了解核对了哪一个官方来源、数据库会发布什么内容，以及为什么某条记录可能被暂缓发布。",
          "authorityTitle": "官方依据",
          "authorityBody": "对于纽约州《刑法》记录，来源数据库只使用纽约州参议院 Open Legislation API。每次获取都会记录结构化法律和条款标识、官方标题、完整条文、有效日期、发布历史以及 SHA-256 内容哈希。官方引文链接会打开参议院提供的易读法律页面。",
          "failClosedTitle": "为什么某项指控可能不可用",
          "failClosedBody": "导入程序采用失败即关闭的政策：如果 API 没有返回官方标题和完整条文，或所需条款与该指控不能精确对应，该记录就会被暂缓发布。暂缓记录不会出现在纽约州指控选择中，也不会获得针对该指控的指导或导出文件。失败的刷新或来源变更不会作为当前权威版本发布；受影响的指控会从选择中撤下，其当前来源追溯链接也会停用，直到恢复精确来源，或该变更经过审查并重新发布。如果不存在已完成的清单，纽约州数据将不可用。",
          "catalogTitle": "别名与地方记录",
          "catalogBody": "只有在确认 API 条款后，才允许使用完全对应的别名或改名；当前查询使用官方标题。实质性不匹配和占位记录会被暂缓发布。纽约市行政法规记录仅供参考，因为它们不属于州参议院 API，也没有存储来源文本。",
          "reviewTitle": "API 核验不等于律师批准",
          "reviewBody": "API 核验确认来源身份、返回的文本、日期和内容哈希。这并不表示律师已经批准构成要件、主观心理状态、罪名等级、刑罚或现行性解释。这些法律字段在律师审查前仍标记为“待律师审查”。",
          "linksTitle": "查看相关披露",
          "linksIntro": "您可以将此说明与维护中的来源清单、法条链接披露、法律数据披露以及参议院官方页面进行对照。",
          "apiLink": "纽约州参议院 Open Legislation API",
          "officialLink": "纽约州官方法律页面示例",
          "inventoryLink": "刑事指控来源清单",
          "statuteLink": "法条链接披露",
          "disclaimerLink": "一般法律数据披露",
          "chargeLookupTitle": "查看指控的当前来源追溯信息",
          "chargeLookupBody": "在纽约州指控选择器中，对可选指控打开“查看当前来源详情”，即可查看官方标题、引文、来源链接、获取和现行性日期、来源内容是否可用以及内容哈希。如果当前权威来源不可用，该指控将无法选择，系统也不会显示旧的来源追溯信息。"
        },
        "txSources": {
          "eyebrow": "德州指控来源",
          "title": "德州指控来源如何核验",
          "intro": "德州指控记录使用德州立法委员会 TCSS 静态 HTML 资源作为官方依据。清单覆盖目录中的全部 111 条记录，只发布条款、标题和所需当前来源链接均已核验的记录。",
          "authorityTitle": "官方依据",
          "authorityBody": "导入程序只从 tcss.legis.texas.gov/resources 获取德州法律。每个条款都会记录 TCSS 法典和条款编号、官方标题、来源网址、获取的文本、可用时的生效日期证据以及 SHA-256 内容哈希。",
          "failClosedTitle": "为什么某项指控可能不可用",
          "failClosedBody": "如果 TCSS 不可用、缺少条款锚点或官方标题、复合指控缺少所需条款，或标题不符合明确审查过的别名映射，该记录就会被暂缓发布。被暂缓或待审查的记录不会出现在德州指控选择、指导、搜索或导出中。刷新失败不会替换上一版当前权威来源。",
          "catalogTitle": "别名与复合记录",
          "catalogBody": "德州通俗标签只有在与 TCSS 标题完全一致，或具有明确审查过的别名映射时才会保留。未遂、加重情节、联邦概念、占位记录和实质性不匹配都要求重新选择确切指控，而不是推测德州替代项。",
          "reviewTitle": "TCSS 核验不等于律师批准",
          "reviewBody": "来源核验确认官方发布方、返回文本、标题、条款和哈希。这并不表示律师已经批准构成要件、主观心理状态、罪名等级、刑罚或现行性解释；这些法律字段仍标记为“待律师审查”。",
          "linksTitle": "查看相关披露",
          "linksIntro": "您可以将此说明与维护中的来源清单、法条链接披露、法律数据披露以及德州立法委员会官方资源进行对照。",
          "officialLink": "德州官方条款示例",
          "inventoryLink": "刑事指控来源清单",
          "statuteLink": "法条链接披露",
          "disclaimerLink": "一般法律数据披露",
          "chargeLookupTitle": "查看指控的当前来源追溯信息",
          "chargeLookupBody": "在德州指控选择器中，对可选指控打开“查看当前来源详情”，即可查看官方标题、引文、TCSS 链接、获取和现行性日期、来源内容是否可用以及内容哈希。如果当前权威来源不可用，该指控将无法选择，系统也不会显示旧的来源追溯信息。"
        },
        "flSources": {
          "eyebrow": "佛罗里达州指控来源",
          "title": "佛罗里达州指控来源如何核验",
          "intro": "佛罗里达州指控记录使用佛罗里达州立法机关 Online Sunshine 的官方法条页面。已提交的清单为佛罗里达州目录中的全部 117 条记录保留处理结果；只有来源完整且能够精确对应的记录才会发布。",
          "authorityTitle": "官方依据",
          "authorityBody": "导入程序从 leg.state.fl.us 获取佛罗里达州法条 HTML，核对条款编号和官方标题，保存完整返回文本，记录获取元数据及可用的生效日期证据，并计算 SHA-256 内容哈希。",
          "failClosedTitle": "为什么某项指控可能不可用",
          "failClosedBody": "如果页面不可用、缺少条款锚点或标题、复合指控缺少必需条款，或目录标签没有明确审核过的对应关系，导入程序就会失败即关闭。暂缓记录不会出现在佛罗里达州指控选择、指导、搜索或导出中。刷新失败不会替换之前的当前权威来源。",
          "catalogTitle": "别名与复合记录",
          "catalogBody": "只有在官方标题和每一项必需条款都经过核验时，佛罗里达州标签才可以使用完全对应的别名。复合指控和未遂指控保留分开的条款链接；系统不会从相邻引文推断罪名或等级条款。",
          "reviewTitle": "来源核验不等于律师批准",
          "reviewBody": "核验确认官方发布方、条款、标题、返回文本、获取元数据和哈希。这并不表示律师已经批准构成要件、主观心理状态、罪名等级、刑罚或现行性解释；这些字段仍标记为待律师审查。",
          "linksTitle": "查看相关披露",
          "linksIntro": "您可以将此说明与维护中的来源清单、法条链接披露、法律数据披露以及佛罗里达州官方法条网站进行对照。",
          "officialLink": "佛罗里达州官方法条网站",
          "inventoryLink": "刑事指控来源清单",
          "statuteLink": "法条链接披露",
          "disclaimerLink": "一般法律数据披露",
          "chargeLookupTitle": "查看指控的当前来源追溯信息",
          "chargeLookupBody": "在佛罗里达州指控选择器中，对可选指控打开“查看当前来源详情”，即可查看官方标题、引文、Online Sunshine 链接、获取和现行性日期、来源内容是否可用以及内容哈希。如果当前权威来源不可用，该指控将无法选择，系统也不会显示旧的来源追溯信息。"
        },
        "paSources": {
          "eyebrow": "宾夕法尼亚州指控来源",
          "title": "宾夕法尼亚州指控来源如何核验",
          "intro": "宾夕法尼亚州指控记录使用宾夕法尼亚州议会官方《综合法规》页面。已提交的清单保留目录中的全部 112 条记录，但只有具有完整、精确法条依据的记录才会发布。",
          "authorityTitle": "官方依据",
          "authorityBody": "导入程序从 legis.state.pa.us 获取宾夕法尼亚州《综合法规》，必要时跟随网站的法条框架页面，核对标题和条款，保存完整返回文本，记录获取和现行性证据，并计算 SHA-256 内容哈希。",
          "failClosedTitle": "为什么某项指控可能不可用",
          "failClosedBody": "如果官方页面不可用、缺少条款或标题、复合指控不完整、引文属于联邦法或未合并法规，或目录对应关系存在实质差异，该记录就会被暂缓发布。被暂缓的宾夕法尼亚州记录不会出现在指控选择、指导、搜索或导出中。",
          "catalogTitle": "法定文本与补充材料",
          "catalogBody": "宾夕法尼亚州量刑委员会的材料可以补充罪名等级或刑罚背景，但不能替代宾夕法尼亚州官方罪名法条文本。导入程序不会从相邻条款推断替代项。",
          "reviewTitle": "来源核验不等于律师批准",
          "reviewBody": "核验确认官方发布方、条款、标题、返回文本、获取元数据和哈希。这并不表示律师已经批准构成要件、主观心理状态、罪名等级、刑罚或现行性解释；这些字段仍标记为待律师审查。",
          "linksTitle": "查看相关披露",
          "linksIntro": "您可以将此说明与维护中的来源清单、法条链接披露、法律数据披露以及宾夕法尼亚州议会官方法规进行对照。",
          "officialLink": "宾夕法尼亚州官方条款示例",
          "inventoryLink": "刑事指控来源清单",
          "statuteLink": "法条链接披露",
          "disclaimerLink": "一般法律数据披露",
          "chargeLookupTitle": "查看指控的当前来源追溯信息",
          "chargeLookupBody": "在宾夕法尼亚州指控选择器中，对可选指控打开“查看当前来源详情”，即可查看官方标题、引文、来源链接、获取和现行性日期、来源内容是否可用以及内容哈希。如果当前权威来源不可用，该指控将无法选择，系统也不会显示旧的来源追溯信息。"
        },
        "scSources": {
          "eyebrow": "南卡罗来纳州指控来源",
          "title": "南卡罗来纳州指控来源如何核验",
          "intro": "南卡罗来纳州指控记录使用南卡罗来纳州议会官方《法律汇编》章节页面。已提交的清单保留目录中的全部 128 条记录，但只有具有完整、精确法条依据的记录才会发布。",
          "authorityTitle": "官方依据",
          "authorityBody": "导入程序从 scstatehouse.gov 获取南卡罗来纳州法条，核对条款标记、官方标题、完整返回文本、历史记录证据、所需分款、获取元数据，并计算 SHA-256 内容哈希。",
          "failClosedTitle": "为什么某项指控可能不可用",
          "failClosedBody": "如果官方章节页面不可用、缺少条款或标题、复合指控不完整、目录代码与引文不完全匹配，或目录对应关系存在实质差异，该记录就会被暂缓发布。被暂缓的南卡罗来纳州记录不会出现在指控选择、指导、搜索或导出中。",
          "catalogTitle": "目录标签与别名",
          "catalogBody": "南卡罗来纳州的通俗标签只有在与官方标题完全一致时才会保留。别名必须有针对该指控的书面律师批准；在此之前会被暂缓。联邦概念、《示范刑法典》标签、没有依据的加重条款、推断的条款以及仅有次级来源的引文都会被暂缓。",
          "reviewTitle": "来源核验不等于律师批准",
          "reviewBody": "核验确认官方发布方、条款、标题、完整返回文本、历史记录证据、获取元数据和哈希。这并不表示律师已经批准构成要件、主观心理状态、罪名等级、刑罚或现行性解释；这些字段仍标记为待律师审查。",
          "linksTitle": "查看相关披露",
          "linksIntro": "您可以将此说明与维护中的来源清单、法条链接披露、法律数据披露以及南卡罗来纳州官方《法律汇编》页面进行对照。",
          "officialLink": "南卡罗来纳州官方《法律汇编》",
          "inventoryLink": "刑事指控来源清单",
          "statuteLink": "法条链接披露",
          "disclaimerLink": "一般法律数据披露",
          "chargeLookupTitle": "查看指控的当前来源追溯信息",
          "chargeLookupBody": "在南卡罗来纳州指控选择器中，对可选指控打开“查看当前来源详情”，即可查看官方标题、引文、《法律汇编》链接、获取和现行性日期、来源内容是否可用以及内容哈希。如果当前权威来源不可用，该指控将无法选择，系统也不会显示旧的来源追溯信息。"
        },
        "ilSources": {
          "eyebrow": "伊利诺伊州指控来源",
          "title": "伊利诺伊州指控来源如何核验",
          "intro": "伊利诺伊州指控记录使用伊利诺伊州议会官方《伊利诺伊州汇编法典》静态文件。已提交的清单保留目录中的全部 116 条记录，但只有具有完整、精确法条依据的记录才会发布。",
          "authorityTitle": "官方依据",
          "authorityBody": "导入程序从 ilga.gov 获取精确的《伊利诺伊州汇编法典》条款，核对条款身份和官方标题，保存完整返回文本，记录获取信息和可用的现行性证据，并计算 SHA-256 内容哈希。",
          "failClosedTitle": "为什么某项指控可能不可用",
          "failClosedBody": "如果官方静态文件不可用、缺少条款或标题、缺少必需分款、目录代码不能精确支持所引法条身份，或对应关系存在实质差异，该记录就会被暂缓。被暂缓的伊利诺伊州记录不会出现在指控选择、指导、搜索或导出中。",
          "catalogTitle": "精确身份与别名",
          "catalogBody": "伊利诺伊州标签只有在与官方标题一致时才会保留。别名必须有记录在案、针对具体指控且经律师批准的对应关系；在此之前会被暂缓。不会替换联邦概念、《示范刑法典》标签、未遂、复合记录、推断条款或仅有次级来源的引文。",
          "reviewTitle": "来源核验不等于律师批准",
          "reviewBody": "核验确认官方发布方、章节、法案、条款、标题、完整返回文本、获取元数据和哈希。这并不表示律师已经批准构成要件、主观心理状态、罪名等级、刑罚或现行性解释；这些字段仍标记为待律师审查。",
          "linksTitle": "查看相关披露",
          "linksIntro": "您可以将此说明与维护中的来源清单、法条链接披露、法律数据披露以及伊利诺伊州议会官方资源进行对照。",
          "officialLink": "伊利诺伊州议会《伊利诺伊州汇编法典》",
          "inventoryLink": "刑事指控来源清单",
          "statuteLink": "法条链接披露",
          "disclaimerLink": "一般法律数据披露",
          "chargeLookupTitle": "查看指控的当前来源追溯信息",
          "chargeLookupBody": "在伊利诺伊州指控选择器中，对可选指控打开“查看当前来源详情”，即可查看官方标题、精确 ILCS 引文、来源链接、获取和现行性日期、来源内容是否可用以及内容哈希。如果当前权威来源不可用，该指控将无法选择，系统也不会显示旧的来源追溯信息。"
        },
        "ohSources": {
          "eyebrow": "俄亥俄州指控来源",
          "title": "俄亥俄州指控来源如何核验",
          "intro": "俄亥俄州指控记录使用俄亥俄州立法服务委员会官方 Ohio Revised Code 条款页面。已提交的清单保留目录中的全部 115 条记录，但只有具有完整、精确法条依据的记录才会发布。",
          "authorityTitle": "官方依据",
          "authorityBody": "导入程序从 codes.ohio.gov 获取精确的 Ohio Revised Code 条款，核对条款身份和官方标题，保存完整返回文本，记录生效日期和获取元数据，并计算 SHA-256 内容哈希。",
          "failClosedTitle": "为什么某项指控可能不可用",
          "failClosedBody": "如果官方条款不可用、缺少条款或标题、缺少必需分款、目录代码不能精确支持所引法条，或标签存在实质差异，该记录就会被暂缓。被暂缓的俄亥俄州记录不会出现在指控选择、指导、搜索或导出中。",
          "catalogTitle": "精确身份与别名",
          "catalogBody": "俄亥俄州标签只有在与官方标题一致时才会保留。没有记录在案、针对具体指控且经律师批准的对应关系，不会发布俄亥俄州别名。联邦概念、《示范刑法典》标签、未遂、复合记录、推断条款和仅有次级来源的引文仍会被暂缓。",
          "reviewTitle": "来源核验不等于律师批准",
          "reviewBody": "核验确认官方发布方、条款、标题、完整返回文本、生效日期证据、获取元数据和哈希。这并不表示律师已经批准构成要件、主观心理状态、罪名等级、刑罚或现行性解释；这些字段仍标记为待律师审查。",
          "linksTitle": "查看相关披露",
          "linksIntro": "您可以将此说明与维护中的来源清单、法条链接披露、法律数据披露以及 Ohio Revised Code 官方资源进行对照。",
          "officialLink": "Ohio Revised Code: Ohio Laws",
          "inventoryLink": "刑事指控来源清单",
          "statuteLink": "法条链接披露",
          "disclaimerLink": "一般法律数据披露",
          "chargeLookupTitle": "查看指控的当前来源追溯信息",
          "chargeLookupBody": "在俄亥俄州指控选择器中，对可选指控打开“查看当前来源详情”，即可查看官方标题、精确 Ohio Revised Code 引文、来源链接、获取和生效日期、来源内容是否可用以及内容哈希。如果当前权威来源不可用，该指控将无法选择，系统也不会显示旧的来源追溯信息。"
        },
        "gaSources": {
          "eyebrow": "佐治亚州指控来源",
          "title": "为什么佐治亚州指控目前被暂缓",
          "intro": "佐治亚州清单保留目录中的全部 129 条记录，但目前没有任何记录作为现行权威发布。佐治亚州议会公开 API 只提供法典标题元数据，没有可信匹配所需的完整现行编纂条文文本。",
          "authorityTitle": "官方来源边界",
          "authorityBody": "核查包括佐治亚州议会公开 API 和官方法典访问路径。公开 API 没有稳定的逐条款文本文件，而 Official Code of Georgia Annotated 条款服务需要经过认证的 Lexis 访问。不会用任何次级网站替代官方文本。",
          "failClosedTitle": "为什么每条现行记录都被暂缓",
          "failClosedBody": "在能够核实官方条款的精确身份、匹配标题、完整文本、现行性元数据、当前官方链接和来源追溯信息之前，所有佐治亚州记录都保持不可用。暂缓记录不会出现在指控选择、指导、搜索或导出中。",
          "catalogTitle": "不以次级来源替代",
          "catalogBody": "Justia、OpenLaws、示范陪审团指示、示范刑法典描述、训练数据映射、推断条款、复合记录、联邦概念和占位记录都不会被当作佐治亚州成文法权威。",
          "reviewTitle": "来源限制不是法律结论",
          "reviewBody": "这个边界只表示当前公开来源合同不足以验证目录记录。这不是法律建议，也不判断佐治亚州罪名是否存在或适用；律师应查阅当前官方法典。",
          "linksTitle": "查看相关披露",
          "linksIntro": "现行立法信息请使用佐治亚州议会官方站点。只有在具备所需官方条款证据后，目录才会发布佐治亚州指控。",
          "officialLink": "佐治亚州议会",
          "inventoryLink": "刑事指控来源清单",
          "statuteLink": "法条链接披露",
          "disclaimerLink": "一般法律数据披露",
          "chargeLookupTitle": "查看佐治亚州权威状态",
          "chargeLookupBody": "佐治亚州状态 endpoint 报告已提交清单的边界。由于所有当前佐治亚州记录都被暂缓，指控来源追溯 endpoint 不返回现行权威，而不会暴露旧链接或次级链接。"
        },
          "labels": { "coverage": "覆盖范围 / 数量", "freshness": "更新时间", "sourcePath": "来源路径", "sourceType": "来源类型", "sources": "来源名称", "citations": "引文 / 参考格式", "providerDisclosure": "服务商披露", "limitation": "限制" },
        "sourceTypes": {
          "primaryLegalText": "主要法律文本",
          "secondaryResearch": "次要研究",
          "synthesizedResearch": "综合教育内容",
          "publicDirectory": "公共目录或资源",
          "externalProvider": "外部服务商",
          "mixedResearch": "混合法律研究"
        },
        "confidence": {
          "primary": "已核对主要来源",
          "secondary": "已核对次要来源",
          "synthesized": "综合 / 一般性内容",
          "availability": "链接 / 可用性检查",
          "conditional": "有条件的服务商检查",
          "mixed": "混合证据"
        },
        "confidenceDescription": {
          "primary": "已针对所述记录核对具体政府或主要法律文本。",
          "secondary": "公共研究或专业目录支持这些记录；这不是法律意见。",
          "synthesized": "根据一般法律来源整理的教育或编辑内容；不要将其作为法条引用。",
          "availability": "检查了链接、联系方式或目录记录。这不证明资格或当前运营状态。",
          "conditional": "服务可用时可验证请求；结果取决于服务商、输入和服务状态。",
          "mixed": "数据集的不同部分使用不同证据标准；请阅读限制和证据说明。"
        },
        "coverage": {
          "federalStatutes": "维护集合中有 {{count}} 条联邦法条记录。",
          "charges": "{{count}} 条刑事指控记录；顺序为重罪 / 轻罪 / 违法行为。 加州记录如有多种分类，按所列最严重的类别计数，包括有条件适用的情况；这并不预测个案的指控或刑罚。",
          "explanations": "{{count}} 条指控解释有记录来源；司法辖区覆盖层并不统一。",
          "procedure": "{{count}} 个司法辖区（总数 / 中等可信度记录）。",
          "collateral": "{{count}} 个已存司法辖区记录（附带后果 / 驾照 / 移民 / 登记）。登记数字表示研究记录数量，不代表已核实的指导覆盖范围。",
          "rights": "一般宪法权利摘要；不宣称各州覆盖一致。",
          "expungement": "{{count}} 条司法辖区记录，包括联邦记录。",
          "diversion": "维护记录中的 {{count}} 个项目（总数 / 当前活跃）。",
          "legalAid": "目录中的 {{count}} 条记录（组织 / 司法辖区标签）。",
          "glossary": "{{count}} 个法律术语。",
          "courtServices": "{{count}} 条法院系统记录。",
          "statuteLinks": "{{count}} 个司法辖区 URL 配置。",
          "detention": "设施目录中的 {{count}} 条记录（设施 / 州）。",
          "consulates": "{{count}} 条国家领事联系方式记录。",
          "publicResources": "支持和资源页面使用的公共资源链接；不宣称完整。",
          "juryInstructions": "精选陪审团指示系列和参考；并非所有指控或司法辖区都有。",
          "validation": "记录了三个外部验证或查询服务。",
          "statistics": "列出统计出版物；当前没有启用实时 BJS 数据流。",
          "ai": "记录了一个外部 AI 服务商。"
        },
        "items": {
          "federalStatutes": { "title": "联邦法条", "summary": "用于联邦法律参考的一小组联邦法条起始记录。", "freshness": "来源索引审核于 2026 年 7 月；请检查现行法典。", "limitation": "这不是完整的《美国法典》；链接可用不代表条文适用于特定情况。", "evidence": "记录引用 Cornell Legal Information Institute 文本。这是主要文本路径，不是律师认可。" },
          "charges": { "title": "刑事指控", "summary": "指控目录整理各州、属地、哥伦比亚特区和联邦司法辖区的常见罪名、分类和引文。", "freshness": "数量直接读取维护中的指控导出数据。", "limitation": "目录经过整理且部分为综合内容。部分代码只是内部占位符；引用前请核对现行官方法典。", "evidence": "维护记录有 7,155 条：3,772 条重罪、3,322 条轻罪和 61 条违法行为，覆盖 57 个司法辖区代码。" },
          "explanations": { "title": "指控解释", "summary": "通俗解释将选定的指控模式与术语、等级背景和司法辖区细节联系起来。", "freshness": "来源字段和覆盖层直接读取维护中的导出数据。", "limitation": "60 条基础解释中只有 49 条有记录来源。覆盖层并不统一；其余内容保持为一般解释。", "evidence": "导出数据有 60 条基础解释和 2,818 条司法辖区覆盖记录。有来源仍需核对现行法律。" },
          "procedure": { "title": "程序与期限规则", "summary": "提审、保释、快速审判、电话权利和部分审前期限规则用于案件时间线和指导。", "freshness": "来源索引称司法辖区审查于 2026 年 7 月重新核验。", "limitation": "共有 57 条：52 条高可信度州、特区和联邦记录，以及五条中等可信度属地记录。部分初步听证和证据开示字段为估算。", "evidence": "维护规则区分记录可信度和估算字段。估算不是保证，地方命令也可能适用。" },
          "collateral": { "title": "附带后果", "summary": "州级投票、就业、福利、住房、执照、移民、登记和期限信息。", "freshness": "大多数记录日期为 2026 年 3 月；请核对记录和现行法律。", "limitation": "后果可能取决于罪名、判决、监督、机构规则和此处未表示的事实。", "evidence": "维护数据覆盖 51 个司法辖区键和多个后果类别，可信度混合。" },
          "rights": { "title": "宪法权利", "summary": "关于沉默、律师、搜查和快速审判等权利的一般教育性摘要。", "freshness": "静态编辑内容；不宣称普遍保持最新。", "limitation": "概括性摘要存在例外和州级程序，并非完整的宪法或判例数据库。", "evidence": "页面指向 Congress.gov Constitution 和其他公共法律资料；请在适用司法辖区核实。" },
          "expungement": { "title": "记录清除与救济", "summary": "按司法辖区说明清除、封存、撤销及其他记录救济之间的区别。", "freshness": "每条记录有自己的更新日期；较旧记录需要重新检查。", "limitation": "资格、费用、等待期和表格会变化。列出的规则不是资格判定。", "evidence": "维护数据有 52 条司法辖区记录，并在可用时保存法条来源和日期。" },
          "diversion": { "title": "转介项目", "summary": "用于资源搜索的州级和地方转介或问题解决项目目录。", "freshness": "部分条目已于2026年11月审核。其他记录可能较早。", "limitation": "110 条记录不是完整目录。链接检查不能确认资格、资金、受理、时间或项目仍在运行。", "evidence": "导出数据中 108 条记录目前标为活跃。来源包括 NADCP、NDAA、法院、检察机关和公共机构。" },
          "legalAid": { "title": "法律援助组织", "summary": "公共辩护、移民、民事法律援助和联邦辩护机构的初始目录记录。", "freshness": "数据集标头显示最后更新于 2026 年 3 月；请直接联系组织。", "limitation": "目录记录或可用链接不代表组织会接案、服务特定人员或有接待能力。", "evidence": "维护种子数据有 198 个组织，分布在 55 个司法辖区标签，来源包括 EOIR、LSC 和辩护机构。" },
          "glossary": { "title": "法律术语表", "summary": "产品使用的法律术语的通俗定义。", "freshness": "数量和术语直接读取维护中的术语表。", "limitation": "定义是教育性摘要，可能省略司法辖区特定含义或例外。", "evidence": "维护术语表有 50 个术语，包含可选来源链接和单条日期。" },
          "courtServices": { "title": "法院服务与定位链接", "summary": "官方法院系统网站和定位路径帮助用户寻找地方司法信息。", "freshness": "维护的法院地图标为 2025 年 1 月核验；链接可能变化。", "limitation": "法院主页或定位器不是地方规则数据库，也不能确认期限或服务可用性。", "evidence": "导出数据有 52 条法院系统记录。地方规则和书记官指引需向法院确认。" },
          "statuteLinks": { "title": "法条链接配置", "summary": "用于查找公共法条文本的司法辖区 URL 生成和引用路径。", "freshness": "链接配置由检查脚本审核；请查看当前页面。", "limitation": "URL 响应只是可用性信号，不是实体核验。镜像和重定向可能不是当前官方来源。", "evidence": "维护配置覆盖 52 个司法辖区键，并按辖区记录官方或次要路径。" },
          "detention": { "title": "拘留设施", "summary": "用于拘留资源搜索的公共联系方式和设施信息。", "freshness": "目录可能随时变化；请联系设施或机构。", "limitation": "列出设施不证明某人在此拘留，也不证明探视或联系方式当前有效。", "evidence": "维护数据列出 29 个设施，分布于 13 个州，使用 ICE 和 FOIA 相关公共研究。" },
          "consulates": { "title": "领事馆联系方式", "summary": "用于家庭准备和紧急资源流程的国家级领事联系方式。", "freshness": "联系方式可能变化；致电前请使用该国官方来源。", "limitation": "联系方式不保证紧急响应、法律代理或特定案件援助。", "evidence": "维护数据有 20 个国家记录，包含网站和主要领事馆联系方式。" },
          "publicResources": { "title": "其他公共资源", "summary": "211、HUD、EEOC、重返社会和社区支持组织等全国性资源链接。", "freshness": "链接定期而非持续检查。", "limitation": "这是精选集合，不是完整目录；地理范围、资格和可用性各不相同。", "evidence": "内部来源索引说明组织及其用途。链接检查不验证服务质量或资格。" },
          "juryInstructions": { "title": "陪审团指示参考", "summary": "与指控记录关联的精选指示系列名称、编号和公共文件路径。", "freshness": "覆盖范围有选择性，应向发布法院核对。", "limitation": "部分系列需要付费，并非所有指控或司法辖区都有指示参考。", "evidence": "覆盖层包含精选参考；编号不证明当前指示文字相同。" },
          "validation": { "title": "外部验证服务", "summary": "可选服务用于支持引文、判例、法条和市政条例检查。", "freshness": "服务商可用性和响应会在请求时变化。", "limitation": "有条件的验证不保证法律准确性。服务覆盖、认证、速率限制和查询质量都会影响结果。", "evidence": "记录的服务包括 CourtListener、OpenLaws 和 LOCUS-v1。LOCUS 只作为地方条例指控的补充来源。" },
          "statistics": { "title": "内容中引用的统计数据", "summary": "教育和支持内容使用的公共统计参考，与法律规则数据集分开。", "freshness": "即使出版物仍可访问，统计数据也可能过时；引用的版本很重要。", "limitation": "BJS 分析和实时犯罪统计 API 不是当前启用的产品数据源。历史统计不能预测个人案件。", "evidence": "来源包括美国量刑委员会 2024 财政年度 Sourcebook，以及 BJS 关于大城市县重罪被告和审前拘留的研究；请查看每份出版物的范围和日期。" },
          "ai": { "title": "AI 指导服务商", "summary": "披露用于案件指导、摘要和文书辅助的外部服务商。", "freshness": "服务商和模型细节可能变化；请查看当前产品披露。", "limitation": "AI 输出可能不完整、是估算、翻译错误或不正确。它不是律师、法律建议或引用来源的替代品。", "evidence": "服务商：Anthropic Claude Sonnet 4 (claude-sonnet-4-6) API。AI 处理前，OpenDefender 会尝试遮盖电话号码、电子邮箱地址和社会安全号码等常见身份信息。姓名、案号和其他可识别个人身份的细节仍可能保留。API 提示不会用于训练模型；Anthropic 通常会在 30 天内删除 API 数据，但出于安全或法律要求可能会保留更久。OpenDefender 将案件和反馈记录暂时保存在服务器内存中，通常在 6 小时内或重启时过期。此服务不受律师-客户保密特权保护。" }
        }
      }
    },
    "publicDefenderSearch": {
      "title": "查找公设辩护人办公室",
      "inputLabel": "输入邮政编码",
      "inputPlaceholder": "输入5位邮政编码",
      "searchButton": "搜索",
      "searching": "搜索中...",
      "noResults": "50英里内未找到公设辩护人办公室。请尝试其他邮政编码或联系当地法院获取信息。",
      "error": "请输入有效的5位邮政编码",
      "errorGeneral": "无法搜索办公室。请重试或联系当地法院获取信息。",
      "county": "县",
      "milesAway": "英里",
      "address": "地址",
      "phone": "电话",
      "email": "邮箱",
      "hours": "工作时间",
      "services": "服务",
      "directions": "路线"
    },
    "legalAidSearch": {
      "title": "查找法律援助组织",
      "inputLabel": "输入邮政编码",
      "inputPlaceholder": "输入5位邮政编码",
      "searchButton": "搜索",
      "searching": "搜索中...",
      "noResults": "100英里内未找到法律援助组织。请尝试其他邮政编码或联系你所在州的律师协会。",
      "error": "请输入有效的5位邮政编码",
      "errorGeneral": "无法搜索组织。请重试或联系当地律师协会。",
      "servicesOffered": "提供的服务",
      "alertMessage": "这些组织专注于刑事司法和移民法律援助。符合条件的人通常可以获得免费或低价服务。",
      "resultsFound": "在你附近找到了{{count}}个组织{{plural}}"
    },
    "searchResults": {
      "foundOffices": "在你附近找到了{{count}}个办公室{{plural}}"
    }
  },
  "disclosure": {
    "label": "重要法律信息",
    "summary": "OpenDefender 提供来自公共法律来源、精选数据集以及部分 AI 生成文字的一般教育信息，并非法律建议。信息可能不完整、属于估算或已过时。请向律师或官方来源核实重要细节、截止日期和引证。"
  },
  "footer": {
    "tagline": "通过AI驱动的法律指导和资源，扩大司法公正的覆盖面。",
    "legalResources": "法律资源",
    "knowYourRights": "了解你的权利",
    "courtProcedures": "法庭程序",
    "legalGlossary": "法律术语表",
    "recordExpungement": "犯罪记录消除",
    "friendsFamily": "亲友帮助指南",
    "courtRecords": "查找法院记录",
    "getHelp": "获取帮助",
    "getCaseGuidance": "获取案件指导",
    "immigrationEnforcement": "移民执法",
    "diversionPrograms": "转处计划",
    "findLocalCourts": "查找当地法院",
    "findPublicDefender": "查找公设辩护人",
    "legalAidOrgs": "法律援助组织",
    "about": "关于",
    "ourMission": "我们的使命",
    "developmentRoadmap": "开发路线图",
    "privacyPolicy": "隐私政策",
    "noticeDisclaimers": "通知与免责声明",
    "rightToCounsel": "获得律师的权利",
    "forDevelopers": "开发者资源",
    "viewOnGithub": "在 GitHub 上查看",
    "viewOnX": "在 X 上关注",
    "privacyFirst": "隐私优先",
    "copyright": "© 2026 OpenDefender。不能替代专业法律建议。",
    "legalDisclaimer": "仅为一般性法律信息——不能替代专业法律建议。如有疑问，请就您的具体情况咨询合格律师。"
  },
  "directory": {
    "hero": {
      "title": "网站目录",
      "subtitle": "OpenDefender的每个页面，按您的需求分类整理。"
    }
  },
  "beta": {
    "label": "Beta",
    "messageFull": "我们的指导经过仔细研究，但我们仍在根据用户反馈改进功能。",
    "messageShort": "我们仍在根据反馈改进功能。"
  },
  "common": {
    "close": "关闭",
    "cancel": "取消",
    "submit": "提交",
    "search": "搜索",
    "loading": "加载中...",
    "error": "错误",
    "success": "成功",
    "email": "邮箱",
    "phone": "电话",
    "address": "地址",
    "name": "姓名",
    "description": "描述",
    "learnMore": "了解更多",
    "getStarted": "开始使用",
    "back": "返回",
    "next": "下一步",
    "save": "保存",
    "important": "重要",
    "privacyFirst": "隐私优先",
    "backToHome": "返回首页",
    "skipToContent": "跳转到主要内容"
  },
  "support": {
    "title": "支持资源",
    "subtitle": "案件期间生活挑战的实用帮助",
    "description": "面对法律挑战会影响你生活的方方面面。这些资源可以帮助你处理日常事务，让你专注于案件。",
    "viewResources": "查看资源",
    "availableNow": "现已提供",
    "comingSoon": "即将推出",
    "groups": {
      "dailyLife": "日常生活",
      "legalCourt": "法律与法庭",
      "health": "健康与身心健康"
    },
    "backToSupport": "返回支持资源",
    "startHere": "从这里开始",
    "nextStep": "从第一步开始",
    "practicalSteps": "实用步骤",
    "helpfulResources": "有用资源",
    "pageSections": "本页内容",
    "topicDirectory": "浏览支持主题",
    "partners": "社区合作伙伴",
    "faqs": "常见问题",
    "startHereCard": {
      "heading": "不知道从哪里开始？",
      "callout": "拨打或发短信至 211",
      "calloutDesc": "211 为您连接住房、食物、医疗保健和福利等本地服务——免费、全天候、覆盖全国。这是找到您附近可用资源的最快方式。",
      "eligibilityNote": "部分项目会询问未决案件或过往定罪情况。致电咨询是值得的——许多项目实际上比工作人员最初所说的更灵活。"
    },
    "screenerCallout": {
      "heading": "刚刚被捕或最近被指控？",
      "body": "立即查看哪些方面面临风险——住房、工作、福利、家庭——并在第一次出庭日期前获取个性化的下一步行动清单。"
    },
    "relatedResources": "相关资源",
    "visitWebsite": "访问网站",
    "free": "免费",
    "resourceType": {
      "national": "全国性",
      "state": "州级",
      "local": "本地",
      "online": "线上"
    },
    "priority": {
      "high": "优先",
      "medium": "有帮助",
      "low": "可选"
    },
    "faq": {
      "title": "常见问题"
    },
    "tips": {
      "title": "实用建议"
    },
    "note": {
      "title": "注意：",
      "content": "这些资源仅供一般参考，不构成法律建议。每种情况各不相同。如有具体问题，请咨询持牌律师。"
    },
    "disclaimer": "本信息仅供一般教育目的，不构成法律、财务、医疗或专业建议。所列资源为第三方组织，与OpenDefender无关。我们不保证外部资源的准确性或可用性。请务必核实信息并就你的具体情况咨询相关专业人士。",
    "relatedLinks": {
      "employment": "就业支持",
      "finances": "财务帮助",
      "courtLogistics": "法庭事务",
      "mentalHealth": "心理健康与治疗",
      "process": "刑事流程",
      "rights": "你的权利",
      "courtLocator": "查找法院",
      "publicDefender": "查找法律援助",
      "familyFriends": "给家人和朋友",
      "transportation": "交通帮助",
      "childcare": "儿童照顾支持",
      "housing": "住房帮助",
      "familyCare": "家庭照顾支持",
      "reputation": "声誉与记录",
      "recordClearing": "犯罪记录清除评估工具"
    },
    "employment": {
      "overview": "面临刑事指控可能会对你的工作产生不确定性。了解你的权利并提前规划，可以帮助你在专注于案件的同时保护自己的就业。",
      "actions": {
        "knowRights": {
          "title": "了解你的工作权利",
          "description": "在大多数州，雇主不能因为你被逮捕而自动解雇你（逮捕不等于定罪）。但各公司政策不同。请查阅你的劳动合同和公司手册。",
          "timeframe": "本周"
        },
        "reviewPolicy": {
          "title": "查阅公司政策",
          "description": "查找关于背景调查、缺勤及雇主如何处理未决指控的政策。人事部门可以提供这些信息，无需你披露细节。",
          "timeframe": "本周"
        },
        "document": {
          "title": "记录所有事项",
          "description": "保存所有工作相关的通讯记录、绩效评估和出勤记录。如果日后出现问题，这些记录可以保护你。"
        },
        "planAbsence": {
          "title": "为法庭缺席做计划",
          "description": "你可能需要请假出庭。考虑使用带薪假、申请无薪假，或尽可能与律师配合安排听证时间。"
        }
      },
      "resources": {
        "eeoc": {
          "description": "负责执行工作场所歧视法律的联邦机构。如果你遭遇就业歧视，可获取权利方面的指导。"
        },
        "nelp": {
          "description": "倡导创造优质就业机会和改善就业标准的政策，尤其关注低薪工人。"
        },
        "workplaceFairness": {
          "description": "提供免费的就业权利信息，包括不当解雇、歧视和假期政策。"
        },
        "legalAidWork": {
          "description": "就就业问题提供免费法律援助，包括不当解雇和工作场所歧视。"
        },
        "careerOneStop": {
          "description": "美国劳工部资源，提供求职、培训和职业发展支持，适合需要重新就业的人。"
        },
        "jobCenters": {
          "description": "免费本地服务，包括求职协助、简历帮助和培训项目连接。"
        }
      },
      "faq": {
        "q1": {
          "question": "我可以因为被逮捕而被解雇吗？",
          "answer": "取决于你所在的州和雇主。大多数州实行'随意雇佣'制度，雇主可以因多种原因解雇员工。但某些州有法律保护员工不受基于逮捕记录（而非定罪）歧视的影响。公共部门职位通常有更多保护。请查阅你所在州的法律和劳动合同。"
        },
        "q2": {
          "question": "我必须告诉雇主我的案件吗？",
          "answer": "一般来说，你没有义务主动透露未决指控，除非你的劳动合同或公司政策明确要求。但如果在求职申请或人事询问时被直接问到，撒谎可能成为解雇的理由。如不确定，请咨询律师。"
        },
        "q3": {
          "question": "如果我的工作需要背景调查怎么办？",
          "answer": "许多雇主会进行背景调查。逮捕记录（非定罪）不一定出现在所有调查中，部分州限制雇主可考虑的内容。如果你的案件被撤销或你被宣告无罪，你可能可以申请封存记录。律师可以就你的具体情况提供建议。"
        },
        "q4": {
          "question": "我可以请假出庭吗？",
          "answer": "许多州有法律保护被传唤担任陪审员或证人的员工。部分州也保护被告。请查阅你所在州的法律，考虑使用带薪假、家庭和医疗假（如适用）或与雇主协商。"
        }
      },
      "tips": {
        "tip1": "不要与同事讨论案件细节——保持专业的对话",
        "tip2": "保存案件发生前的绩效评估和正面反馈副本",
        "tip3": "如果你在求职，研究你所在州的'禁止询问犯罪记录'法律，了解雇主何时可以询问犯罪历史",
        "tip4": "如果你认为自己在工作中受到不公平对待，考虑咨询就业律师"
      },
      "courtTimeOff": {
        "sectionTitle": "法庭请假模板",
        "sectionDescription": "使用这些现成模板向工作单位申请出庭假期。复制并根据你的情况进行修改。",
        "tipLabel": "建议",
        "copyButton": "复制到剪贴板",
        "copied": "已复制！",
        "printButton": "打印",
        "personalizeNote": "发送前，请将[括号内]的文字替换为你自己的信息。",
        "emailTemplates": {
          "title": "邮件模板",
          "formal": {
            "label": "致经理/人事部门的正式邮件",
            "subject": "Subject: Request for Time Off — Court Appearance on [Date]",
            "body": "Dear [Manager's Name / HR Department],\n\nI am writing to request time off on [date(s)] due to a required court appearance. I anticipate being unavailable from [start time] to [end time].\n\nI understand this may affect my regular duties and am happy to:\n• Complete any urgent tasks before my absence\n• Arrange coverage with a colleague\n• Make up the time on [alternative date/time]\n\nPlease let me know what documentation you may need. I can provide a court notice or summons if required.\n\nThank you for your understanding. I am committed to minimizing any disruption to the team.\n\nSincerely,\n[Your Name]\n[Your Position]\n[Date]"
          },
          "brief": {
            "label": "致直属上司的简短邮件",
            "subject": "Subject: Time Off Needed — [Date]",
            "body": "Hi [Supervisor's Name],\n\nI need to request [the day off / a few hours off] on [date] for a personal legal matter that requires my presence at the courthouse.\n\nI plan to [arrive late / leave early / be out all day] and will make sure my work is covered. I can [come in early the next day / stay late / work remotely] to make up the time.\n\nPlease let me know if you need anything from me ahead of time.\n\nThank you,\n[Your Name]"
          },
          "multipleDate": {
            "label": "多次出庭请假申请",
            "subject": "Subject: Upcoming Scheduled Absences — Court Obligations",
            "body": "Dear [Manager's Name / HR Department],\n\nI am writing to let you know about several upcoming dates when I will need time off for required court appearances:\n\n• [Date 1] — [estimated time away, e.g., full day or morning only]\n• [Date 2] — [estimated time away]\n• [Date 3] — [estimated time away]\n\nThese dates are set by the court and I am unable to reschedule them. I want to plan ahead so my responsibilities are covered:\n\n• I will complete any urgent assignments before each absence\n• I can coordinate with [colleague's name] for coverage\n• I am available to make up time as needed\n\nPlease let me know what documentation or advance notice you require. I appreciate your flexibility and will keep you updated if any dates change.\n\nSincerely,\n[Your Name]\n[Your Position]"
          }
        },
        "callScripts": {
          "title": "电话沟通脚本",
          "description": "如果你更倾向于打电话而非发邮件，以下脚本可以引导你的对话。",
          "manager": {
            "label": "致电经理",
            "script": "Hi [Manager's Name], this is [Your Name]. Do you have a minute to talk?\n\nI need to let you know that I have a required court appearance on [date] and will need [the day off / time off from ___ to ___].\n\nI wanted to give you as much notice as possible so we can plan for coverage. I can [finish my current tasks early / ask a coworker to cover / make up the hours].\n\nIs there a form I need to fill out or anything you need from me?\n\nThank you for understanding. I'll keep you posted if anything changes."
          },
          "hr": {
            "label": "致电人事部门",
            "script": "Hello, my name is [Your Name] from [department]. I'm calling because I need to request time off for a court appearance on [date].\n\nCould you let me know:\n• What is the process for requesting this type of leave?\n• Do I need to submit any documentation, like a court notice?\n• Will this be taken from my PTO, or is there a separate policy for court appearances?\n\nI appreciate your help. Could you also email me any forms I need to fill out? My email is [your email]."
          },
          "tips": {
            "label": "通话建议",
            "items": {
              "tip1": "保持简短——你不需要分享案件细节",
              "tip2": "专注于实际事务：你何时不在及如何处理工作",
              "tip3": "询问假期政策——你可能受到州法律保护",
              "tip4": "记下对方告诉你的内容，并以书面形式跟进",
              "tip5": "保持冷静和专业——这是正常的工作场所请求"
            }
          }
        },
        "legalRights": {
          "title": "了解你的权利",
          "description": "许多州有法律保护需要请假出庭的员工。以下是需要了解的关键内容：",
          "rights": {
            "r1": "大多数州要求雇主为陪审义务和证人传票提供假期——查阅你的州是否也保护被告",
            "r2": "雇主一般不能因你响应法庭命令或传票而解雇你",
            "r3": "部分州要求雇主为出庭提供带薪假",
            "r4": "如果雇主因你出庭而打击报复你，记录所有情况并联系就业律师",
            "r5": "你可以请律师尽可能根据你的工作安排来安排听证时间"
          }
        }
      }
    },
    "finances": {
      "navigation": {
        "quick-actions": "快速操作",
        "benefits": "福利",
        "court-fees": "法庭费用",
        "resources": "资源",
        "faqs": "常见问题与建议"
      },
      "overview": "法律案件可能通过律师费、罚款、误工损失等多种方式给财务带来压力。了解管理这些费用的方案，可以减轻压力，帮助你专注于案件。",
      "nextStep": "从快速操作开始",
      "actions": {
        "assessCosts": {
          "title": "评估潜在费用",
          "description": "常见费用包括保释金/担保金、律师费、法庭费、罚款、缓刑费用和误工损失。列清单有助于规划和确定优先次序。",
          "timeframe": "本周"
        },
        "explorePD": {
          "title": "了解公设辩护人或法律援助",
          "description": "如果您请不起律师，法院可能会免费为您指派公设辩护人。您需要在第一次出庭时向法官提出申请——不是直接联系公设辩护人办公室。收入上限因辖区而异。",
          "timeframe": "立即"
        },
        "feeWaiver": {
          "title": "申请费用豁免",
          "description": "许多法院对立案费、罚款和其他费用提供豁免，前提是你能证明经济困难。向法院书记官索取豁免申请表格。"
        },
        "paymentPlan": {
          "title": "申请分期付款计划",
          "description": "法院通常允许对罚款和费用制定分期付款计划。这可以使费用更易于承担，并帮助你避免因未付款而产生额外罚款。"
        },
        "emergencyAid": {
          "title": "了解紧急援助",
          "description": "当地非营利组织、教会和社区组织可能在你处理法律问题期间提供租金、水电费或食物的紧急援助。"
        },
        "incomeLoss": {
          "title": "为潜在收入损失做计划",
          "description": "如果你可能失去工作时间，了解失业救济金、伤残救济金（如适用）或援助计划，以帮助填补收入缺口。"
        }
      },
      "resources": {
        "findLaw": {
          "description": "按州和执业领域整理的当地免费及低价法律援助机构目录。"
        },
        "lawHelp": {
          "description": "按州整理的法律援助组织目录，为低收入人群提供免费法律援助。"
        },
        "benefits": {
          "description": "美国政府官方工具，用于查询联邦、州和地方福利项目的资格，包括食物援助、医疗保健和住房。"
        },
        "unitedWay": {
          "description": "拨打或发短信至211，连接当地食物、水电费、房租援助及其他基本需求资源。"
        },
        "modestMeans": {
          "description": "州律师协会项目，将中等收入客户与提供优惠收费服务的律师联系起来。"
        },
        "cfpb": {
          "description": "联邦机构，提供管理债务、了解信用及应对债务催收的工具和指南。"
        }
      },
      "faq": {
        "q1": {
          "question": "我如何知道自己是否有资格获得公设辩护人？",
          "answer": "资格依据收入和资产确定。没有统一的全国标准——各州和法院的标准不同，通常在联邦贫困线的125%至250%之间。法院会在你第一次出庭时询问你的财务状况。请准备好工资单、纳税申报表或福利证明。如有疑问，请申请——法院会对每个人单独判定资格。"
        },
        "q2": {
          "question": "如果我无法支付罚款或费用怎么办？",
          "answer": "法院不能仅仅因为你无力支付而将你监禁。如果你确实无力支付，申请费用豁免、分期付款计划或社区服务替代方案。记录你的经济困难并携带证明出庭。"
        },
        "q3": {
          "question": "法律费用会影响我的信用评分吗？",
          "answer": "发送至催收机构的法庭罚款和费用可能影响你的信用。部分辖区正在改变这一做法。如果你有困难，在账户进入催收之前申请分期付款计划。"
        },
        "q4": {
          "question": "是否有帮助支付保释金的项目？",
          "answer": "是的，许多地区存在保释基金和社区保释组织。部分为无力缴纳保释金的人提供援助。搜索'bail fund'加上你所在城市或州，即可找到当地资源。"
        }
      },
      "tips": {
        "tip1": "保留所有案件相关付款的收据和文件",
        "tip2": "不要向掠夺性放贷机构借款或承担高利率债务——先探索所有其他选择",
        "tip3": "如果收到无力支付的账单，立即联系法院，而不是置之不理",
        "tip4": "询问律师关于消除记录的选项，这可能有助于未来的就业和住房"
      },
      "benefits": {
        "sectionTitle": "被捕后您的福利会发生什么",
        "sectionSubtitle": "监禁、定罪或家庭变动对各项福利的影响不同。请分别查询。",
        "snap": {
          "name": "SNAP（食品援助）",
          "what": "被羁押且大部分膳食由机构提供的人通常不能领取 SNAP。其他符合条件的家庭成员仍可领取。",
          "action": "按州要求报告家庭变动。获释后请询问应更新家庭档案还是重新申请。"
        },
        "medicaid": {
          "name": "Medicaid（医疗补助）",
          "what": "监禁本身不会终止 Medicaid 资格。羁押期间可支付的服务有限，但存在例外。",
          "action": "获释前后请联系州 Medicaid 办事处确认参保状态，恢复就医。"
        },
        "tanf": {
          "name": "TANF（现金援助）",
          "what": "联邦法律禁止特定毒品重罪定罪人员终身领取TANF，但许多州已选择不执行此禁令。您的资格取决于您所在的州和定罪性质。",
          "action": "拨打211或联系当地社会服务部门确认您所在州的规定。未经核实不要假设自己不符合资格。"
        },
        "socialSecurity": {
          "name": "社会保障、SSI和SSDI",
          "what": "羁押（包括候审）满整个日历月，该月 SSI 停付。连续暂停12个月后通常须重新申请。定罪后连续监禁超过30天，SSDI 会停付；符合资格的家属可继续领取自己的福利。",
          "action": "在释放前或释放后立即通知当地社会保障局办公室。携带您的释放文件。恢复可能需要几周时间，请尽早开始。"
        },
        "banking": {
          "name": "银行账户使用",
          "what": "如果您失去了银行账户的使用权，或从未有过账户，大多数情况下福利和工资的直接存款都需要银行账户。",
          "action": "社区信用合作社和许多银行为有过往财务问题的人提供'第二次机会'支票账户。拨打211寻找您附近的机构。"
        }
      },
      "courtFees": {
        "sectionTitle": "法庭费用与罚款",
        "stateSelector": {
          "label": "查询你所在州的费用",
          "placeholder": "选择州",
          "disclaimer": "以下仅为一般范围。请联系法院书记官了解适用于你案件的确切金额。"
        },
        "types": {
          "filing": {
            "title": "法庭立案费",
            "description": "在案件立案或向法庭提交文件时收取。适用于提审及各类听证会。",
            "note": "典型范围：30至435美元，取决于指控类型和法庭级别。"
          },
          "probation": {
            "title": "缓刑监管费",
            "description": "缓刑期间每月收取的费用，用于支付监管成本。部分州已为低收入人群取消这些费用。",
            "note": "典型范围：每月10至150美元，因州而异（44个州收取监督费）。部分州已为低收入人士免除此费用。（来源：罚款与费用司法中心，2022年）"
          },
          "publicDefender": {
            "title": "公设辩护人费用",
            "description": "部分州收取公设辩护人服务的申请费或共付额。不能仅因无法支付此费用而拒绝提供公设辩护人。",
            "note": "范围：0至250美元，取决于州和案件结果。"
          },
          "restitution": {
            "title": "赔偿金",
            "description": "法院命令向受害者支付的赔偿金，以补偿其损失。在量刑时确定——与其他费用不同，不能豁免，但可制定付款计划。",
            "note": "金额不定——由法官根据受害者的记录损失确定。"
          },
          "labFees": {
            "title": "犯罪实验室及处理费",
            "description": "DNA采集、毒品检测、登记及其他执法处理的费用。通常自动添加。",
            "note": "典型范围：每次测试或程序25至200美元。"
          },
          "surcharges": {
            "title": "罚款与附加费",
            "description": "法院征收法规规定的基本罚款，加上强制性州和县附加费（罚款评估），可能使基本罚款大幅增加。",
            "note": "在某些州，附加费在基本罚款金额上再增加150至300%。"
          }
        },
        "waiver": {
          "title": "申请费用豁免",
          "description": "如果你确实无力支付，法院必须减免费用。你必须主动申请——这很少是自动的。",
          "steps": [
            "向法院书记官索取费用豁免申请表。可能称为贫困申请或经济困难豁免。",
            "收集收入证明：近期工资单、纳税申报表或显示福利（SNAP、SSI、医疗补助等）的信件。",
            "在第一次听证会时或之前提交表格——越早越好。",
            "各州费用豁免门槛不同——通常为联邦贫困线的125–200%，但部分法院使用更高标准。如有疑问，申请并说明情况。"
          ]
        },
        "paymentPlan": {
          "title": "制定分期付款计划",
          "description": "大多数法院允许分期付款计划——但你需要主动申请，通常在量刑时提出。",
          "tips": [
            "在量刑时、离开法庭之前申请分期付款计划。",
            "带上一份基本预算，显示你每月实际可以支付的金额。",
            "以书面形式获取付款时间表并保留副本。",
            "如果错过付款，立即联系法院——不要等到逮捕令被签发。",
            "如果你的财务状况发生变化，通常可以申请修改计划。"
          ]
        }
      }
    },
    "courtLogistics": {
      "overview": "了解出庭当天会发生什么，可以帮助减轻焦虑并确保你给人留下良好印象。以下是应对法庭出庭的实用指南。",
      "actions": {
        "findCourt": {
          "title": "找到法院位置",
          "description": "核实确切地址和建筑。许多地区有多个法院。查阅你的文件或致电书记官办公室确认。",
          "timeframe": "提前数日"
        },
        "checkDate": {
          "title": "确认出庭日期和时间",
          "description": "再次核实你的日期、时间和法庭编号。提前30至45分钟到达，留出停车、安检和找法庭的时间。",
          "timeframe": "提前一周"
        },
        "planArrival": {
          "title": "规划抵达方式",
          "description": "研究停车选项、公共交通路线和交通状况。计划提早到达——迟到可能导致法院签发逮捕令。"
        },
        "dressCode": {
          "title": "着装得体",
          "description": "穿着整洁、保守的服装。商务休闲装合适。避免短裤、背心、人字拖、帽子或有冒犯性内容的服装。"
        },
        "whatToBring": {
          "title": "了解该带什么（和不该带什么）",
          "description": "携带你的身份证件、法庭文件和笔记本。武器、大包和禁止物品留在家中。大多数法庭禁止携带手机。"
        },
        "whatToExpect": {
          "title": "了解流程",
          "description": "到达时向法院书记官报到。案件可能不按顺序审理。保持耐心，保持安静，法官进场时站立。"
        }
      },
      "resources": {
        "courtLocator": {
          "description": "我们的工具，用于查找你附近的州和联邦法院，包括地址、工作时间和联系信息。"
        },
        "usCourts": {
          "description": "联邦法院官方网站目录，包含当地规则、表格和联系信息。"
        },
        "ncsc": {
          "description": "州法院系统信息，包括自助资源和法庭流程指南。"
        },
        "selfHelp": {
          "description": "许多法院有自助中心，工作人员可以回答程序问题（但不能提供法律建议）。"
        }
      },
      "faq": {
        "q1": {
          "question": "如果我出庭迟到会怎样？",
          "answer": "出庭迟到很严重。法官可能签发逮捕令、撤销保释或在你缺席的情况下继续审理。如果因紧急情况迟到，立即致电法院书记官。如可能，请人代为出庭说明情况。"
        },
        "q2": {
          "question": "我可以带手机去法院吗？",
          "answer": "大多数法院允许在建筑内携带手机，但要求在法庭内静音或关机。部分法院完全禁止手机。出发前查阅你所在法院的规定。在法庭内绝对不要使用手机。"
        },
        "q3": {
          "question": "我应该对法官说什么？",
          "answer": "称呼法官为'法官大人'。说话清晰、礼貌。直接回答问题，不要主动提供额外信息。如果你不理解某事，请说明。你的律师会指导你该说什么。"
        },
        "q4": {
          "question": "家人可以去旁听吗？",
          "answer": "大多数法庭程序对公众开放，家人可以旁听。有支持者在场可能有帮助，法官也可能对此持正面看法。他们应遵守同样的着装规范和行为规则。"
        },
        "q5": {
          "question": "如果我需要翻译怎么办？",
          "answer": "在刑事案件中，法院通常为有需要的人免费提供口译服务；其他程序的规则有所不同。法院书记员办公室或语言服务办公室可说明口译申请及时间要求。服务供应和程序取决于法院系统及程序类型。本页语言协助部分提供联系方式和申请资源。"
        }
      },
      "tips": {
        "tip1": "在出庭日之前提前驾车或乘坐公共交通去法院试一次",
        "tip2": "带上可以阅读的东西——在你的案件被叫到之前，你可能要等候数小时",
        "tip3": "出发前吃东西——一旦程序开始，你可能无法离开法庭",
        "tip4": "进入法庭前完全关闭手机，不仅仅是静音",
        "tip5": "如果感到不知所措，可以请求法官给你片刻时间平复情绪"
      },
      "reminders": {
        "sectionTitle": "法庭日期提醒",
        "sectionSubtitle": "错过法庭日期通常是后勤问题，而非故意为之。简单的提醒可以产生显著的差异。",
        "researchNote": "纽约大学、哈佛大学和斯坦福大学的研究发现，向公设辩护人客户发送短信提醒显著减少了逮捕令和审前羁押。The Bail Project为客户提供提醒和交通援助，报告显示92%的客户按时出庭。",
        "servicesTitle": "可用的提醒服务",
        "bailProject": {
          "name": "The Bail Project",
          "desc": "在18个以上城市运营，提供法庭日期提醒和交通援助。查看其网站了解您附近的当地分支机构。",
          "url": "https://bailproject.org/"
        },
        "stateCourts": {
          "name": "州法院门户",
          "desc": "大多数州法院系统提供在线案件查询和可选择的短信提醒。搜索您的州名加上'法院案件查询'以找到您所在州的门户。"
        },
        "pdOffice": {
          "name": "您的公设辩护人办公室",
          "desc": "在第一次会面时询问办公室是否发送预约提醒。许多办公室都会这样做。"
        },
        "selfHelpTitle": "有效的简单步骤",
        "selfHelpItems": [
          "在法庭日期前1周、前2天和当天早上设置手机日历提醒",
          "请一位可信赖的朋友或家人也提醒您",
          "在家里的实体日历上写下日期",
          "在日期旁边记下您的案件编号、法庭和法官姓名"
        ],
        "guideLabel": "完整法庭日期追踪指南",
        "guideDesc": "关于如何书面确认法庭日期、设置提醒、寻找交通以及错过日期后该怎么办的完整指南。"
      },
      "requirements": {
        "sectionTitle": "可能对您的要求",
        "sectionSubtitle": "法官通常会为保释、转介或判决附加条件。以下内容说明如何正确满足这些条件——选择错误的项目是一个常见且代价高昂的错误。",
        "courtOrdered": {
          "title": "法院命令参加的项目",
          "context": "法官可能要求您作为保释、转介或判决条件完成某项目——如酒驾教育、愤怒管理、家庭暴力干预、育儿课程等。关键细节：该项目必须经过法院批准。完成未获批准的项目不满足要求。",
          "verifyTitle": "如何核实项目是否获批",
          "verifySteps": [
            "致电法院书记员办公室，明确询问：[项目名称]是否已获本院批准用于[您的指控类型]？如有可能，请以书面形式获取答复。",
            "请您的律师或公设辩护人在您报名前确认——这是他们可以迅速完成的核实工作。",
            "不要仅凭项目本身声称已获法院批准就信以为真。请直接向法院核实。"
          ],
          "enrollTitle": "报名时需要询问的问题",
          "enrollQuestions": [
            "目前是否还在招收新学员？",
            "费用是多少？是否提供滑动收费或费用豁免？",
            "如何向法院记录和报告完成情况？",
            "如果缺课会怎么样？"
          ],
          "completionTitle": "完成项目后",
          "completionNote": "大多数项目会颁发结业证书。您的律师通常会将其提交给法院——请向他们确认已完成提交。自己也保留一份副本。"
        },
        "communityService": {
          "title": "社区服务",
          "context": "社区服务时数是转介项目、认罪协议和判决中的常见要求。在不符合资格的机构完成的时数不计入您的要求。",
          "findTitle": "如何寻找符合资格的项目",
          "findSteps": [
            "请向您的缓刑官或法院书记员索取您所在地区法院批准机构的名单。",
            "您的公设辩护人或律师也可以申请获取此名单。",
            "如果您自行找到某机构，请在开始前向法院或律师确认其资格。"
          ],
          "docsTitle": "所需文件",
          "docsNote": "大多数法院要求提供机构在其信头纸上出具的签名信函，确认完成日期、时数和工作类型。请在最后一天离开前索取此信——事后索取会困难得多。",
          "turnedAwayNote": "如果某机构因您的案件或记录无法接受您，请询问他们是否了解其他可以接受您的项目。许多社区服务机构都有服务法院指派参与者的经验。"
        },
        "propertyRetrieval": {
          "title": "取回您的财物",
          "context": "被捕后，您的个人财物——手机、钱包、钥匙、现金和身份证——将被登记并保管在逮捕您的分局证据室，而非羁押机构或法院。许多人不知道该去哪里取回财物，有些财物因此永久丢失。",
          "steps": [
            "致电逮捕您的特定分局的证据室或财物室。这与分局总机号码不同。",
            "准备好您的案件编号或登记号。如果没有，提供您的法定全名和被捕日期。",
            "询问取回财物需要携带什么证件。通常需要州身份证或护照。",
            "询问取回任何没收现金的流程——这通常需要单独填写表格或提出申请。"
          ],
          "carTitle": "如果您的车辆被拖走",
          "carNote": "直接联系拖车公司——而非分局。警方可以告诉您是哪家公司拖走了车辆。存储费用每天累积；请尽快处理，以免失去车辆。",
          "missingNote": "如果财物丢失或损坏，请尽快以书面形式向分局提交正式投诉。保留副本。"
        },
        "idReplacement": {
          "title": "补办身份证件和文件",
          "context": "您的州身份证或驾照可能在被捕时被没收、丢失或已过期。许多服务——庇护所、福利项目、求职申请和银行业务——都需要有效身份证件。尽早补办可以消除几乎所有其他事务的障碍。",
          "items": [
            {
              "name": "州身份证或驾照",
              "detail": "亲自或在线前往您所在州的机动车辆管理局（DMV）。典型费用为10至30美元。如果能证明经济困难，许多州会免除此费用——致电时请明确询问费用豁免事宜。"
            },
            {
              "name": "社会安全卡",
              "detail": "补办免费。在ssa.gov申请或前往当地社会安全局办公室。每年最多可补办3张，一生最多10张。"
            },
            {
              "name": "出生证明",
              "detail": "联系您出生所在州的生命档案办公室。费用因州而异。如果费用是障碍，部分法律援助机构可以帮助支付费用。"
            }
          ],
          "helpNote": "如果费用是获取身份证件的障碍，请拨打211——当地机构有时可以帮助支付费用或提供前往DMV的交通。"
        }
      }
    },
    "mentalHealth": {
      "overview": "面对法律挑战压力巨大，可能影响你的心理健康。感到焦虑、不知所措或沮丧是正常的。照顾好心理健康不是奢侈——这对渡过这段艰难时期至关重要。",
      "crisis": {
        "title": "如果你正处于危机中",
        "description": "如果你有自杀或自伤的念头，或处于情绪危机中，24小时均可获得帮助：",
        "hotline": {
          "name": "自杀与危机热线",
          "availability": "24小时全天，免费，保密"
        },
        "text": {
          "name": "危机短信热线",
          "number": "发送 HOME 到 741741",
          "instruction": "发送 HOME 到 741741"
        },
        "chat": {
          "name": "在线聊天",
          "link": "988lifeline.org/chat",
          "availability": "24小时全天，免费，保密"
        }
      },
      "actions": {
        "acknowledge": {
          "title": "承认你的感受",
          "description": "感到恐惧、愤怒、羞耻或绝望是正常的。这些感受不能定义你。承认它们是管理它们的第一步。"
        },
        "reachOut": {
          "title": "向你信任的人倾诉",
          "description": "不要独自承受。与朋友、家人、宗教领袖或心理咨询师交谈。分担负担可以带来释然和新的视角。"
        },
        "routine": {
          "title": "保持日常规律",
          "description": "规律性有所帮助。尽量保持规律的睡眠时间，好好饮食、锻炼，并在可能的情况下维持工作或学习的日常。"
        },
        "counseling": {
          "title": "考虑心理咨询",
          "description": "治疗师可以提供管理压力、焦虑和抑郁的工具。许多人提供按收入浮动的收费标准。部分人专注于面临法律问题的客户。"
        },
        "limitNews": {
          "title": "减少案件相关压力",
          "description": "可以暂时不去想案件。设定你花多少时间在研究或担忧上的界限。相信你的律师来处理细节。"
        },
        "supportGroup": {
          "title": "寻找支持团体",
          "description": "与有过类似经历的人建立联系可以减少孤独感。寻找当地或线上的支持团体。"
        }
      },
      "resources": {
        "lifeline988": {
          "description": "通过电话、短信或聊天24小时提供免费、保密的危机支持。受训辅导员帮助处理情绪困扰和自杀念头。"
        },
        "samhsa": {
          "description": "免费、保密的心理健康和药物滥用信息及治疗转介热线，24小时可用。"
        },
        "nami": {
          "description": "全国最大的草根心理健康组织，提供支持、教育和倡导。当地分会提供支持团体和资源。"
        },
        "openPath": {
          "description": "非营利治疗师网络，为没有足够保险的人提供优惠费率的咨询。请在 openpathcollective.org 查看当前收费标准。"
        },
        "sevenCups": {
          "description": "与受训倾听者进行免费在线聊天，获得情感支持。也提供经济实惠的在线治疗选项。"
        },
        "psychToday": {
          "description": "可按地点、专业和保险类型搜索的治疗师目录。许多人列出了浮动收费选项。"
        }
      },
      "faq": {
        "q1": {
          "question": "感到如此压力大是正常的吗？",
          "answer": "是的，完全正常。面临刑事指控是人生中最有压力的经历之一。焦虑、睡眠困难、注意力难以集中和情绪变化都是常见反应。如果症状持续或加重，考虑与心理健康专业人士交谈。"
        },
        "q2": {
          "question": "如何找到经济实惠的心理咨询？",
          "answer": "选项包括：社区心理健康中心（浮动收费）、Open Path Collective（优惠费率咨询——请在 openpathcollective.org 查看当前价格）、大学培训诊所（优惠费率）、员工援助计划（如在职）和在线治疗平台。许多治疗师提供浮动收费——主动询问。"
        },
        "q3": {
          "question": "如果我没有保险怎么办？",
          "answer": "社区心理健康中心不论保险情况均提供服务。SAMHSA热线可以连接你当地的资源。危机热线始终免费。部分地区有免费的即走式心理咨询服务。"
        },
        "q4": {
          "question": "压力会影响我的案件吗？",
          "answer": "长期压力会损害决策和记忆能力，使参与辩护变得更加困难。照顾好心理健康不是自私——这有助于你在处理案件时更专注和有效。"
        }
      },
      "tips": {
        "tip1": "体育活动——即使是短暂的散步——也可以显著减轻压力和焦虑",
        "tip2": "减少酒精和咖啡因摄入，它们会加剧焦虑并干扰睡眠",
        "tip3": "练习简单的呼吸练习：吸气4拍，屏住4拍，呼气4拍",
        "tip4": "写下你的担忧——将它们从脑海中释放出来可以带来释然",
        "tip5": "记住：你目前的处境是暂时的。许多人经历过这一切，并走了出来"
      }
    },
    "personalHealth": {
      "overview": "法律案件可能打乱你的医疗保健常规——尤其是如果存在任何被监禁的可能。现在提前为你的药物和健康需求做计划，是你目前能采取的最重要步骤之一。",
      "actions": {
        "listMedications": {
          "title": "制作完整的药物清单",
          "description": "写下你服用的每种处方药——名称、剂量、频率和开药医生。包括维生素和补充剂。将副本交给你的律师和一位可信赖的家庭成员。",
          "priority": "high",
          "timeframe": "本周"
        },
        "contactDoctor": {
          "title": "在任何出庭日之前与医生交谈",
          "description": "让你的医生了解你的法律状况。他们可以写一封确认医疗必要性的信，开额外的处方，并建议如果漏服会发生什么。这对精神科药物、癫痫药物和胰岛素尤其重要。",
          "priority": "high",
          "timeframe": "下次出庭前"
        },
        "notifyJailHealth": {
          "title": "入所时立即通知监狱医务人员",
          "description": "如果你被关押入狱，尽快在入所期间告知医务人员你的药物。询问该设施继续处方的政策。监狱有义务提供医疗必需的药物。",
          "priority": "high"
        },
        "getRefills": {
          "title": "在关键日期前配齐处方药",
          "description": "确保在任何可能被监禁的出庭日至少提前30天配齐处方药。询问药房关于药物同步化，将所有处方调整到同一补药周期。",
          "priority": "medium",
          "timeframe": "至少提前30天"
        },
        "substanceSupport": {
          "title": "如有需要，寻求药物滥用支持",
          "description": "如果酒精或毒品使用与你的案件有关，主动开始治疗可以帮助你的案件和健康。法院通常对主动采取行动的被告持正面看法。SAMHSA热线可以连接你当地的免费治疗项目。",
          "priority": "medium"
        },
        "medicationStorage": {
          "title": "了解被捕时药物的处理方式",
          "description": "通常你无法将个人药物带入监狱——必须通过监狱药房处理，或由家人通过官方渠道提供。你的律师可以帮助你了解预期情况，并为你的药物连续性进行辩护。",
          "priority": "medium"
        },
        "emergencyPhone": {
          "title": "如果您丢失了手机，可以申请免费手机",
          "description": "美国联邦Lifeline计划为符合收入资格或参与特定政府项目的人提供免费或低价电话服务。手机对于联系律师、出庭和与家人保持联系至关重要。请访问lifelinesupport.org申请，或拨打1-800-234-9473。",
          "priority": "low"
        }
      },
      "resources": {
        "lifeline": {
          "name": "Lifeline计划（免费电话）",
          "description": "联邦计划，为符合收入资格或已登记Medicaid、SNAP或其他援助项目的人提供免费或折扣电话服务。请访问lifelinesupport.org申请。"
        },
        "samhsa": {
          "name": "SAMHSA全国服务热线",
          "description": "免费、保密的24小时药物使用和心理健康信息及治疗转介热线。提供英语和西班牙语服务。"
        },
        "partnership": {
          "name": "Partnership to End Addiction帮助热线",
          "description": "为处理药物使用障碍的家庭提供的免费热线——可致电、发短信或在线聊天。提供循证指导，帮助你的亲人接受治疗。"
        },
        "smartRecovery": {
          "name": "SMART Recovery",
          "description": "基于科学的非十二步戒瘾康复支持，提供面对面和线上会议。免费参加。"
        },
        "nar": {
          "name": "Nar-Anon家庭小组",
          "description": "为受他人成瘾影响的人提供免费同伴支持。在全国各地提供面对面和线上团体。"
        },
        "nami": {
          "name": "NAMI（全国心理疾病联盟）",
          "description": "全国最大的心理健康组织——当地分会提供支持团体、教育和倡导。NAMI帮助热线周一至周五可用。"
        },
        "goodRx": {
          "name": "GoodRx：处方药省钱工具",
          "description": "免费工具，用于比较处方药价格和寻找优惠券。如果你在案件期间保险中断，可以显著降低自付费用。"
        }
      },
      "faq": {
        "q1": {
          "question": "监狱可以拒绝给我服药吗？",
          "answer": "不可以。监狱和监狱设施根据第八修正案有义务提供医疗必要的护理，包括药物。但可能存在延误、替换为通用等效药物或行政障碍。将你的药物清单和医生信件带到入所时。如果你被拒绝用药，你的律师可以提出紧急动议。"
        },
        "q2": {
          "question": "如果我服用管制药物，如ADHD药物或阿片类药物怎么办？",
          "answer": "管制药物需要额外的文件。请你的医生提供一封详细的信，解释你的诊断和医疗必要性。部分设施可能会替换为非管制替代品——提前与你的医生讨论。阿片类药物使用障碍的药物辅助治疗（MAT）受法律保护。"
        },
        "q3": {
          "question": "参加治疗能帮助我的刑事案件吗？",
          "answer": "是的，在许多情况下可以。主动参加药物使用治疗、心理健康咨询或转处计划向法院表明你正在承担责任。许多辖区有毒品法庭、心理健康法庭和转处计划，可以减少或撤销指控，以换取完成治疗。"
        },
        "q4": {
          "question": "如果我因案件失去健康保险怎么办？",
          "answer": "因逮捕而失业可能影响你的雇主提供的保险。你可能有资格在市场保险的特殊注册期内投保。如果收入下降，可能有资格申请医疗补助。社区健康中心无论保险状况如何，都按浮动收费提供护理。GoodRx可以显著降低处方费用。"
        }
      },
      "tips": {
        "tip1": "将书面药物清单放在钱包里——如果你被逮捕，这有助于登记时的医务人员",
        "tip2": "询问药房关于泡罩包装或药盒，使你的用药例行更易于记录",
        "tip3": "如果你在毒品法庭或转处计划中，保留所有预约记录和毒品检测结果",
        "tip4": "抑郁和创伤后应激障碍等心理健康状况在法律案件期间很常见——不要等到危机时才寻求帮助",
        "tip5": "SAMHSA的findtreatment.gov让你按类型和接受的保险搜索附近的治疗计划"
      },
      "medicationSection": {
        "title": "准备你的药物",
        "description": "如果有任何被监禁的可能性——即使是短期的——现在就采取这些步骤来保护你的健康。",
        "step1": {
          "title": "记录所有事项",
          "body": "创建一份书面药物清单，包含：完整的药物名称、剂量、开药医生的姓名和电话、药房名称和电话，以及你的诊断或一般描述。将副本放在你的钱包里，给你的律师一份，并将一份留给可信赖的家庭成员。"
        },
        "step2": {
          "title": "获取医生信件",
          "body": "请你的医生在信头纸上写一封信，确认你的诊断和药物作为医疗必需品。这封信可以在入所时、向律师和法庭出示。对于心理健康和慢性疾病，这尤其重要。"
        },
        "step3": {
          "title": "在出庭日前配齐处方",
          "body": "在有可能被监禁的出庭日之前，不要让处方过期。如果你的保险允许，申请90天的供应量。如果费用有问题，使用GoodRx或请医生提供样品。"
        }
      },
      "treatmentConnection": {
        "sectionTitle": "在庭审日期前接受治疗",
        "sectionSubtitle": "在量刑前参加相关项目可能会影响法官对您案件的看法。法院通常对主动寻求治疗或稳定状态的被告持正面态度。",
        "whyTitle": "为什么这很重要",
        "whyBody": "在毒品案件和其他一些类型的指控中，法官和检察官在决定监禁与替代方案时，会定期考虑被告是否已经参加了治疗项目。来自项目的确认您注册日期的信件是您的律师可以在任何听证会上出示的东西。即使在等待名单上并记录您已申请也有重要意义。",
        "checklistTitle": "在下次庭审前",
        "checklistItems": [
          "联系至少一个相关项目（毒品治疗、心理健康咨询或愤怒管理）",
          "询问他们是否接受与法律案件相关的参与者",
          "获取一封印有其抬头的信件，确认您的入组或申请日期",
          "尽快将该信件交给您的律师",
          "如果项目有等待名单，请索取一封确认您在等待名单上位置的信件。法院承认您已申请，即使您尚未开始。"
        ],
        "findTitle": "寻找项目",
        "findSamhsaLabel": "SAMHSA: findtreatment.gov",
        "findSamhsa": "SAMHSA的治疗查询工具（findtreatment.gov）是最完整的全国持牌毒品治疗和心理健康机构数据库。输入您的邮编查找附近的项目，按付款类型（Medicaid、滑动收费标准、免费）筛选。",
        "findSamhsaNote": "可用性和等待时间经常变化。依赖特定项目前请致电确认。",
        "find211": "211（电话或短信）可将您与当地治疗资源联系起来，通常比网络搜索更快找到有空位的项目。",
        "findAttorney": "询问您的律师或公设辩护人是否与当地项目有合作关系。许多辩护律师了解您所在县的法官对哪些项目持正面看法。",
        "findCourt": "如果您有法院强制治疗作为保释或转处的条件，请在注册前与您的律师确认哪些服务提供者获得法院批准。",
        "angerTitle": "愤怒管理项目",
        "angerBody": "目前没有全国性的愤怒管理服务提供者数据库。法院批准的项目因县和有时因法官而异。请联系法院书记员或您的律师，询问您的县是否有已批准服务提供者的名单。在参加任何项目之前，请确认该项目对法院是可接受的。",
        "angerQuestionsLabel": "向任何愤怒管理服务提供者提问的问题：",
        "angerQuestions": [
          "您是否提供格式适合法院提交的完成证明信？",
          "您是否被该县法院认可或批准？",
          "该项目需要多少次课程，时间表是什么？"
        ],
        "scriptTitle": "拨打项目电话时说什么",
        "scriptBody": "您好，我叫[您的姓名]。我目前涉及一件法律事务，正在寻求参加[毒品治疗/心理健康咨询/愤怒管理]项目。您接受与法律案件相关的参与者吗？您接受[Medicaid/滑动收费标准/自费]吗？如果我参加，您能提供一封印有您单位抬头的信件，为我的律师确认我的入组日期和项目名称吗？",
        "letterTitle": "入组文件申请",
        "letterLabel": "申请入组确认函的信件",
        "letterBody": "[日期]\n\n致：[项目名称]\n事由：法律程序入组确认\n\n我目前已参加（或：正在申请加入）贵方的[项目名称]项目。我正在参与法律程序，我的律师要求提供书面的入组确认。\n\n请在贵组织的抬头信纸上提供一封信，包含：\n- 我的全名\n- 我入组开始日期（或申请日期）\n- 项目的名称和描述\n- 预计完成日期（如适用）\n\n谢谢，\n[您的姓名]\n[您的电话号码]",
        "attorneyTitle": "告知您的律师",
        "attorneyLabel": "给律师的留言",
        "attorneyBody": "您好[律师姓名]，我想告知您，我已经[参加了/申请了][项目名称]，这是一个[毒品治疗/心理健康/愤怒管理]项目。我于[日期]开始/我自[日期]起在等待名单上。我正在获取他们的确认信件与您分享。如果您需要特定格式，请告知我。",
        "copyButton": "复制到剪贴板",
        "copied": "已复制！",
        "printButton": "打印"
      }
    },
    "transportation": {
      "overview": "你的案件可能影响你的驾驶或出行能力——但不必因此停止生活。了解你的驾照状态、规划替代方案，以及主动与依赖你的人沟通，将帮助你保持正常生活。",
      "actions": {
        "checkLicense": {
          "title": "立即查询你的驾照状态",
          "description": "某些指控——尤其是酒驾、鲁莽驾驶或与驾驶相关的违规——可能在定罪前触发驾照的自动或行政暂停。在线或致电你所在州的机动车管理局（DMV）确认你的当前状态。不要猜测。",
          "timeframe": "立即",
          "priority": "high"
        },
        "hardshipLicense": {
          "title": "询问限制性或困难驾照",
          "description": "许多州允许你申请限制性驾照，允许你为特定目的驾车——上班、出庭、医疗预约或接送孩子上学。你的律师可以帮助你提交申请。即使没有保证，也值得尝试。",
          "timeframe": "本周",
          "priority": "high"
        },
        "planCourtTravel": {
          "title": "安排可靠的出庭交通",
          "description": "缺席出庭有严重后果——可能签发逮捕令，保释金可能被撤销。将出庭交通列为首要任务。确定一个备用方案，以防主要计划失败。",
          "priority": "high"
        },
        "notifyDependents": {
          "title": "通知依赖你出行的人",
          "description": "如果你定期开车送孩子上学、与同事拼车或送家人去看病，让他们知道你的情况发生了变化。给他们时间做其他安排。坦诚告知，但不要透露过多细节。",
          "priority": "medium"
        },
        "exploreAlternatives": {
          "title": "研究公共交通和网约车选项",
          "description": "查询当地的公交和地铁路线、时刻表和票价。网约车应用（Lyft、Uber）和出租车可以填补空白。许多社区也有为医疗或法庭出行提供的志愿交通项目——致电211询问。",
          "priority": "medium"
        },
        "budgetTransport": {
          "title": "将交通费用纳入预算",
          "description": "网约车、公交月票和停车费会迅速累积。在财务规划中考虑这些费用，以免被意外情况打乱。询问律师当地是否有交通援助计划。",
          "priority": "medium"
        }
      },
      "commsSection": {
        "sectionTitle": "就交通变化进行沟通",
        "sectionDescription": "这些模板帮助你告知雇主、家人或其他人交通变化——无需透露你的法律状况细节。",
        "tipLabel": "建议",
        "personalizeNote": "发送前，请将[括号内]的文字替换为你自己的信息。",
        "copyButton": "复制到剪贴板",
        "copied": "已复制！",
        "printButton": "打印",
        "emailTemplates": {
          "title": "邮件模板",
          "employer": {
            "label": "致雇主——时间安排调整",
            "subject": "Subject: Temporary Schedule Adjustment — [Date(s)]",
            "body": "Dear [Manager's Name / HR],\n\nI wanted to give you advance notice that I am currently dealing with a personal transportation matter and may need to make temporary adjustments to my schedule on [date(s)].\n\nI am committed to fulfilling my responsibilities and plan to:\n• Arrange a ride or use public transit to arrive by [time]\n• Notify you immediately if there are any changes\n• Make up any missed time as needed\n\nI appreciate your understanding. Please let me know if you have any questions or need anything from me in advance.\n\nSincerely,\n[Your Name]\n[Your Position]"
          },
          "family": {
            "label": "致家人或朋友——请求搭车",
            "subject": "",
            "body": "Hi [Name],\n\nI hope you're doing well. I'm reaching out because I'm going through a personal situation and my transportation is temporarily affected. I was hoping I could ask for your help getting to [court / work / an appointment] on [date] around [time].\n\nI completely understand if you're not available — no pressure at all. If you are able to help, I would really appreciate it and would be happy to return the favor.\n\nPlease let me know either way. Thank you so much.\n\n[Your Name]"
          }
        },
        "callScripts": {
          "title": "电话沟通脚本",
          "description": "如果你需要致电DMV了解驾照状态，以下简单脚本可以引导你的对话。",
          "dmv": {
            "label": "致电DMV了解驾照情况",
            "script": "Hello, my name is [Your Name] and my driver's license number is [license number].\n\nI'm calling to:\n1. Confirm the current status of my license\n2. Find out if there are any pending suspensions or restrictions\n3. Ask about the process to apply for a restricted or hardship license if needed\n\nCould you please look up my record and let me know what my options are?\n\n[If they say a suspension is pending or active:]\nThank you. Can you tell me what steps I need to take, and whether I should submit a hardship license application? Is there a form I can download from your website?"
          },
          "tips": {
            "label": "通话建议",
            "items": {
              "tip1": "通话前准备好你的驾照号码、社会安全号码和出生日期",
              "tip2": "记录他们告诉你的所有内容——询问与你交谈的人的姓名",
              "tip3": "要求以书面形式提供任何说明，或告知他们你将在线跟进",
              "tip4": "将你了解到的信息告知你的律师——这可能影响案件策略"
            }
          }
        }
      },
      "resources": {
        "ncmm": {
          "description": "交通解决方案的国家资源，包括帮助行动不便人士获取医疗、法律和基本出行的计划。"
        },
        "transit": {
          "description": "使用Google地图、Transit App或你所在城市的交通网站查找附近的公交和地铁路线。大多数提供实时时刻表和行程规划。"
        },
        "unitedWay": {
          "description": "拨打或发短信至211，连接当地交通援助计划、志愿驾驶员网络和社区资源。"
        },
        "lyft": {
          "description": "医疗补助计划（Medicaid）为符合条件的成员提供免费的非紧急医疗交通（NEMT）——包括前往医生诊所、透析中心和心理健康预约的交通。请联系您所在州的Medicaid办公室或拨打211安排出行。"
        },
        "dmv": {
          "description": "你所在州的DMV网站是查询驾照状态、申请困难或限制性驾照，以及了解恢复流程的地方。"
        },
        "benefits": {
          "description": "BenefitsCheckup.org可以帮助你根据你的情况识别可能符合条件的当地交通援助计划。"
        }
      },
      "faq": {
        "q1": {
          "question": "在没有被定罪之前，我的驾照可以被暂停吗？",
          "answer": "可以。对于某些指控——尤其是酒驾或与驾驶相关的违规——你的驾照可能在刑事定罪之前由DMV行政暂停。你通常有很短的时间窗口（通常是逮捕后7至10天）申请DMV听证会。如果你面临与驾驶相关的指控，立即联系你的律师。"
        },
        "q2": {
          "question": "什么是困难或限制性驾照？",
          "answer": "限制性驾照允许你在暂停期间仅为特定目的驾车——通常是工作、上学、医疗预约和法庭听证。并非所有州都对所有违规类型提供这种驾照，资格可能取决于你的驾驶记录。你的律师或DMV可以引导你完成申请流程。"
        },
        "q3": {
          "question": "如果驾车是我工作的一部分怎么办？",
          "answer": "如果你的工作需要驾驶——包括送货、网约车或商业货车——暂停可能直接威胁你的生计。立即告知你的律师。对于商业驾照（CDL）持有人，规定更为严格，后果可能更为严重。"
        },
        "q4": {
          "question": "如果我无法驾车，如何确保我能出庭？",
          "answer": "提前计划并准备备用方案。选项包括：网约车应用（Lyft、Uber）、公共交通、可信赖的家庭成员或朋友，或提供交通援助的当地非营利组织。永远不要依赖单一选项。缺席出庭可能导致签发逮捕令，使一切更加困难。"
        }
      },
      "tips": {
        "tip1": "驾照暂停期间绝对不要驾车——新的指控会使你的处境大幅恶化",
        "tip2": "告知你的律师任何驾驶限制；这可能影响保释条件或案件策略",
        "tip3": "致电211询问你社区中针对医疗或法律预约的免费或补贴交通项目",
        "tip4": "保持网约车应用已下载并充值，作为准时出庭的备用方案"
      }
    },
    "childcare": {
      "overview": "孩子的安全和稳定是最重要的。本指南帮助你清晰地整理孩子的需求，确认可信赖的照料者，与学校和服务提供者沟通，并确保不遗漏任何重要事项——让你在专注于案件的同时放心孩子得到妥善照顾。",
      "actions": {
        "needsSheet": {
          "title": "为孩子的照料者创建参考表",
          "description": "写下照料者需要了解的所有信息：孩子的药物和剂量、食物和药物过敏、学校时间表、日常作息、紧急联系人、儿科医生姓名和电话，以及任何特殊需求或偏好。将副本放在可及之处并交给照料者。",
          "timeframe": "本周",
          "priority": "high"
        },
        "confirmCaregiver": {
          "title": "确认可信赖的照料者",
          "description": "与能够在你不在时接手的人（或几个人）交谈。确保他们理解所需内容，真正愿意且能够提供帮助，并拥有所需的所有信息。同时确定一个备用照料者，以防主要照料者无法到场。",
          "timeframe": "本周",
          "priority": "high"
        },
        "notifySchool": {
          "title": "通知孩子的学校或日托",
          "description": "学校和日托需要知道谁被授权接孩子，以及紧急情况下联系谁。尽快更新紧急联系人和授权接人信息。你不需要解释你的法律状况——只需传达后勤信息。",
          "priority": "high"
        },
        "scheduleAppointments": {
          "title": "查看即将到来的医疗和牙科预约",
          "description": "查看孩子日历上即将到来的例行检查、随访、治疗预约或疫苗接种。现在安排好，或向照料者说明如何处理。在压力期间错过医疗护理会给你和孩子都带来额外压力。",
          "priority": "medium"
        },
        "talkToChild": {
          "title": "与孩子进行适合年龄的对话",
          "description": "孩子会感知到出了什么问题，即使你什么都不说。简短、平静的安慰大有帮助。你不需要分享法律细节——专注于传达这样的信息：他们是安全的、被爱的，生命中的大人在照顾一切。年龄较小的孩子需要非常简单的语言；年龄较大的孩子可能需要稍多一些。",
          "priority": "medium"
        },
        "knowCustodyRules": {
          "title": "了解你的抚养权利和义务",
          "description": "如果有抚养令，仔细查阅它对你的要求。任何抚养安排的更改——无论临时与否——都应与另一方家长沟通，最好有律师参与。未经法律指导，不要对正式抚养令做非正式更改。",
          "priority": "medium"
        }
      },
      "needsCard": {
        "sectionTitle": "儿童照顾参考卡",
        "sectionDescription": "填写此卡并将副本交给孩子的照料者。将这些信息书面记录——而非仅口头传达——在紧急情况下会有很大帮助。",
        "printInstructions": "打印此卡并手写填写，或将提示内容复制到文档中并以数字方式分享。",
        "copyButton": "复制模板",
        "copied": "已复制！",
        "printButton": "打印卡片",
        "template": "CHILD CARE REFERENCE CARD\n——————————————————————————\nChild's full name: ___________________________\nDate of birth: ___________________________\nSchool / Daycare name: ___________________________\nGrade / Room: ___________________________\nTeacher / Provider: ___________________________\nSchool phone: ___________________________\n\nPEDIATRICIAN / DOCTOR\nName: ___________________________\nPhone: ___________________________\nHealth insurance carrier: ___________________________\nMember ID / Card location: ___________________________\n\nMEDICATIONS\n(Name, dose, time of day)\n1. ___________________________\n2. ___________________________\n3. ___________________________\n\nALLERGIES\nFood: ___________________________\nMedication: ___________________________\nOther: ___________________________\n\nEMERGENCY CONTACTS (besides parent)\n1. Name: _______________ Relationship: _______________ Phone: _______________\n2. Name: _______________ Relationship: _______________ Phone: _______________\n\nDAILY ROUTINE\nMorning: ___________________________\nAfter school: ___________________________\nBedtime: ___________________________\n\nSPECIAL NOTES\n(IEP, behavioral notes, comfort items, preferences)\n___________________________\n___________________________\n\nPARENT CONTACT\nName: ___________________________\nPhone: ___________________________\nEmail: ___________________________"
      },
      "commsSection": {
        "sectionTitle": "与孩子照料者沟通",
        "sectionDescription": "这些模板帮助你清晰、专业地更新学校、日托和医疗服务提供者——在保护孩子照顾的同时无需分享你的法律状况细节。",
        "tipLabel": "建议",
        "personalizeNote": "发送前，请将[括号内]的文字替换为你自己的信息。",
        "copyButton": "复制到剪贴板",
        "copied": "已复制！",
        "printButton": "打印",
        "emailTemplates": {
          "title": "邮件模板",
          "school": {
            "label": "致学校——更新紧急联系人",
            "subject": "Subject: Emergency Contact Update — [Child's Full Name], Grade [X]",
            "body": "Dear [Teacher's Name / School Office],\n\nI am writing to update the emergency contact information for my child, [Child's Full Name] (Grade [X], in [Teacher's Name]'s class).\n\nEffective immediately, the primary emergency contact should be:\n\nName: [Caregiver's Full Name]\nRelationship to child: [e.g., grandmother, aunt, family friend]\nPhone: [Caregiver's phone number]\nEmail: [Caregiver's email]\n\n[Caregiver's Full Name] is also authorized to pick up [Child's Name] from school.\n\nIf you are unable to reach me, please contact [Caregiver's Name] directly. I remain available at [your phone number] and will do my best to respond promptly.\n\nThank you for your care and attention to [Child's Name]. Please let me know if there are any forms I need to complete.\n\nSincerely,\n[Your Name]\n[Your Phone Number]"
          },
          "daycare": {
            "label": "致日托——临时照料者安排",
            "subject": "Subject: Temporary Caregiver Update — [Child's Name]",
            "body": "Dear [Caregiver's Name / Director's Name],\n\nI hope this message finds you well. I wanted to let you know that [Child's Name] will be dropped off and/or picked up by [Caregiver's Full Name] ([relationship, e.g., aunt]) for the next [time period, e.g., two to four weeks].\n\n[Caregiver's Full Name] is fully authorized to:\n• Drop off and pick up [Child's Name]\n• Receive updates about [Child's Name]'s day\n• Make decisions regarding [Child's Name]'s care if I cannot be reached\n\nThey can be reached at: [Caregiver's phone] / [Caregiver's email]\n\n[Child's Name]'s routine, dietary needs, and any special instructions remain the same. I have shared all relevant information with [Caregiver's Name] to ensure a smooth transition.\n\nI am reachable at [your phone number / email] for any questions. Thank you for your continued care — it means a great deal to me.\n\nSincerely,\n[Your Name]"
          },
          "doctor": {
            "label": "致儿科医生——授权照料者",
            "subject": "Subject: Authorized Representative for [Child's Name]'s Care — [Your Name]",
            "body": "Dear [Doctor's Name / Office Staff],\n\nI am writing to inform you that I have authorized [Caregiver's Full Name] ([relationship to child, e.g., grandmother]) to accompany my child [Child's Full Name] (Date of Birth: [DOB]) to medical appointments and to consent to routine care on my behalf during my temporary unavailability.\n\n[Caregiver's Name] can be reached at: [phone] / [email]\n\nPlease update your records accordingly. If a signed authorization form is required, please send it to me at [your email / mailing address] and I will return it as quickly as possible.\n\nThank you for the wonderful care you provide to [Child's Name]. I appreciate your flexibility during this time.\n\nSincerely,\n[Your Name]\n[Your Phone Number]\n[Your Email]"
          }
        }
      },
      "resources": {
        "childCareAware": {
          "description": "帮助家庭寻找优质、经济实惠的儿童照顾的全国性非营利组织。搜索你所在地区的服务提供者并了解经济援助选项。"
        },
        "childWelfare": {
          "description": "美国政府资源中心，为家庭提供儿童福利、寄养及困难时期育儿的指导。"
        },
        "unitedWay": {
          "description": "拨打或发短信至211，连接当地紧急儿童照顾转介、家庭支持服务和社区资源。"
        },
        "headStart": {
          "description": "联邦资助的早期儿童计划，为符合条件的0至5岁儿童提供免费教育、健康和家庭支持服务。"
        },
        "parentHelp": {
          "description": "全国家长支持和危机帮助热线，为压力下的家庭提供资源。受训专家可为你连接当地服务。"
        },
        "childSupport": {
          "description": "你所在州的子女抚养费执行机构可提供有关义务、修改和执行的信息，如果子女抚养费是一个问题的话。"
        }
      },
      "faq": {
        "q1": {
          "question": "我需要告诉孩子的学校我的法律状况吗？",
          "answer": "你没有义务与孩子的学校分享你法律案件的细节。重要的是保持紧急联系人和授权接人信息的更新，确保孩子始终安全得到照顾。只需简单地更新学校办公室即可。"
        },
        "q2": {
          "question": "如果我与另一方共同抚养怎么办？",
          "answer": "任何对抚养或探视安排的更改都应遵循你现有的抚养令，并最好与共同抚养方沟通。在没有首先咨询律师的情况下，不要对正式抚养安排做非正式更改——这样做可能产生意想不到的法律后果。"
        },
        "q3": {
          "question": "我的逮捕或指控会影响我的抚养权吗？",
          "answer": "取决于指控的性质和你的现有安排。主动确保孩子得到妥善照顾和日常生活维持正常，可以体现负责任的育儿行为。如果你担心抚养权影响，请咨询家庭法律师。你的公设辩护人处理刑事案件，但可能能够为你转介。"
        },
        "q4": {
          "question": "如果我的孩子有特殊医疗或发育需求怎么办？",
          "answer": "确保你的照料者有书面说明、当前用药、孩子的个别教育计划（IEP）或护理计划（如适用）、紧急程序，以及所有医疗服务提供者的联系信息。考虑起草一封签署的医疗授权书，使照料者能够在紧急情况下同意护理。孩子的医生办公室可以建议他们需要什么形式的授权。"
        }
      },
      "tips": {
        "tip1": "给照料者书面说明——而非仅口头交代——这样在压力时刻不会遗忘任何事情",
        "tip2": "将孩子保险卡和关键文件的备用副本交给照料者",
        "tip3": "让你的律师知道你有年幼的孩子——这可能与保释条件、量刑及可用的支持服务相关",
        "tip4": "尽可能维持孩子的日常生活规律，是你能为他们的安全感做的最好事情之一",
        "tip5": "如果你担心儿童福利介入，提早与你的律师交谈——他们可以帮助你了解你的权利以及可以采取哪些主动措施"
      }
    },
    "housing": {
      "overview": "法律案件可能通过错过房租、租约问题或对未来的担忧，对你的住所造成真实的不确定性。但你拥有的权利和选择，可能比你现在感觉到的要多。本指南帮助你了解自己的处境，与支持网络中的人进行诚实的对话，并联系能够提供实际帮助的组织。",
      "actions": {
        "reviewLease": {
          "title": "阅读租约并了解你的权利",
          "description": "仔细查阅你的租约——尤其是任何关于刑事指控或定罪的条款。仅仅被逮捕通常不是驱逐的理由。大多数租约要求实际定罪，即便如此，房东也必须遵循正式法律程序。了解租约的实际内容，会让你处于更有利的地位。",
          "timeframe": "本周",
          "priority": "high"
        },
        "talkLandlord": {
          "title": "提前解决任何租金困难——提早联系房东",
          "description": "如果你预计因收入损失或法律费用而错过或延迟支付租金，在发生之前主动联系。主动沟通的租客比沉默不语的租客更容易获得房东的配合。一条简短、诚实的信息，解释暂时的经济困难——不透露法律细节——可以开启分期付款计划或宽限期的谈判。",
          "timeframe": "本周",
          "priority": "high"
        },
        "knowEvictionProcess": {
          "title": "了解驱逐程序——这需要时间，而且你有权利",
          "description": "收到逾期通知甚至驱逐通知并不是终点。未经法院命令，房东不能驱逐你、更换锁具或切断水电。你有权回应任何驱逐申请，并在听证会前寻求法律帮助。在了解你的选择之前，不要自愿离开。",
          "priority": "high"
        },
        "talkNetwork": {
          "title": "向你个人网络中的人求助",
          "description": "可信赖的家庭成员或朋友可能能够提供帮助——临时住所、协助支付房租或在你解决问题期间给予精神支持。许多人想帮忙，但不知道如何主动提出。明确说明你需要什么，让他们更容易说是。下面的模板可以帮助你体面地开始这些对话。",
          "priority": "medium"
        },
        "applyAssistance": {
          "title": "申请紧急租房援助计划",
          "description": "许多城市、县和非营利组织设有紧急租房援助基金。致电211或访问211.org查找你附近的计划。尽早申请——许多计划资金有限，有等待名单。你不需要收到驱逐通知才能申请。",
          "priority": "medium"
        },
        "tenantLegalAid": {
          "title": "联系房客法律援助组织",
          "description": "如果面临驱逐威胁或已收到驱逐申请，可能有免费或低价的法律帮助。房客律师可以就你的权利提供建议，帮助你回应驱逐申请，并在听证会上代表你。许多法律援助组织优先处理住房案件，因为稳定的住房是一切的基础。",
          "priority": "medium"
        }
      },
      "networkSection": {
        "sectionTitle": "与支持网络交谈",
        "sectionDescription": "寻求帮助可能很困难——但你生命中的大多数人都希望支持你，只需要知道如何做。这些模板为你提供开口点，开展诚实、有尊严的关于你现在需要什么的对话。",
        "tipLabel": "记住",
        "personalizeNote": "发送前，请将[括号内]的文字替换为你自己的详细信息。你不需要分享你的法律案件信息——专注于实际需求。",
        "copyButton": "复制到剪贴板",
        "copied": "已复制！",
        "printButton": "打印",
        "emailTemplates": {
          "title": "书面信息",
          "friendFamily": {
            "label": "致家人或朋友——寻求临时支持",
            "subject": "Subject: Going through a hard time — would love your support",
            "body": "Hi [Name],\n\nI hope you're doing well. I'm reaching out because I'm going through a difficult personal situation right now and could really use some support.\n\nI wanted to ask if [you might have a spare room I could stay in for a few weeks / you'd be able to help me with rent this month / we could talk soon about my options]. I understand completely if that's not possible — I just wanted to ask someone I trust.\n\nI'm doing my best to work through this and I have a plan, but things are tight right now. Any help would mean a lot.\n\nI'm happy to talk more over the phone or in person if that's easier. And of course, if there's ever anything I can do for you, please don't hesitate to ask.\n\nThank you for being in my life.\n\n[Your Name]"
          },
          "landlordHardship": {
            "label": "致房东——提前告知临时经济困难",
            "subject": "Subject: Temporary Financial Difficulty — [Your Unit/Address]",
            "body": "Dear [Landlord's Name / Property Manager],\n\nI'm writing to let you know that I am going through a temporary financial hardship and wanted to be upfront with you about my situation rather than letting it become a problem without communication.\n\nI have always made an effort to pay on time and I intend to honor my obligations under our lease. I am currently [working to resolve the situation / pursuing assistance / expecting things to stabilize by approximately (date)].\n\nI would like to ask whether we could discuss a short-term arrangement — such as a brief grace period or a temporary payment plan — while I work through this. I am committed to making things right and want to handle this responsibly.\n\nI can be reached at [your phone number] or [your email] and am happy to talk at your convenience. Thank you for your consideration.\n\nSincerely,\n[Your Name]\n[Your Unit Number / Address]\n[Date]"
          },
          "landlordPaymentPlan": {
            "label": "致房东——申请正式分期付款计划",
            "subject": "Subject: Request for Payment Plan — [Your Unit/Address]",
            "body": "Dear [Landlord's Name / Property Manager],\n\nI am writing to formally request a payment plan for [the amount owed / my upcoming rent] due to a temporary financial hardship I am currently navigating.\n\nI am proposing the following arrangement:\n• [Date]: Payment of $[amount]\n• [Date]: Payment of $[amount]\n• [Date]: Remaining balance of $[amount]\n\nI am committed to this plan and to maintaining my tenancy in good standing. I would appreciate your written agreement to this arrangement so that we both have a clear record.\n\nThank you for your willingness to work with me. I value my tenancy here and want to resolve this in a way that works for both of us. Please feel free to contact me at [your phone / email] if you would like to discuss further.\n\nSincerely,\n[Your Name]\n[Your Unit Number / Address]\n[Date]"
          }
        },
        "callScripts": {
          "title": "电话沟通脚本",
          "description": "有时打电话比发书面信息更容易。这些脚本提供框架，让你不必临时想该说什么。",
          "network": {
            "label": "致电家人或朋友",
            "script": "Hi [Name], do you have a few minutes to talk?\n\nI'm going through a difficult time right now — I don't want to get into all the details, but things are challenging financially and I'm working through it.\n\nI wanted to reach out to someone I trust. I was hoping to ask if [you might have space for me to stay temporarily / there's any way you could help me with rent / we could sit down and talk through some options together].\n\nI completely understand if you're not in a position to help — I just didn't want to not ask. You're someone I trust and I know I'd want to know if the situation were reversed.\n\n[Pause and listen]\n\nThank you for listening. It means a lot."
          },
          "landlord": {
            "label": "致电房东",
            "script": "Hi, this is [Your Name] calling from unit [number / your address]. Is this a good time to talk for a few minutes?\n\nI wanted to call you directly because I believe in being upfront. I'm going through a temporary personal situation and I'm concerned about [this month's rent / an upcoming payment]. I didn't want to just go quiet — I wanted to communicate with you early.\n\nI'm hoping we can work something out — even a brief extension or a payment plan — while I get things sorted. I've been a reliable tenant and I want to stay that way.\n\nWould you be open to discussing options? I can also follow up in writing with a specific proposal if that would be helpful."
          },
          "tips": {
            "label": "致电前的建议",
            "items": {
              "tip1": "通话前写下你想说的关键点——这有助于你保持冷静和清晰",
              "tip2": "你不需要向任何人解释你的法律状况——专注于实际需求",
              "tip3": "如果房东拒绝分期付款计划，询问你的选择——并以书面形式跟进",
              "tip4": "与房东的任何通话后，发一封简短的邮件总结所讨论的内容——这可以创建记录"
            }
          }
        }
      },
      "resources": {
        "unitedWay": {
          "description": "拨打或发短信至211，连接当地紧急租房援助计划、水电费帮助和住房服务。这是找到当地可用资源最快的方式。"
        },
        "era": {
          "description": "联邦紧急租房援助计划通过地方政府和非营利组织分配资金。使用HUD定位器查找服务你所在地区的计划。"
        },
        "nlihc": {
          "description": "全国低收入住房联盟提供按州整理的租房援助计划和住房权利资源指南。"
        },
        "hud": {
          "description": "HUD批准的住房顾问提供免费或低价的租房援助、避免驱逐和应对住房挑战的建议。在全国范围内提供。"
        },
        "tenantLegal": {
          "description": "许多地区为驱逐辩护提供免费房客法律援助。搜索'tenant legal aid'加上你所在城市，或联系当地法律援助协会。"
        },
        "benefits": {
          "description": "BenefitsCheckup.org帮助你识别可能符合条件的联邦、州和地方计划——包括住房援助、水电费帮助和食物支持。"
        }
      },
      "faq": {
        "q1": {
          "question": "房东可以因为我被逮捕而驱逐我吗？",
          "answer": "在大多数情况下，仅仅被逮捕不是驱逐的有效理由。大多数租约要求刑事定罪，即便如此，也只有当其与影响房产或其他租客的行为有关时才适用。房东必须通过法院遵循正式驱逐程序——未经法院命令，他们不能驱逐你、更换锁具或切断水电。查阅你的租约并在收到任何通知时联系房客法律援助组织。"
        },
        "q2": {
          "question": "我已经拖欠房租了。现在还来得及获得帮助吗？",
          "answer": "还来得及。同时联系房东并寻找租房援助。许多房东更倾向于制定付款计划，而不是漫长的驱逐过程。即使在发出逾期通知后，紧急租房援助计划也可能提供帮助。今天就致电211，了解你所在地区有哪些资源——越早行动，选择越多。"
        },
        "q3": {
          "question": "我收到了驱逐通知。我必须离开吗？",
          "answer": "不必。驱逐通知是开始一个法律程序的通知——不意味着你必须立即离开。你有权在法庭上回应驱逐申请、申请听证会，并在法院命令签发前寻求法律援助。许多案件在法院命令签发前通过付款计划或谈判解决。在了解你的选择之前，不要自愿离开。尽快联系房客法律援助组织。"
        },
        "q4": {
          "question": "房东可以因为我的指控而拒绝租给我或拒绝我的申请吗？",
          "answer": "可能，但保护措施因地而异。许多辖区有限制房东考虑犯罪记录的法律——例如，限制考虑逮捕记录与定罪的区别，或要求个别评估。HUD准则限制联邦援助住房的犯罪记录筛查。当地房客法律援助组织可以告知你所在地区适用哪些保护措施。"
        }
      },
      "tips": {
        "tip1": "始终以书面形式与房东沟通——电子邮件即可——这样你就有了所说所议的记录",
        "tip2": "将所有租金收据、付款确认和租约的副本保存在安全的地方",
        "tip3": "如果你收到房东的任何通知，回应它——忽视它会导致缺席判决，使情况更加困难",
        "tip4": "紧急租房援助计划往往资金有限——一旦知道可能需要帮助就尽早申请，而不是等到已经拖欠之后",
        "tip5": "寻求帮助是力量的表现，而非软弱——你生命中的大多数人都希望在了解需求后支持你"
      }
    },
    "familyCare": {
      "overview": "如果你是年迈父母、残疾家庭成员或其他被赡养人的主要照顾者，你的法律状况不会改变他们的需求——但可能会影响你满足这些需求的能力。本指南帮助你整理被赡养人的护理需求，从个人网络中获得支持，清晰地与服务提供者沟通，寻找社区资源——让你在应对案件的同时放心所关心的人得到妥善照顾。",
      "actions": {
        "needsSheet": {
          "title": "写下被赡养人的护理需求",
          "description": "创建一份书面参考资料，涵盖另一个照顾者需要了解的所有内容：日常援助需求、药物和剂量、饮食要求、行动或认知需求、预约安排、紧急联系人和保险信息。这份文件是你能准备的最重要的东西——它是让别人真正能够接手的关键。",
          "timeframe": "本周",
          "priority": "high"
        },
        "identifyCaregiver": {
          "title": "确认能够接手的人",
          "description": "想想你生命中谁——兄弟姐妹、其他家庭成员、亲密朋友或邻居——可以承担临时照顾角色。与他们直接交谈，了解这个角色的要求以及他们是否愿意且能够承担。具体说明。确定第二个人作为备用。人们通常想帮忙，但需要被明确请求。",
          "timeframe": "本周",
          "priority": "high"
        },
        "notifyProviders": {
          "title": "通知被赡养人的医疗服务提供者任何变化",
          "description": "向各医疗机构询问如何授权后备照护者获取医疗信息。登记联系人不会授予治疗同意权。请核查医疗代理、监护或未成年人照护授权。Medicare 有单独的信息披露授权。",
          "priority": "high"
        },
        "contactAAA": {
          "title": "联系当地老龄服务区域机构",
          "description": "老龄服务区域机构（AAA）是专门为家庭连接家庭健康助理、送餐、交通、成人日间项目、临时护理等资源的地方组织。它们专门为你这样的情况而设计。致电211或老年人照护定位服务（1-800-677-1116）找到你当地的AAA。",
          "priority": "medium"
        },
        "respiteCare": {
          "title": "询问临时护理计划",
          "description": "临时护理为你的被赡养人提供临时的专业护理，让另一个照顾者可以暂时休息。部分计划提供上门临时护理；其他提供在成人日间中心或护理设施的短期住留。许多计划是免费或补贴的。你当地的AAA可以帮助你找到可用的资源。",
          "priority": "medium"
        },
        "legalDocuments": {
          "title": "审查你持有的任何法律授权文件",
          "description": "如果你持有被赡养人的委托书、监护权，或是代表收款人或福利管理人，了解这些文件授权的内容——并与律师讨论如果你暂时不那么可用时是否需要任何应急步骤。在大多数情况下这些仍然有效，但值得确认。",
          "priority": "medium"
        }
      },
      "commsSection": {
        "sectionTitle": "就护理变化进行沟通",
        "sectionDescription": "这些模板帮助你向家人和朋友寻求帮助，并更新护理提供者——清晰而无需分享你的法律状况细节。",
        "tipLabel": "记住",
        "personalizeNote": "发送前，请将[括号内]的文字替换为你自己的详细信息。你不需要向任何人解释你的法律状况——专注于照料者或提供者需要了解的内容。",
        "copyButton": "复制到剪贴板",
        "copied": "已复制！",
        "printButton": "打印",
        "emailTemplates": {
          "title": "书面信息",
          "primaryHelper": {
            "label": "致家庭成员——请求接手",
            "subject": "Subject: Need your help with [Mom's / Dad's / Name's] care",
            "body": "Hi [Name],\n\nI hope you're doing well. I'm reaching out because I'm going through a difficult personal situation and I need help making sure [Mom / Dad / Name] is well taken care of while I work through it.\n\nI was hoping you'd be willing to take on the primary caregiving role temporarily — [for the next few weeks / starting around (date)]. Here's what that would look like day-to-day:\n\n• [Key daily task, e.g., making sure they take their medications at 8am and 8pm]\n• [Key daily task, e.g., preparing or picking up meals]\n• [Key daily task, e.g., driving to physical therapy on Tuesdays]\n• I'll put together a full written reference with all the details, contacts, and routines\n\nI know this is a significant ask. I wouldn't ask if I didn't trust you completely and if I had another option. Please let me know if we can talk — even a short call would help me feel like things are covered.\n\nThank you for being someone I can turn to.\n\n[Your Name]"
          },
          "secondaryHelper": {
            "label": "致其他家庭成员——寻求支持性角色",
            "subject": "Subject: Could you help out with [Name] while I handle something?",
            "body": "Hi [Name],\n\nI'm going through a difficult stretch right now and I'm trying to make sure [Mom / Dad / Name] has solid coverage while I deal with it.\n\n[Other family member's name] is stepping in as the main caregiver, but I'm hoping you might be able to help with a few specific things:\n\n• [Specific task, e.g., stopping by on weekends]\n• [Specific task, e.g., picking up prescriptions when needed]\n• [Specific task, e.g., being a backup contact if something comes up]\n\nI've put together a written reference with all of [Name]'s routines, medications, and contacts that I'll share with you. I just want to make sure there's a solid support system in place.\n\nI know your time is valuable and I'm grateful for whatever you can offer.\n\n[Your Name]"
          },
          "provider": {
            "label": "致医疗服务提供者——通知临时护理变化",
            "subject": "Subject: Temporary Change in Caregiver Contact — [Dependent's Full Name]",
            "body": "尊敬的[医生姓名 / 医疗服务提供者 / 护理协调员]：\n\n我暂时无法像以往一样担任[被照护者全名]（出生日期：[日期]）的照护者和联系人。\n\n拟自[日期]起安排以下后备联系人：\n姓名：[照护者全名]\n关系：[关系]\n电话：[照护者电话]\n电子邮箱：[照护者邮箱]\n\n请说明贵机构更新照护联系人、允许他人陪同就诊以及向后备照护者分享医疗信息的程序。请告知需要哪些表格或已有文件，以及应由谁同意或签字。\n\n也请说明，如需由他人同意治疗，还需要哪些单独的权限或文件。本信本身不授权查阅病历，也不授予任何人作出医疗决定的权力。\n\n您可以通过[您的电话 / 邮箱]与我联系，协调这些安排。\n\n感谢您的帮助。\n\n此致\n[您的姓名]\n[您的电话]\n[您的邮箱]"
          }
        },
        "callScripts": {
          "title": "电话沟通脚本",
          "description": "这些脚本为你提供两个最重要的电话的出发点。",
          "family": {
            "label": "致电家庭成员寻求帮助",
            "script": "Hi [Name], do you have a few minutes? I need to talk to you about something important.\n\nI'm going through a difficult personal situation and I'm worried about making sure [Mom / Dad / Name] is properly cared for while I deal with it.\n\nI want to ask if you'd be willing to step in as the primary caregiver — or at least be a main support — for [a few weeks / starting around (date)]. I know it's a lot to ask. I'd put together everything in writing so you'd have all the information you need.\n\n[Pause and give them space to respond]\n\nI completely understand if this isn't possible right now. Even knowing who might be available would help me figure out the plan. Is there anyone else in the family you think might be able to help?\n\nI just want [Name] to be taken care of, and you're someone I trust."
          },
          "aaa": {
            "label": "致电老龄服务区域机构（或211）",
            "script": "Hello, my name is [Your Name] and I'm calling because I'm the primary caregiver for [my mother / my father / a family member] and I'm going through a personal situation that may temporarily affect my ability to provide care.\n\nI'm trying to understand what services or programs might be available to help with:\n• [Home health aide / in-home care support]\n• [Meal delivery]\n• [Transportation to medical appointments]\n• [Temporary respite care]\n\nCan you tell me what programs are available in [city/county] and whether my [family member] might qualify?\n\n[Take notes on what they say and ask for any relevant phone numbers or websites]"
          },
          "tips": {
            "label": "致电前的建议",
            "items": {
              "tip1": "准备好被赡养人的基本信息：姓名、年龄、健康状况和当前护理需求",
              "tip2": "你不需要向护理机构解释你的法律状况——你可以简单地说你是需要临时支持的照顾者",
              "tip3": "具体询问浮动收费、医疗补助覆盖和免费项目——费用差异很大",
              "tip4": "在有益的通话后，询问他们是否可以通过电子邮件发送信息——这有助于你记住并与他人分享"
            }
          }
        }
      },
      "resources": {
        "hipaaSharing": {
          "name": "HHS：与家人和朋友分享信息",
          "description": "说明医疗机构何时可以分享与照护有关的信息，包括某些无需书面授权的情形。"
        },
        "healthRepresentatives": {
          "name": "HHS：个人代表",
          "description": "说明医疗决定权和州法律如何影响代表获取医疗信息的权限。"
        },
        "medicareDisclosure": {
          "name": "Medicare：医疗信息披露授权（CMS-10106）",
          "description": "允许 Medicare 向指定人员分享个人医疗信息的官方表格。该表格不赋予治疗决定权。"
        },
        "eldercareLocator": {
          "description": "免费的全国性服务，将照顾者与当地老龄服务区域机构连接，提供家庭护理、送餐计划、交通、成人日间服务和照顾者支持。"
        },
        "aarp": {
          "description": "AARP照顾者支持热线为照顾者提供免费的一对一支持、指导和转介。"
        },
        "can": {
          "description": "照顾者行动网络为各类护理情况下的家庭照顾者提供教育、同伴支持和资源连接。"
        },
        "archRespite": {
          "description": "全国临时护理网络帮助照顾者找到当地临时护理计划——为你的被赡养人提供临时护理，让你能够处理自己的需求。"
        },
        "unitedWay": {
          "description": "拨打或发短信至211，连接当地家庭健康、送餐、交通和照顾者支持计划。这是找到你附近可用资源最快的方式。"
        },
        "benefits": {
          "description": "BenefitsCheckup.org帮助你识别被赡养人可能符合条件的计划——包括医疗补助家庭护理、餐饮援助和水电费支持。"
        }
      },
      "faq": {
        "q1": {
          "question": "如果我是唯一能照顾被赡养人的人怎么办？",
          "answer": "你现在感觉到的并不像实际那么孤立无援。老龄服务区域机构、211和社区非营利组织的存在，正是为了在主要照顾者遇到中断时介入。医疗补助可能覆盖家庭助理服务。临时护理计划可以提供短期专业护理。从致电211或老年人照护定位服务（1-800-677-1116）开始——他们可以梳理出当地有哪些资源。"
        },
        "q2": {
          "question": "我需要告诉护理提供者我的法律状况吗？",
          "answer": "照护情况更新可以说明您的时间安排、拟定的后备联系人及照护日常安排的变化。更新本身不会授予获取医疗信息或同意治疗的权限。患者或有权代理患者的人可能需要填写医疗机构的表格。HIPAA 也允许在患者同意或不反对时，或患者不在场或无法表示同意、且医疗机构判断分享符合患者利益时，向家人或朋友分享部分与照护有关的信息。医疗决定权是另一回事，取决于州法律以及适用的医疗代理、监护或未成年人照护授权。Medicare 的信息披露授权仅涉及 Medicare 的信息，不赋予治疗决定权。"
        },
        "q3": {
          "question": "如果我的被赡养人领取的福利由我管理怎么办？",
          "answer": "如果你是社会保障福利的代理收款人、医疗补助授权代表，或代表被赡养人管理其他政府福利，请与律师讨论相关影响。在大多数情况下，这些安排保持不变，但如果你的可用性发生重大变化，制定应急计划可能值得考虑。"
        },
        "q4": {
          "question": "我持有被赡养人的委托书。我的法律案件会影响它吗？",
          "answer": "在大多数情况下，委托书在你自己的法律状况不受影响的情况下保持有效，除非法院特别裁定。但你应该根据你的具体文件和辖区向律师确认这一点。如果有任何不确定性，律师可以就是否应设立备用代理人或替代安排提供建议。"
        }
      },
      "tips": {
        "tip1": "写下关于被赡养人护理的所有内容——日常、偏好、特点、触发因素——这样接手的人可以做好工作并充满信心",
        "tip2": "有书面清晰说明的临时照顾者比需要边走边摸索的照顾者效果好得多",
        "tip3": "致电211或老年人照护定位服务查找当地服务——他们专门处理这类情况，通常可以快速行动",
        "tip4": "让你的律师知道你是主要照顾者——这可能与保释条件、听证会安排和量刑考量相关",
        "tip5": "即使在艰难时期继续照顾被赡养人，是值得骄傲的事情——为他们的护理制定计划，是你目前能做的最负责任的事情之一"
      }
    },
    "reputation": {
      "overview": "指控——即使是未决的——可能让你感觉在外界眼中被定义了。其实不然。你不是你的指控，许多人在经历这一过程后，关系、职业和社区都完好无损。本指南帮助你了解你公开记录中实际有什么，掌控你选择进行的对话，并为长期保护和重建声誉制定计划。",
      "actions": {
        "controlNarrative": {
          "title": "决定告诉谁——以及说什么",
          "description": "是否向亲友透露由您决定。求职、执照及其他申请可能有具体披露规定。请确认哪些问题可以依法询问，以及涉及哪些记录。",
          "timeframe": "本周",
          "priority": "high"
        },
        "understandRecord": {
          "title": "了解你的公开记录中现在实际有什么",
          "description": "逮捕记录可能出现在背景调查中，也可能不出现，取决于你所在的州。未决指控不等于定罪。许多州限制雇主考虑未导致定罪的逮捕记录。准确了解什么会显示出来——以及你所在州的法律对此有何规定——让你在被询问时能够准确自信地回应。",
          "timeframe": "本周",
          "priority": "high"
        },
        "socialMedia": {
          "title": "暂停并审查你的社交媒体",
          "description": "任何公开发布的内容都可能被找到、截图并被误解。在案件期间，避免发布关于情况、你的沮丧情绪或任何情绪激动内容的帖子。审查你现有的帖子和隐私设置。你的律师应该就任何具体问题提供建议——但一般规则是：如有疑虑，不要发布。",
          "priority": "high"
        },
        "prepareResponse": {
          "title": "准备一个冷静、简短的回应",
          "description": "在职业场合——背景调查、雇主询问或执照披露——准备好一个平和、客观的回应远比被问个措手不及要好。你不需要过度解释。说明你的案件正在等待审判、你正在负责任地处理，通常就足够了。下面的脚本可以帮助你练习。",
          "priority": "medium"
        },
        "documentPositives": {
          "title": "收集体现你积极品格的文件",
          "description": "就业记录、绩效评估、志愿者参与、社区联系、奖项和品格证明，对你的案件和长期声誉都很重要。现在是开始收集它们的好时机。来自了解你的人的品格证明信，对法官和雇主都可能产生真实的影响。",
          "priority": "medium"
        },
        "planRecordRelief": {
          "title": "为案件结束后的记录救济做计划",
          "description": "取决于你的结果和所在州，案件解决后你可能有资格申请消除记录、封存记录或其他形式的记录清除。这些可以有意义地限制未来背景调查中显示的内容。提早询问你的律师，或联系法律援助组织——许多提供免费记录清除服务。",
          "priority": "medium"
        }
      },
      "commsSection": {
        "sectionTitle": "处理这些对话",
        "sectionDescription": "最难的时刻有时不在法庭上——而是当你认识的人发现时。这些模板为你提供未预料到的对话所需的语言，让你不必临时寻找措辞。",
        "tipLabel": "记住",
        "personalizeNote": "你控制分享多少内容以及与谁分享。这些模板只是起点——根据你的舒适度和与对方的关系调整细节程度。",
        "copyButton": "复制到剪贴板",
        "copied": "已复制！",
        "printButton": "打印",
        "emailTemplates": {
          "title": "书面信息",
          "closeFriend": {
            "label": "致亲密朋友——按你自己的方式告知",
            "subject": "Subject: Something I wanted you to hear from me directly",
            "body": "Hi [Name],\n\nI wanted to reach out because I'd rather you hear this from me than through someone else.\n\nI'm dealing with a legal matter right now. I'm not going to go into all the details, but I want you to know that I'm taking it seriously and working through it with my attorney. This has been one of the hardest periods of my life and I'm doing my best to handle it responsibly.\n\nI'm not looking for pity — I just didn't want there to be a wall between us, and I trust you. If you have questions, I'm happy to talk, though there are limits to what I can share right now.\n\nMost of all, I just wanted you to know. Having people in my corner means everything.\n\n[Your Name]"
          },
          "professional": {
            "label": "雇主询问待决案件时",
            "subject": "Subject: Regarding Background Check Results — [Your Name]",
            "body": "Dear [Hiring Manager / HR Department],\n\nI am writing to address the pending legal matter that may appear in my background check results.\n\nI want to be transparent: I am currently facing [a charge / charges] that I am contesting with the assistance of legal counsel. The matter is unresolved and I am not able to share specifics at this time. I want to emphasize that this is a pending case — not a conviction — and I am committed to resolving it through the proper legal process.\n\nI have consistently performed [at a high level / with integrity / responsibly] in my professional life and I am happy to provide references who can speak to my character and work ethic. I would welcome the opportunity to discuss this further if you feel it is necessary.\n\nThank you for your consideration.\n\nSincerely,\n[Your Name]\n[Your Contact Information]"
          },
          "mugshot": {
            "label": "申请从网站删除照片或记录",
            "subject": "Subject: Removal Request — [Your Full Name] — [Date of Arrest]",
            "body": "您好：\n\n请删除[网址]上的我的逮捕照片。记录上的姓名为[姓名]，逮捕日期为[日期]。删除后烦请书面确认。\n\n谢谢！\n[姓名]"
          }
        },
        "callScripts": {
          "title": "对话脚本",
          "description": "这些为你提供一些最不舒适的对话框架——让你有所准备，而非被打个措手不及。",
          "unexpected": {
            "label": "当有人意外提起时",
            "script": "如果同事、熟人或不太熟的人提起：\n\n\"我很感激你提到这件事。这是我正在处理的情况，我真的不想深入细节——但我还好，正在认真对待。我希望这件事就留在我们之间。\"\n\n——或者，如果你想快速结束——\n\n\"我现在真的无法谈论这件事。希望你理解。\"\n\n你不欠任何人解释。冷静、简短的回应表明你沉着，而非邀请进一步讨论。"
          },
          "interview": {
            "label": "在工作面试或与雇主交谈时说明情况",
            "script": "如果被直接问及背景调查结果或指控：\n\n\"是的，有一个我想直接说明的未决法律事项。这是一个我正在通过法律途径争辩的公开案件——尚未解决，目前没有定罪。我致力于通过适当的法律程序处理它。\n\n我可以告诉你的是，这并不反映我在职业或个人生活中的行为方式，我很乐意提供能够证明这一点的参考人。我不想让这成为你的意外，我很感激有机会直接说明。\"\n\n然后停顿。让他们回应。不要过度解释。"
          },
          "tips": {
            "label": "所有这些对话的原则",
            "items": {
              "tip1": "简短和冷静始终比冗长和防御性更有效——过度解释可能使情况更糟",
              "tip2": "你永远不必分享超出你舒适范围的内容——'我现在无法详细说明'是一个完整的句子",
              "tip3": "指控是指控，不是定罪——你有权清晰准确地这样说",
              "tip4": "对话结束后，写下所说的内容和时间——尤其是在可能日后相关的职业场合"
            }
          }
        }
      },
      "resources": {
        "recordClear": {
          "description": "许多州提供免费法律援助用于消除记录和清除犯罪记录。按州搜索提供免费记录救济服务的组织。"
        },
        "nelp": {
          "description": "全国就业法律项目发布按州整理的'禁止询问犯罪记录'法律和雇主在招聘决定中使用犯罪记录的限制指南。"
        },
        "eeoc": {
          "description": "EEOC就雇主何时可以及不可以根据联邦反歧视法律使用犯罪背景调查结果提供指导。"
        },
        "mugRemoval": {
          "description": "可以向发布网站申请删除。加州民法第1798.91.1条禁止受该法约束的发布者向当事人收取删除费用。该条款并未强制删除或规定时限。"
        },
        "repDefender": {
          "description": "在线声誉管理服务可以帮助压制或删除有害搜索结果。费用不同——免费选项包括直接向网站和搜索引擎提出请求。"
        },
        "lawHelp": {
          "description": "LawHelp.org按州连接你与消除记录、封存记录和其他案件后记录救济的免费法律援助。"
        }
      },
      "faq": {
        "q1": {
          "question": "我的逮捕是公开记录吗？任何人都能看到吗？",
          "answer": "在大多数州，逮捕记录在技术上是公开的，但实际上在背景调查中显示什么差异很大。许多背景调查公司不报告超过一定年限或未导致定罪的逮捕记录。此外，许多州有法律限制雇主询问或考虑未导致定罪的逮捕记录。查阅你所在州的具体法律——法律援助组织可以帮助你了解适用于你的内容。"
        },
        "q2": {
          "question": "我可以消除或封存我的记录吗？",
          "answer": "可能——值得了解一下。资格取决于指控、案件结果、经过的时间和你所在州的法律。许多州允许对撤销的指控、初次违规或通过转处计划解决的案件申请消除记录。许多法律援助组织提供免费的消除记录诊所。提早询问你的律师关于你的选择——有些步骤需要在案件的正确时间点采取。"
        },
        "q3": {
          "question": "当有人询问我的案件时我该说什么？",
          "answer": "在私人谈话中可以自行决定透露什么。申请表可能询问特定记录。披露要求取决于职位、管辖地、问题措辞和封存令。如有疑问，可咨询律师。"
        },
        "q4": {
          "question": "我可以让我的照片从互联网上删除吗？",
          "answer": "可以请求发布者删除原网页或照片。原页面变更后，可另行请求搜索引擎更新过时结果。删除搜索结果不会删除原网页或官方记录。"
        }
      },
      "tips": {
        "tip1": "你不是你的指控——指控是指控，许多人经历这段时期后关系和职业都完好无损",
        "tip2": "在案件期间对你信任的人非常谨慎——随意分享的信息可能以你无法预料的方式传播",
        "tip3": "你的律师应该就你的案件公开说什么（如果有的话）向你提供建议——密切遵循他们的指导",
        "tip4": "现在开始收集积极的文件：绩效评估、推荐信、志愿者记录、社区参与",
        "tip5": "案件解决后，探索记录清除选项——消除记录或封存记录可以在住房和就业方面产生真实的影响"
      },
      "cleanSlate": {
        "sectionTitle": "自动记录清除",
        "sectionSubtitle": "在20多个州，某些记录可以自动清除，无需您提交任何文件。",
        "gapLabel": "第二次机会的差距",
        "gapBody": "研究表明，有资格封存记录的人中，不到10%的人通过基于申请的系统实际这样做。文件繁琐，法律援助难以获得，许多人不知道自己有资格。自动清除通过让政府启动流程来弥合这一差距。",
        "autoLabel": "自动清除如何运作",
        "autoBody": "部分州会自动处理符合条件的记录。适用范围取决于记录和法律。请向法院或州记录机构确认处理结果。",
        "petitionLabel": "基于申请的系统（大多数州）",
        "petitionBody": "您可以提出申请，请法院处理记录。有些州同时提供申请和自动处理两种途径。法律援助机构可协助您了解适用条件。",
        "statesTitle": "拥有活跃自动清除项目的州（截至2026年）",
        "statesList": [
          "加利福尼亚州",
          "伊利诺伊州",
          "纽约州",
          "宾夕法尼亚州",
          "密歇根州",
          "康涅狄格州",
          "特拉华州",
          "新泽西州"
        ],
        "statesNote": "其他州正在实施净板立法。查看下方净板倡议追踪器了解最新状态。",
        "checkTitle": "如何检查您的记录是否已被清除",
        "checkSteps": [
          "通过消费者报告服务对自己进行背景调查，查看雇主看到的内容",
          "联系您所在县的法院书记员，请求一份您的犯罪历史副本",
          "在加利福尼亚州，直接使用Code for America的Clear My Record工具"
        ],
        "screenerLabel": "检查您的资格",
        "screenerDesc": "了解您的记录，以及需要通过州级来源核实的问题。",
        "screenerCta": "打开资格评估工具",
        "cfaLabel": "Code for America：清除我的记录",
        "cfaDesc": "自动记录清除的领先平台。包括加利福尼亚州的工具和其他州的指导。",
        "cleanSlateLabel": "净板倡议",
        "cleanSlateDesc": "净板立法和自动清除项目状态的逐州追踪器。",
        "lawHelpLabel": "LawHelp.org",
        "lawHelpDesc": "按州查找提供消除记录帮助的免费法律援助组织。"
      },
      "fcraRights": {
        "sectionTitle": "背景调查时您的权利",
        "sectionSubtitle": "联邦法律在雇主将背景调查用于对您不利之前赋予您特定权利。大多数人从未被告知这些权利的存在。",
        "adverseActionTitle": "雇主在采取行动前必须通知您",
        "adverseActionBody": "雇主根据第三方背景报告作出不利决定前，通常需按 FCRA 提供报告副本和书面权利摘要，并在最终决定前给予回应机会。报告机构处理异议的期限并非雇主的固定等待期。",
        "disputeTitle": "您可以对不准确信息提出异议",
        "disputeBody": "提出异议后，报告机构通常有30天重新调查。如果您在此期间提供有关的新信息，期限可能延长最多15天。这是报告机构的期限。雇主作出不利决定前的程序另有规定。",
        "lookbackTitle": "7年规则",
        "lookbackBody": "联邦法律对消费者背景报告中的刑事定罪没有七年期限。未导致定罪的逮捕及许多其他不利信息通常受七年限制，但有例外。预计年薪至少为75,000美元的工作通常不受这些联邦年限限制。州法可能另有限制。见 15 U.S.C. § 1681c(a)–(b)。",
        "rapSheetNote": "不确定您的记录上有什么？您可以在 IdentityHistory.fbi.gov 免费申请您的FBI身份历史摘要。许多州还允许您通过州警察或法院管理员申请您的州刑事历史记录。",
        "whatToDoTitle": "如果背景调查被用于对您不利",
        "whatToDoSteps": [
          "向雇主索取预不利行动通知和报告副本",
          "仔细审查报告中的错误——错误姓名、已撤销指控仍被列为定罪、他人记录",
          "如果发现错误，直接向报告中列出的背景调查公司提交书面异议",
          "请保存异议材料及报告机构的书面回复。",
          "如果雇主在未给您通知的情况下已作出最终决定，这可能是您可以向CFPB举报或通过消费者保护律师追究的违规行为"
        ],
        "cfpbLabel": "CFPB：背景调查和您的权利",
        "cfpbDesc": "消费者金融保护局解释您在公平信用报告法下的权利以及如何提交投诉。",
        "eeocLabel": "EEOC：招聘中的刑事记录",
        "eeocDesc": "关于雇主何时以及如何在招聘决策中考虑刑事记录的联邦指南。雇主不得对所有有记录的申请人使用一刀切的排除政策。",
        "nelp2Label": "NELP：公平机会雇用法律",
        "nelp2Desc": "全国就业法律项目提供的各州限制背景调查法律和公平机会雇用保护逐州指南。"
      },
      "rapSheet": {
        "sectionTitle": "检查您的犯罪记录是否有错误",
        "sectionSubtitle": "研究发现，超过十分之六的官方州刑事记录包含至少一个重大错误。这些错误可能导致保释金额虚高、影响认罪协议，以及造成住房和就业的不当拒绝。您可以请求获取您的记录并系统地检查它们。",
        "step1Title": "第一步：申请您的记录",
        "step1Intro": "您需要两份记录：FBI的联邦记录和您的州刑事历史记录。",
        "fbiTitle": "FBI身份历史摘要（联邦记录）",
        "fbiBody": "在IdentityHistory.fbi.gov在线申请。申请是免费的。您将收到FBI记录中与您指纹相关的每次联邦逮捕和处置的副本。处理通常需要几周时间。",
        "stateTitle": "州刑事历史记录",
        "stateBody": "联系您被捕或被定罪所在州的州警察记录部门或法院管理员。费用通常在10至30美元之间。搜索您的州名加上'刑事历史申请'即可找到正确的机构。",
        "step2Title": "第二步：检查三种最常见的错误",
        "step2Intro": "对于您记录中的每个条目，查找以下具体问题。",
        "error1Title": "缺少处置结果",
        "error1Body": "处置结果是案件的结果：定罪、驳回、转介、无罪或不起诉。研究表明，不到一半的逮捕记录包含已记录的处置结果。没有处置结果，即使指控被撤销或您被判无罪，该逮捕看起来也像是未解决的。查找每个没有相应结果的逮捕条目。",
        "error1Fix": "联系审理该案件的法院，请求处置结果的认证副本。将其提交给相关州档案库或FBI作为更正。",
        "error2Title": "不当未封存或未清除的记录",
        "error2Body": "如果一个案件已被封存或清除，它不应出现在您的刑事历史记录中。如果出现了，那就是错误。将您记录中的每个条目与您收到的任何封存或清除令进行比较。",
        "error2Fix": "携带封存或清除令的副本联系法院和州刑事档案库，要求删除或纠正该条目。",
        "error3Title": "未记录的逮捕令撤销",
        "error3Body": "被法院撤销或取消的逮捕令可能仍在刑事历史记录中显示为未执行。未执行的逮捕令可能导致拘留、住房被拒，或因法律上已不存在的逮捕令而被重新逮捕。",
        "error3Fix": "如果您有撤销逮捕令的法院命令，请联系签发法院和州刑事档案库。他们有义务更新记录。",
        "step3Title": "第三步：提交更正",
        "step3Intro": "每个机构有自己的更正流程。",
        "fbiFix": "FBI更正通过同一个IdentityHistory.fbi.gov门户进行。您需要支持更正的文件。",
        "stateFix": "州更正通过州刑事历史档案库进行，通常是州警察记录部门。直接携带文件联系他们。",
        "fcraNote": "如果错误出现在雇主或房东进行的背景调查中，上方部分介绍的FCRA异议程序也同样适用。",
        "timingTitle": "何时最重要",
        "timingBody": "在保释听证、认罪谈判、住房申请或工作申请之前纠正错误具有最大的实际影响。在不利决定后发现的错误仍可纠正，但需要更多步骤。",
        "fbiLinkLabel": "FBI身份历史摘要申请",
        "fbiLinkDesc": "直接向FBI申请您的联邦刑事历史记录。免费。"
      },
      "certificatesOfRelief": {
        "sectionTitle": "救济证书",
        "sectionSubtitle": "约20个州允许有记录的人申请证书，解除就业、执照或住房方面的特定法律障碍。这些工具很少被使用，因为很少有人知道它们的存在。",
        "whatTitle": "证书的作用",
        "whatBody": "救济证书是一份官方政府文件，用于消除定罪造成的特定法律障碍。它不会消除记录，但可以合法解除原本会阻止某人获得工作、专业执照或住房的障碍。在某些州，它还为雇主和房东提供法律保护，使其可以雇用或租赁给持有者。",
        "vsExpungementTitle": "与消除记录的区别",
        "vsExpungementBody": "消除记录会清除记录。证书保留记录但消除特定后果。证书通常适用于不符合消除资格的人，包括有更严重定罪的人、尚未等满所需期限的人，或需要比消除记录更快获得救济的人。",
        "statesTitle": "拥有有效证书计划的州",
        "statesList": [

          "俄亥俄州就业资格证明的通常等待期为轻罪六个月、重罪一年，从刑满获释并结束监管时起算；如未被监禁，则从全部制裁结束时起算。特定条件下可提前申请。住房另有证明。",

          "加州康复证明会自动成为赦免申请。是否批准由州长决定。",

        ],
        "statesNote": "各州证明的名称、限制和可用性不同。请根据具体障碍和记录查询该州现行规定。",
        "howTitle": "如何了解您是否符合条件",
        "howSteps": [
          "查看CCRC州清单，了解您所在州是否有证书计划以及哪些犯罪符合条件",
          "联系您所在州的惩教部、假释委员会或您被判刑的法院——他们管理大多数证书计划",
          "法律援助组织在大多数州可以免费帮助您申请",
          "一些州允许您在仍处于缓刑或假释期间申请"
        ],
        "ccrcLabel": "附带后果资源中心",
        "ccrcDesc": "关于救济证书和所有其他附带后果的权威全国资源。包含可用计划的逐州清单。",
        "cleanSlateLink": "净板倡议：州追踪器",
        "cleanSlateLinkDesc": "追踪各州净板立法和相关救济计划。"
      }
    },
    "reentry": {
      "overview": "本指南适用于即将获释或最近刑满释放的人士。它涵盖最重要的事项：获取官方身份证件、在符合条件的情况下消除或封存您的犯罪记录、寻找住房、寻找工作，以及了解您的投票权。从身份证件开始——其他一切都依赖于这一步。",
      "actions": {
        "getId": {
          "title": "首先获取官方身份证件",
          "description": "住房申请、就业文件、福利登记和银行账户都需要政府颁发的带照片身份证件。先申请出生证明，然后是社会安全卡，再是州身份证。其他一切都取决于这一步。",
          "timeframe": "在做其他任何事之前"
        },
        "call211": {
          "title": "拨打或短信211",
          "description": "拨打211（或将您的邮政编码短信发送到898-211）以查找您附近的当地重返社会项目、过渡性住房、职业培训和紧急援助。在美国大部分地区免费，全天24小时提供。",
          "timeframe": "第1天"
        },
        "recordClearing": {
          "title": "查看您是否可以消除犯罪记录",
          "description": "被消除或封存的犯罪记录可以打开原本关闭的大门——尤其是在住房申请和背景调查方面。现在有几个州会自动清除符合条件的记录，我们的免费评估工具可以在几分钟内告诉您所在州可能提供哪些选项。",
          "timeframe": "最初几周"
        },
        "checkVoting": {
          "title": "查看您的投票权是否已恢复",
          "description": "许多人不知道他们的权利在获释后会自动恢复。资格因州而异——在大多数州，权利在您离开监狱时恢复。请在下次选举前核实您的状态。",
          "timeframe": "在您下次选举之前"
        }
      },
      "resources": {
        "211": {
          "description": "拨打211或访问211.org，查找您当地的重返社会项目、过渡性住房、食品援助和职业培训。免费，全天24小时提供，覆盖美国大部分地区。"
        },
        "clearMyRecord": {
          "description": "在参与的州为符合条件的犯罪记录提供免费、有指导的清除帮助。无需律师——该工具会核实您的资格，并可协助提交文件。"
        },
        "careerOneStop": {
          "description": "求职、技能培训和职业资源，包括专门的重返社会板块。使用查找工具在您附近找到线下的美国求职中心。"
        },
        "ssa": {
          "description": "在线或亲自补办丢失的社会安全卡。在获取州身份证之前您需要它。请致电或前往任何社会安全局办公室。"
        },
        "hud": {
          "description": "针对在联邦资助住房中拥有犯罪记录人士的租户权利的联邦指导。根据HUD政策，基于逮捕记录的一刀切禁令是不允许的。"
        },
        "ncsl": {
          "description": "由美国州议会全国会议（NCSL）维护的各州投票权恢复法律逐州对照表。（来源：NCSL，每年更新。）"
        },
        "voteGov": {
          "description": "美国政府官方投票信息。查看您所在州的登记要求，并在可提供的地方在线登记。"
        }
      },
      "faq": {
        "q1": {
          "question": "我需要身份证件才能获得住房或工作吗？",
          "answer": "是的，几乎在所有情况下都需要。住房申请、就业I-9表格、银行账户和大多数公共福利都需要政府颁发的带照片身份证件。获取身份证件是第一步——其他一切都由此展开。"
        },
        "qRecord": {
          "question": "消除我的犯罪记录真的有帮助吗？",
          "answer": "通常有帮助。大多数进行背景调查的房东和雇主不会看到已被消除或封存的记录。这并不能在所有地方消除每一条痕迹——一些政府和执法系统仍保留访问权限——但对于在住房和求职申请中最常出现的私人背景调查而言，它消除了一个重大障碍。一些州现在会自动完成这项工作。资格评估工具可以告诉您在您居住的地方可能提供哪些选项。"
        },
        "q2": {
          "question": "房东可以因为我的犯罪记录拒绝把房子租给我吗？",
          "answer": "对于联邦资助住房，根据HUD指导方针，基于逮捕记录的一刀切禁令是不允许的。对于私人房东，这取决于您所在的州和城市——许多地方有'公平机会'住房法，限制何时以及如何使用犯罪记录。请拨打211查找愿意接纳有犯罪记录人士的住房项目。"
        },
        "q3": {
          "question": "雇主可以因为我的犯罪记录拒绝录用我吗？",
          "answer": "雇主可以考虑犯罪历史，但EEOC指导方针规定该记录必须与具体工作相关。超过35个州和150多个城市实行'禁止勾选犯罪记录'法律，将犯罪历史问题推迟到招聘过程的后期。请查阅NELP的追踪器了解您所在州的规定。（来源：国家就业法项目，2024年。）"
        },
        "q4": {
          "question": "我的投票权什么时候恢复？",
          "answer": "这取决于您所在的州。大多数州在您从监狱获释时自动恢复投票权。一些州要求先完成假释或缓刑。少数州要求单独申请。请查阅NCSL的各州对照表或vote.gov了解您所在州的具体规定。"
        }
      },
      "topics": {
        "sectionTitle": "按主题了解从何入手",
        "footnote": "资源因州和县而异。以上链接是全国性的起点。请拨打211查找您所在地区的具体项目。",
        "id": {
          "title": "首先获取身份证件",
          "intro": "住房、工作和福利都需要带照片的身份证件。请在做其他任何事之前完成这一步。",
          "step1Label": "1. 出生证明",
          "step1Text": "——通过您所在的州申请，或访问",
          "step2Label": "2. 社会安全卡",
          "step2Text": "——免费办理，访问",
          "step2AfterText": "或致电1-800-772-1213",
          "step3Label": "3. 州身份证",
          "step3Text": "——携带以上两份文件前往车管所（DMV）。致电211询问费用减免。"
        },
        "recordClearing": {
          "title": "消除您的犯罪记录",
          "intro": "现在许多州会自动消除某些犯罪记录，有时您甚至无需提交任何申请。",
          "item1Label": "查看您的资格",
          "item1Text": "——几个简单问题即可告诉您所在州可能提供哪些选项。",
          "item1LinkLabel": "开始资格评估 →",
          "item2Label": "自动“净板”清除",
          "item2Text": "——现在有几个州无需经过法院申请，就会自动清除符合条件的记录。",
          "item2LinkLabel": "查看有哪些州 →",
          "item3Label": "免费的申请协助",
          "item3Text": "——如果您所在的州要求提交申请，以下机构可以免费提供帮助。",
          "item3LinkLabel": "净板倡议"
        },
        "housing": {
          "title": "住房",
          "intro": "您的权利取决于住房类型和所在州。",
          "item1Label": "联邦资助住房",
          "item1Text": "——基于逮捕记录的一刀切禁令是不允许的。",
          "item1LinkLabel": "HUD指导方针 →",
          "item2Label": "查找项目",
          "item2Text": "——拨打或短信211，查找您附近的过渡性住房和重返社会项目。",
          "item3Label": "地方保护措施",
          "item3Text": "——许多城市有'公平机会'住房法。请咨询当地的法律援助机构。"
        },
        "employment": {
          "title": "就业",
          "intro": "联邦法律限制雇主使用您犯罪历史的方式。",
          "item1Label": "EEOC权利",
          "item1Text": "——雇主必须证明记录与该职位相关。一刀切的拒绝通常是违法的。",
          "item1LinkLabel": "EEOC指导方针 →",
          "item2Label": "禁止勾选犯罪记录",
          "item2Text": "——超过35个州将犯罪历史问题推迟到发出录用邀请之后。",
          "item2LinkLabel": "查看您所在的州 →",
          "item3Label": "求职",
          "item3Text": "——",
          "item3AfterText": "（美国劳工部）设有重返社会板块和当地就业中心。"
        },
        "voting": {
          "title": "投票权",
          "intro": "大多数州在您离开监狱时自动恢复投票权。",
          "item1Label": "查看您所在的州",
          "item1Text": "——一些州要求先完成假释；缅因州和佛蒙特州从不中止投票权。",
          "item1LinkLabel": "各州对照表 →",
          "item2Label": "登记",
          "item2Text": "——",
          "item2AfterText": "是美国官方登记门户网站。许多州允许在线登记。",
          "item3Label": "需要帮助？",
          "item3Text": "——您所在州的选举办公室或当地法律援助机构可以确认您的资格。"
        }
      }
    }
  },
  "mockQA": {
    "sectionTitle": "练习问答",
    "sectionSubtitle": "法庭上你可能会听到的常见问题",
    "personalizedTitle": "针对你案件的练习问题",
    "showResponse": "显示回答",
    "hideResponse": "隐藏回答",
    "practiceNote": "大声练习这些回答，这样你在出庭时会更有准备。",
    "arraignment": {
      "plea": {
        "question": "对于你被指控的罪名，你作何答辩？",
        "response": "[根据律师建议——认罪、不认罪或不争辩]",
        "explanation": "您在起诉时作出的答辩具有永久性法律效力。这一决定必须在出庭前与您的律师商议后作出。"
      },
      "understand": {
        "question": "你是否理解你被指控的罪名？",
        "response": "是的，法官大人，我理解这些指控。",
        "explanation": "如果你没有完全理解，可以说'我希望我的律师向我解释一下。'如果你真的不理解，千万不要说是。"
      },
      "attorney": {
        "question": "你有律师吗，还是需要指定一位？",
        "response": "法官大人，我想申请一位公设辩护人。",
        "explanation": "如果你请不起律师，你有权获得一位免费指定的律师。请如实说明你的经济状况。"
      },
      "waiveTime": {
        "question": "你是否放弃快速审判的权利？",
        "response": "我想先和我的律师讨论后再回答。",
        "explanation": "在未咨询律师的情况下，不要放弃时间权利。这会影响你案件中的重要期限。"
      }
    },
    "bail": {
      "residence": {
        "question": "你目前的地址是什么？你在那里住了多久？",
        "response": "我住在[地址]，已经住了[时间]。",
        "explanation": "稳定的住所表明你与社区有联系，不太可能逃跑。"
      },
      "employment": {
        "question": "你目前有工作吗？在哪里工作？",
        "response": "是的，我在[雇主]担任[职位]。",
        "explanation": "有工作说明你与社区有联系，有责任心。提一下你在那里工作了多久。"
      },
      "ties": {
        "question": "你在这个地区有家人吗？",
        "response": "是的，我有[家人]住在附近。",
        "explanation": "家庭关系表明你有留在这个地区并按时出庭的理由。"
      }
    },
    "pretrial": {
      "progress": {
        "question": "你有定期与律师会面准备案件吗？",
        "response": "是的，法官大人，我一直与律师保持联系。",
        "explanation": "这表明你认真对待自己的案件，并积极参与辩护。"
      },
      "conditions": {
        "question": "你是否遵守了所有释放条件？",
        "response": "是的，法官大人，我遵守了所有条件。",
        "explanation": "如果你遇到了任何困难，在听证会之前告诉你的律师，让他们能够妥善处理。"
      }
    },
    "plea": {
      "voluntary": {
        "question": "你的认罪是自愿的吗？",
        "response": "是的，法官大人。",
        "explanation": "只有在这确实是你自己的决定、没有人强迫你的情况下才回答是。如果你有疑虑，告诉法官。"
      },
      "discussed": {
        "question": "你是否已经和律师充分讨论了这个认罪协议？",
        "response": "是的，法官大人，我已经和律师讨论了认罪的各个方面。",
        "explanation": "你应该有时间提问并了解所有后果，然后再作认罪答辩。"
      },
      "consequences": {
        "question": "你是否了解认罪的后果，包括可能的监禁？",
        "response": "是的，法官大人，我了解可能的后果。",
        "explanation": "确保你真正了解最高刑罚、附带后果，以及如果适用的话，对移民身份的影响。"
      }
    },
    "sentencing": {
      "statement": {
        "question": "在我宣判之前，你有什么要对法庭说的吗？",
        "response": "是的，法官大人。[表达真诚的悔意，承担责任，提及已采取的积极措施]",
        "explanation": "这是你的陈述机会。要真诚，承担责任，提及你已经做出的改过努力。"
      },
      "understand": {
        "question": "你是否理解我刚才宣布的判决？",
        "response": "是的，法官大人，我理解了。",
        "explanation": "如果你对判决、条件或报到要求有任何不清楚的地方，请要求澄清。"
      }
    },
    "trial": {
      "testify": {
        "question": "你是否愿意为自己辩护作证？",
        "response": "我想先和律师进一步讨论后再决定。",
        "explanation": "这是一个重大决定。你有权不作证，陪审团不能因为你的沉默而对你不利。"
      },
      "juryWaiver": {
        "question": "你是否放弃接受陪审团审判的权利？",
        "response": "法官大人，我想保留我的陪审团审判权利。",
        "explanation": "只有在与律师仔细讨论后，确定法官审判对你的具体案件可能更有利时，才放弃陪审团审判。"
      }
    }
  },
  "legalGuidance": {
    "qaFlow": {
      "title": "了解您的案件路线图",
      "cancel": "取消",
      "stepProgress": "第{{current}}步，共{{total}}步：{{title}}",
      "privacyNotice": "为保障安全，我们会使用会话 Cookie。案件记录保存在服务器内存中，通常会在6小时内删除。",
      "steps": {
        "consent": "隐私与同意",
        "jurisdiction": "你的州",
        "caseDetails": "你的案件",
        "status": "当前状态",
        "additionalDetails": "补充信息（可选）",
        "civilEmergencies": "当前情况"
      },
      "consent": {
        "title": "您希望如何获取指导？",
        "bullet1Head": "法律信息，非法律建议。",
        "bullet1Body": "我们解释您的权利和预期流程——我们不告诉您该怎么做。如需针对您案件的建议，律师（例如公设辩护人或法律援助律师）是您最好的资源。",
        "bullet2Head": "从设计之初就保护隐私。",
        "bullet2Body": "您的回答暂存在服务器内存中，而非永久案件数据库。记录通常会在6小时内删除，或在服务重启时清除。",
        "cardATitle": "量身定制的AI指导",
        "cardARecommended": "推荐",
        "cardABody": "根据您的具体指控、所在州和案件阶段，生成量身定制的案件路线图。",
        "cardATime": "约需30至60秒。",
        "cardADisclosure": "您的输入由 Anthropic 的 AI 服务处理，通常会在 30 天内删除，但出于安全或法律要求可能会保留更久。不构成律师与委托人之间的关系。",
        "cardAButton": "继续使用AI指导 →",
        "cardBTitle": "即时指导",
        "cardBBody": "针对您所在州和指控类型的法律指导，内容来自我们的法律研究数据库，不使用 AI。",
        "cardBTime": "即时结果。",
        "cardBButton": "获取即时指导 →",
        "validationLink": "了解我们如何验证AI回答 →",
        "escapeHatchTitle": "还没准备好回答问题？",
        "escapeHatchLink": "直接前往前24小时指南",
        "badgeAI": "AI生成的指导",
        "badgeRules": "规则引擎生成的指导"
      },
      "jurisdiction": {
        "title": "您的案件在哪个州？",
        "label": "您的州",
        "placeholder": "选择您的州...",
        "states": {
          "AL": "Alabama",
          "AK": "Alaska",
          "AZ": "Arizona",
          "AR": "Arkansas",
          "CA": "California",
          "CO": "Colorado",
          "CT": "Connecticut",
          "DE": "Delaware",
          "FL": "Florida",
          "GA": "Georgia",
          "HI": "Hawaii",
          "ID": "Idaho",
          "IL": "Illinois",
          "IN": "Indiana",
          "IA": "Iowa",
          "KS": "Kansas",
          "KY": "Kentucky",
          "LA": "Louisiana",
          "ME": "Maine",
          "MD": "Maryland",
          "MA": "Massachusetts",
          "MI": "Michigan",
          "MN": "Minnesota",
          "MS": "Mississippi",
          "MO": "Missouri",
          "MT": "Montana",
          "NE": "Nebraska",
          "NV": "Nevada",
          "NH": "New Hampshire",
          "NJ": "New Jersey",
          "NM": "New Mexico",
          "NY": "New York",
          "NC": "North Carolina",
          "ND": "North Dakota",
          "OH": "Ohio",
          "OK": "Oklahoma",
          "OR": "Oregon",
          "PA": "Pennsylvania",
          "RI": "Rhode Island",
          "SC": "South Carolina",
          "SD": "South Dakota",
          "TN": "Tennessee",
          "TX": "Texas",
          "UT": "Utah",
          "VT": "Vermont",
          "VA": "Virginia",
          "WA": "Washington",
          "WV": "West Virginia",
          "WI": "Wisconsin",
          "WY": "Wyoming",
          "DC": "District of Columbia",
          "federal": "联邦"
        },
        "back": "返回",
        "continue": "继续"
      },
      "caseDetails": {
        "title": "您面临什么指控？",
        "selectedCharges": "已选择的指控：",
        "ohioCoverageNotice": "俄亥俄州的指控列表仍在补充中。列表中可能缺少许多罪名。如果列表中没有您的指控，请勿选择其他罪名代替。",
        "floridaCoverageNotice": "佛罗里达州的指控列表仍在补充中。列表中可能缺少许多罪名。如果列表中没有您的指控，请勿选择其他罪名代替。",
        "legacyChargeNotice": "保存的指控选择已过时或过于宽泛，无法确定当前罪名。请从下面的列表中选择确切指控；在此之前，我们只能提供一般性支持，不能提供针对具体指控的支持。",
        "reselectionTitle": "选择确切指控",
        "reselectionChoose": "选择",
        "filterLabel": "按类别筛选（可选）",
        "filterPlaceholder": "所有类别",
        "allCategories": "所有类别",
        "searchLabel": "搜索指控",
        "searchPlaceholder": "输入关键词进行搜索（例如：逃票、酒驾、盗窃……）",
        "coverageNotice": "指控信息的覆盖范围有限，且因州而异。我们正在审查资料来源并扩大可用范围。在更新来源核查期间，部分指控可能暂时无法选择。某项指控未列出，并不意味着该指控无效或已被撤销。",
        "catalogLoading": "正在加载可选指控…",
        "catalogLoadFailed": "无法加载完整的指控列表。请重试。系统不会显示不完整的列表。",
        "catalogUnavailable": "在核实当前有效资料来源的可用性期间，该州暂时无法选择指控。更改搜索内容不会恢复列表。请稍后再查看。",
        "catalogRetry": "重新检查",
        "noResults": "未找到指控。请尝试其他搜索词或类别。",
        "selectLabel": "选择所有适用于您案件的指控：",
        "stateCharges": "州指控",
        "federalCharges": "联邦指控",
        "showMore": "显示另外 {{count}} 项指控……",
        "hasAttorneyLabel": "我已经有律师或公设辩护人",
        "juryInstruction": "陪审团指示",
        "juryInstructionTooltip": "这些是陪审团审理您的案件时必须遵循的具体法律标准，说明检察官必须为每项指控证明哪些事实。",
        "juryInstructionAriaLabel": "什么是陪审团指示？",
        "back": "返回",
        "continue": "继续"
      },
      "status": {
        "title": "当前状态",
        "caseStageLabel": "您的案件处于哪个阶段？",
        "caseStageplaceholder": "选择当前阶段...",
        "stages": {
          "arrest": "刚被逮捕／正在接受调查",
          "arraignment": "提审已安排或已完成",
          "pretrial": "审前程序",
          "trial": "审判已安排或正在进行",
          "sentencing": "量刑阶段",
          "appeal": "上诉程序",
          "unsure": "不确定"
        },
        "custodyLabel": "您目前是否被拘留？",
        "custodyPlaceholder": "选择您的拘留状态...",
        "custodyOptions": {
          "yes": "是的，正在被拘留",
          "bail": "缴纳保释金后获释",
          "recognizance": "具结释放（无需缴纳保释金）",
          "no": "没有，我未被拘留",
          "unsure": "我不确定"
        },
        "back": "返回",
        "submitButton": "获取我的法律指导",
        "continue": "继续"
      },
      "background": {
        "title": "您的情况",
        "description": "以下问题均可跳过。您的回答有助于我们找出可能影响住房、福利或职业执照的事项。",
        "priorUnsure": "不确定／不愿回答",
        "preferNot": "不愿回答",
        "supervisionQuestion": "您目前是否处于缓刑或假释期间？",
        "supervisionOptions": {
          "none": "否",
          "probation": "是，缓刑",
          "parole": "是，假释",
          "both": "是，两者都有",
          "unsure": "不确定"
        },
        "citizenshipQuestion": "您的公民身份或移民身份是什么？",
        "citizenshipOptions": {
          "citizen": "美国公民",
          "non_citizen": "非美国公民（绿卡、签证、DACA 等）"
        },
        "childrenQuestion": "您是否在照顾未成年子女？",
        "licenseQuestion": "您是否持有职业执照？",
        "licenseExamples": "（如护士、教师、商用驾驶员或承包商执照）",
        "housingQuestion": "您是否住在公共住房或补贴住房中？",
        "priorLabel": "以往定罪记录",
        "childrenLabel": "您照顾的未成年子女",
        "licenseLabel": "职业执照",
        "housingLabel": "公共住房或补贴住房",
        "supervisionLabel": "缓刑或假释",
        "citizenshipLabel": "公民身份或移民身份",
        "priorQuestion": "您以前是否被判过罪？",
        "priorYes": "是",
        "priorNo": "否",
        "schoolZoneQuestion": "起诉文件是否提到学校、学校场地或其他与地点有关的毒品指控？",
        "schoolZoneDescription": "此问题为可选项。只有在起诉文件或律师指出这一问题时才选择“是”；不要仅凭指控名称猜测。",
        "selectOption": "选择一个选项",
        "schoolZoneOptions": {
          "yes": "是，文件中提到了",
          "no": "否，文件中没有提到",
          "unsure": "不确定／不愿回答"
        }
      },
      "additionalDetails": {
        "title": "补充信息（可选）",
        "description": "您提供的细节越多，AI 就越能为您的具体情况提供有针对性的指导。所有字段均为可选，您可以跳过任何不愿回答的问题。",
        "incidentLabel": "发生了什么？请用您自己的话描述事件经过",
        "incidentPlaceholder": "例如：我下班开车回家时被警察拦下了。他们说我开车摇摆不定，但我只是为了躲开一个坑洼才打了一下方向盘……",
        "concernsLabel": "您最担心什么？",
        "concernsSubtitle": "选择所有适用的选项。这有助于我们提供相关资源。",
        "concernsCategories": {
          "employment": {
            "label": "工作影响",
            "description": "失业、工作安排、背景调查"
          },
          "childcare": {
            "label": "儿童照顾",
            "description": "监护权问题、儿童福利机构介入"
          },
          "familyCare": {
            "label": "家庭照顾",
            "description": "照顾年迈父母或受扶养人"
          },
          "housing": {
            "label": "住房",
            "description": "被驱逐风险、租约问题、住房稳定"
          },
          "finances": {
            "label": "财务与福利",
            "description": "法律费用、罚款、福利保障与经济恢复"
          },
          "transportation": {
            "label": "交通",
            "description": "驾照被暂停、上班或上庭出行"
          },
          "mentalHealth": {
            "label": "心理健康与治疗",
            "description": "成瘾治疗、心理健康咨询和压力支持"
          },
          "personalHealth": {
            "label": "个人健康",
            "description": "在案件期间管理药物和健康状况"
          },
          "immigration": {
            "label": "移民身份",
            "description": "签证、绿卡以及对被驱逐出境的担忧"
          },
          "reputation": {
            "label": "名誉",
            "description": "公开记录、社会或职业方面的污名"
          },
          "courtLogistics": {
            "label": "法庭事务",
            "description": "何时何地出庭，以及需要了解什么"
          },
          "diversionPrograms": {
            "label": "分流项目",
            "description": "可能帮助您避免定罪或减轻指控的替代途径"
          },
          "reentry": {
            "label": "重返社会资源",
            "description": "服刑后恢复身份证件、寻找住房和工作，以及恢复投票权所需的资源"
          }
        },
        "noConcernsSelected": "如果没有适用选项，可以跳过此项",
        "back": "返回",
        "submit": "获取我的法律指导",
        "next": "下一步"
      },
      "caseStageWarning": {
        "title": "未选择案件阶段",
        "description": "您尚未选择案件阶段。系统将默认以逮捕阶段为准，这可能与您的实际情况不符。您可以返回选择阶段，或直接继续使用逮捕阶段。",
        "continueAnyway": "继续使用逮捕阶段",
        "goBack": "返回并选择"
      },
      "civilEmergencies": {
        "title": "现在正在发生什么？",
        "subtitle": "对于您提到的每个方面，请告诉我们是否已经发生了什么情况。这样我们可以标出最需要及时处理的事项。",
        "noConcerns": "现在可以生成您的指引了。",
        "back": "返回",
        "generate": "获取我的法律指导",
        "housing": {
          "question": "关于您的住房，是否已经发生了什么情况？",
          "none": "目前还没有发生任何情况",
          "active": "我收到了房东的信件、通知或电话",
          "emergency": "驱逐或终止租约的程序已经开始"
        },
        "employment": {
          "question": "关于您的工作，您目前是什么情况？",
          "none": "我的雇主还不知道我被逮捕了",
          "active": "我的雇主知道了，但目前还没有采取行动",
          "emergency": "我已被停职、安排休假或解雇"
        },
        "dependents": {
          "question": "关于您的子女或受扶养人，您目前是什么情况？",
          "none": "他们有人照料，目前没有任何问题",
          "active": "我不确定在我处理这件事期间由谁照顾他们",
          "emergency": "儿童福利机构已经介入或联系过我"
        },
        "immigration": {
          "question": "关于移民，是否已经发生了什么情况？",
          "none": "没有正在进行的移民程序",
          "active": "我有正在处理的移民案件，或有待解决的移民身份问题",
          "emergency": "我收到移民通知、拘留通知或 ICE 联系"
        }
      },
      "privilegeWarning": {
        "title": "您无需说明发生了什么",
        "criminalWarning": "您在此输入的任何内容都不属于私人或保密信息，也不受律师-委托人特权保护。",
        "notPrivate": "无需了解发生了什么，本工具也能帮助您。即使不提供案件细节，我们也可以向您说明您的权利、接下来会发生什么、应该联系谁以及可以期待什么。",
        "recommendation": "对大多数人来说，更安全的选择是跳过此栏。您收到的指导仍会根据您的具体指控、案件阶段和所在州提供。",
        "governmentWarning": "如果您分享详细情况，您的消息会由 Anthropic 的 AI 处理，通常会在 30 天内删除，但出于安全或法律要求可能会保留更久。如果法院或政府机构提出请求，这些内容可能被披露。",
        "continueAnyway": "我明白了，仍然添加详情",
        "skipAndGetGuidance": "不分享详情，直接获取指导",
        "findLawyer": "帮我找一位律师"
      },
      "clearSession": {
        "button": "清除我的会话",
        "confirm": "清除案件数据？",
        "description": "这会请求删除本次浏览器会话的案件指引。请等待确认。",
        "cancel": "取消",
        "cleared": "会话已成功清除"
      }
    },
    "dashboard": {
      "title": "法律指导仪表盘",
      "generatedOn": "生成日期",
      "hideDetails": "隐藏详情",
      "showDetails": "显示详情",
      "newSession": "开始新会话",
      "close": "关闭",
      "print": "打印",
      "exportPDF": "导出PDF",
      "nextStep": {
        "label": "从这里开始",
        "title": "查看您的实用下一步",
        "description": "先查看实用计划，然后使用时间线和截止日期为接下来的事项做好准备。",
        "button": "查看实用计划"
      },
      "summary": {
        "charges": "指控",
        "jurisdiction": "你的州",
        "currentStage": "当前阶段",
        "progress": "进度",
        "actionsCompleted": "已完成的操作",
        "protected": "已保护"
      },
      "criticalAlerts": {
        "title": "紧急提醒 - 需要立即行动"
      },
      "upcomingDeadlines": {
        "title": "即将到来的截止日期"
      },
      "immediateActions": {
        "title": "现在最重要的事",
        "completed": "已完成：{{count}}/{{total}}项操作"
      },
      "practicalPlan": {
        "title": "先从实用步骤开始",
        "subtitle": "先处理今天能做的事，让日常生活和下一次预约更容易应对。",
        "organize": "将法庭文件、预约详情和重要联系人放在同一个地方。",
        "calendar": "将文件中列出的即将到来的预约和出庭日期记入日历。",
        "everydaySupport": "今天选择处理一项日常需求：住房、食物、工作、托儿、交通或身心健康。",
        "completed": "已完成：{{count}}/{{total}} 个实用步骤",
        "resourcesTitle": "查找支持与信息",
        "findLegalHelp": "寻找法律帮助",
        "findLegalHelpDescription": "查找您附近的公设辩护人或法律援助。",
        "findCourt": "查找您的法院",
        "findCourtDescription": "查询法院网站、地址和联系信息。",
        "lifeSupport": "获得生活与家庭支持",
        "lifeSupportDescription": "查找住房、食物、工作、交通、托儿或身心健康方面的帮助。",
        "legalInformationTitle": "可了解的案件信息",
        "legalInformationDescription": "以下是可能重要的一般法律主题，并非针对您个人的指示。律师可以说明这些信息如何适用于您的情况。",
        "talkToLawyer": "涉及您案件的具体决定，请咨询合格律师。"
      },
      "caseTimeline": {
        "title": "案件时间线",
        "progress": "案件进展",
        "current": "当前"
      },
      "estimateDeadlines": {
        "notice": "这些时间框架是一般性估计，您所在州的确切截止日期可能有所不同。请查阅您的法庭文件或您所在州的法院网站，以了解您案件的实际日期。",
        "findCourt": "查找您所在州的法院网站"
      },
      "uncertaintyDisclosures": {
        "defaultCharge": {
          "area": "此指控类型无详细指导",
          "note": "我们没有针对此特定指控类型的详细指导。所显示的信息是一般性的，适用于大多数刑事案件。熟悉您所在州此类指控的律师将能提供更具体的指导。"
        },
        "dmiHearingVariation": "DMV听证申请期限及其起算事件因州和通知类型而异。相关通知和州DMV信息说明适用的程序。",
        "publicDefenderIncome": "近似值——资格由法院决定，而非由这些数字决定。"
      },
      "nextSteps": {
        "title": "下一步"
      },
      "yourRights": {
        "title": "你的权利"
      },
      "localResources": {
        "title": "当地资源"
      },
      "evidenceToGather": {
        "title": "可与律师讨论的证据事项",
        "warning": "证据应如何处理取决于您案件的事实和相关法律。以下主题可帮助您在作出与证据有关的决定前，准备向合格律师提出的问题。"
      },
      "importantWarnings": {
        "title": "重要警告"
      },
      "courtPreparation": {
        "title": "出庭准备"
      },
      "actionsToAvoid": {
        "title": "行动前可讨论的问题",
        "description": "以下主题可能影响案件。它们是一般信息，并非针对您个人的指示；律师可以就您情况中的选择提供建议。"
      },
      "warningsAndPrep": {
        "thingsToReview": "可了解的事项",
        "courtInformation": "可了解的法庭信息"
      },
      "supportResources": {
        "title": "为您提供的支持资源",
        "subtitle": "根据您告诉我们的担忧，以下资源可能对您有帮助：",
        "viewAll": "查看所有支持资源"
      },
      "privacyNotice": {
        "title": "你的隐私受到保护",
        "text": "本指导根据你的输入生成。案件记录暂存在服务器内存而非永久案件数据库中，通常在6小时内或服务重启时清除。",
        "encrypted": "数据传输过程加密；临时记录保存在服务器内存中",
        "autoDelete": "案件记录通常在6小时内从内存过期",
        "piiRedacted": "在 AI 处理前，系统会尝试自动遮盖常见身份信息",
        "deleteNow": "立即删除我的数据",
        "deleteNote": "清除此标签页中用于恢复的回答，并请求 OpenDefender 删除案件数据。服务商另有数据保留规则。"
      }
    }
  },
  "getStartedMenu": {
    "main": {
      "title": "你需要什么帮助？",
      "caseGuidance": {
        "title": "获取案件指导",
        "description": "基于你的情况提供个性化法律指导"
      },
      "immigration": {
        "title": "移民执法",
        "description": "ICE遭遇和驱逐出境时的权利"
      },
      "legalRights": {
        "title": "法律权利信息",
        "description": "宪法权利和法律程序"
      },
      "legalAid": {
        "title": "法律援助资源与支持",
        "description": "查找法律帮助和支持服务"
      },
      "lawsRecords": {
        "title": "法律与文件",
        "description": "查找法规、判例法、法院记录和文件指南"
      },
      "attorneyTools": {
        "title": "律师工具",
        "description": "面向法律专业人士的文件起草和资源"
      },
      "resources": {
        "title": "资源",
        "description": "法律援助、支持服务、法律、法院记录和文件"
      }
    },
    "resourcesSubmenu": {
      "title": "资源",
      "backButton": "返回主菜单",
      "legalAid": "法律援助资源与支持",
      "lawsRecords": "法律与文件",
      "lifeSupport": "生活支持资源"
    },
    "legalRightsSubmenu": {
      "title": "法律权利信息",
      "backButton": "返回主菜单",
      "constitutionalRights": "你的法律权利",
      "criminalJusticeProcess": "刑事司法流程",
      "caseTimeline": "案件时间线与诉讼流程",
      "quickReference": "快速参考卡",
      "searchSeizure": "搜查与扣押",
      "assistingFriends": "帮助亲友",
      "legalGlossary": "法律术语表"
    },
    "legalAidSubmenu": {
      "title": "法律援助资源与支持",
      "backButton": "返回资源页",
      "publicDefender": "查找公设辩护人",
      "legalAidOrgs": "法律援助组织",
      "diversionPrograms": "转处计划",
      "recordsExpungement": "犯罪记录消除"
    },
    "lawsRecordsSubmenu": {
      "title": "法律与文件",
      "backButton": "返回资源页",
      "courtRecords": "法院记录搜索",
      "statutes": "法规搜索",
      "documentLibrary": "文件库"
    },
    "immigrationSubmenu": {
      "title": "移民执法",
      "backButton": "返回主菜单",
      "generalInfo": "一般信息",
      "situationalGuides": "情景指南",
      "knowYourRights": "了解你的权利",
      "findDetained": "查找被拘留的人",
      "findLawyer": "查找律师"
    }
  },
  "case": {
    "hero": {
      "title": "案件指导",
      "subtitle": "获取个性化指导",
      "description": "告诉我们你所在的州、所面临的指控，以及目前所处的法律程序阶段。了解这一阶段通常会发生什么，内容以通俗易懂的语言呈现。",
      "startButton": "开始使用",
      "startHere": "从这里开始",
      "alternativeStartPrefix": "也可以先查看",
      "alternativeOr": "或",
      "alternativeStartLabel": "最初24小时指南",
      "privacyNote": "你的回答暂存在服务器内存中，通常在6小时内过期"
    },
    "howItWorks": {
      "title": "个性化指导是如何运作的",
      "step1Title": "回答问题",
      "step1Desc": "告诉我们你的州、指控和目前的法律程序阶段",
      "step2Title": "整理信息",
      "step2Desc": "您的回答用于整理与所在州、指控和案件阶段有关的一般信息",
      "step3Title": "阅读案件指南",
      "step3Desc": "了解常见程序、可能的期限以及可与律师讨论的问题",
      "step4Title": "连接帮助",
      "step4Desc": "获取当地资源、律师和支持组织的信息"
    },
    "benefits": {
      "title": "你将获得什么",
      "nextStepsTitle": "程序概览",
      "nextStepsDesc": "关于您所在案件阶段通常会发生什么的一般信息",
      "deadlinesTitle": "重要截止日期",
      "deadlinesDesc": "可与通知及法院或机构信息核对的一般时间范围",
      "rightsTitle": "你的权利",
      "rightsDesc": "有关法律权利及其可能如何适用的信息",
      "resourcesTitle": "当地资源",
      "resourcesDesc": "你所在地区的公设辩护人、法律援助组织和支持服务",
      "warningsTitle": "重要警告",
      "warningsDesc": "可能需要针对具体案件咨询的常见法律问题",
      "legalInfoTitle": "法律信息",
      "legalInfoDesc": "法律说明及可用的来源链接；并不判断哪些法律适用于您的案件"
    },
    "loading": {
      "title": "正在生成案件路线图",
      "titleRules": "正在准备您的指导...",
      "stage0": "正在分析案件详情...",
      "stage20": "正在撰写案件路线图...",
      "stage55": "正在整理信息……",
      "stage88": "正在准备可用的来源链接……",
      "almostDone": "即将完成...",
      "complete": "完成",
      "cancel": "取消",
      "timedOutTitle": "处理时间超出预期",
      "timedOut": "案件指导请求完成时间过长。你的回答仍然保留着，因此无需重新开始即可重试。",
      "retryFailedTitle": "重试未能完成",
      "retryFailed": "这次尝试未能完成。你的回答仍然保留着，因此可以通过新的验证再次尝试。",
      "offlineRecoveryTitle": "您的设备似乎处于离线状态",
      "offlineRecovery": "由于您的设备没有网络连接，我们无法完成恢复。请重新连接互联网后再试。您的回答仍然保留着。",
      "recoveryTitle": "选择如何继续",
      "recoveryDescription": "你可以重试个性化指导，改用更快的规则路线图，或先查看你的回答。",
      "retryAI": "重试 AI 指导",
      "retryVerification": "请完成上方验证后重试 AI 指导。",
      "useRules": "使用更快的规则路线图",
      "reviewAnswers": "查看我的回答",
      "phaseLabel": "指导生成阶段",
      "generationPhase": "正在生成案件路线图",
      "sourceCheckPhase": "正在核对法律来源",
      "rulesPhase": "正在准备基于规则的路线图"
    },
    "privacy": {
      "title": "我们如何处理您的信息",
      "subtitle": "我们重视你的隐私。以下是我们如何保护你的信息。",
      "noStorageTitle": "临时处理",
      "noStorageDesc": "案件输入会使用临时服务器内存，并可能发送至 Anthropic 生成 AI 指导",
      "sessionOnlyTitle": "AI 服务提供商的数据保留期限",
      "sessionOnlyDesc": "如果您使用 AI 指引，Anthropic 保存您输入的内容和 AI 回复的时间可能比 OpenDefender 更长。",
      "autoDeleteTitle": "案件记录有效期",
      "autoDeleteDesc": "您在 OpenDefender 的案件记录通常会在约6小时后到期。服务重启时，记录可能提前失效。",
      "anonymousTitle": "无需公众账户",
      "anonymousDesc": "无需公众账户；会使用必要的会话 Cookie 和运营元数据",
      "disclaimer": "本工具仅提供一般性法律信息和指导。它不能替代专业法律建议。请务必就你案件的具体情况咨询合格的律师。",
      "getStartedButton": "立即开始",
      "learnRightsButton": "了解您的权利",
      "footerBanner": "我们使用6小时会话 Cookie 和临时内存案件记录。详情请参阅隐私政策。"
    },
    "exitWarning": {
      "title": "离开之前",
      "message": "你的个性化指导尚未导出。OpenDefender 不保留永久案件资料库，因此离开后浏览器中的副本可能丢失。临时记录和提供商记录遵循隐私政策。",
      "export": "导出",
      "proceed": "继续离开"
    },
    "clearSession": {
      "title": "清除会话数据",
      "message": "这会请求删除本次浏览器会话的案件指引，清除已打开标签页中的聊天记录和已保存的回答，停止正在生成的指引，并请求取消文档批处理任务。服务提供商和运行日志的保留期限请参阅隐私政策。",
      "confirm": "清除会话",
      "clearing": "正在清除…",
      "cancel": "取消",
      "localTitle": "已清除本地回答",
      "localMessage": "服务器未找到本次浏览器会话的有效记录。",
      "successTitle": "会话已清除",
      "successMessage": "已清除此浏览器会话中的案件指引。",
      "errorTitle": "错误",
      "errorMessage": "已清除此标签页中保存的回答。无法确认服务器是否已删除数据。请重试。"
    },
    "sessionExpired": {
      "answersCleared": "本次会话已结束。此标签页中保存的回答已清除。",
      "title": "您的会话已过期",
      "message": "由于 OpenDefender 的临时记录已到期或清除，此指导不再可访问。提供商和运营记录的保留期限详见隐私政策。",
      "cta": "开始新的问卷",
      "subtext": "您的新指导内容将同样详细，只需几分钟即可完成。"
    }
  },
  "rights": {
    "design": {
      "search": "搜查与扣押",
      "immigration": "您在寻找移民权利信息吗？",
      "explainer": {
        "title": "米兰达规则何时适用？",
        "intro": "按照自己的节奏，了解触发告知义务的两个条件。",
        "custody": "羁押",
        "interrogation": "讯问",
        "count": "第 {{step}} 步，共 {{total}} 步",
        "back": "上一步",
        "next": "下一步",
        "replay": "重新播放",
        "transcript": "阅读完整说明，无需动画",
        "note": "这是简化的说明，并非对您个人遭遇的判断。具体情境和例外很重要，包括公共安全例外。请就您的情况咨询律师。",
        "source": "来源：《美国宪法注释》· 羁押期间的讯问",
        "exceptions": "米兰达规则的例外",
        "steps": [
          {
            "title": "与警方交谈并不是唯一的判断标准。",
            "body": "米兰达规则的核心问题是羁押和讯问。仅仅与警员交谈，本身并不同时满足这两个条件。"
          },
          {
            "title": "需要考虑具体情境。",
            "body": "羁押通常涉及正式逮捕或程度相当的人身限制。法院会客观评估情况；并非所有扣留都构成米兰达规则意义上的羁押。"
          },
          {
            "title": "不仅仅是直接提问。",
            "body": "讯问包括提问及其功能上的等同行为：警方应当知道很可能引出自证其罪回答的言语或行动。"
          },
          {
            "title": "通常应在羁押期间讯问前告知权利。",
            "body": "这两个条件都很重要。判断米兰达规则是否适用需要考虑具体情境，而且存在例外。这幅图示无法判定个案中发生了什么。"
          }
        ]
      }
    },
    "hero": {
      "title": "了解你的法律权利",
      "subtitle": "了解你的法律权利是在法律系统中保护自己的第一步。",
      "nextStep": "查看权利速查参考",
      "nextStepDescription": "先查看速查参考，然后打开与您情况相关的详细内容。"
    },
    "quickRights": {
      "title": "每个人都应知道的基本权利",
      "silent": {
        "title": "沉默权",
        "description": "除了基本身份信息外，你不需要回答问题",
        "detailedExplanation": "法律保护你免于被迫说出对你案件不利的话。你只需要提供姓名和地址等基本信息——除此之外，你可以在没有律师在场的情况下拒绝回答警察的任何问题。你说的任何话都可能在法庭上被用来对付你，所以行使这项权利可以保护你不会说出可能损害你辩护的话，即使你认为自己是无辜的。"
      },
      "attorney": {
        "title": "律师权",
        "description": "如果你负担不起，可以获得免费的法律代理",
        "detailedExplanation": "法律保障您在刑事案件中有权获得律师代理。如果您请不起律师，法院必须免费为您指派公设辩护人——这适用于任何可能面临监禁的刑事案件。被捕后应立即在回答任何问题之前行使律师权。在第一次出庭时告诉法官您需要法院指派辩护律师。"
      },
      "phoneCall": {
        "title": "联系律师",
        "description": "获得律师帮助；通话规定因州和拘押设施而异",
        "detailedExplanation": `${reviewedRightsCopy.phoneDetail} ${reviewedRightsCopy.callsDetail}`
      },
      "knowCharges": {
        "title": "知情权",
        "description": "必须被告知对你的指控",
        "detailedExplanation": "您有权获知对您的指控。首次出庭通常在24至72小时内进行，取决于州和羁押状态；提审可能在之后进行。这并非全国统一期限。法院文书和律师可以帮助确认时间安排及适用规则。"
      }
    },
    "printableCards": {
      "title": "可打印的快速参考卡",
      "description": "保存或打印简明指南，了解您在与警察接触和常见法庭阶段中的权利。",
      "button": "打开可打印的权利卡片"
    },
    "detailedRights": {
      "title": "你的法律权利详解",
      "tabs": {
        "miranda": "米兰达警告",
        "arrest": "逮捕期间",
        "court": "在法庭上",
        "prison": "如果被定罪"
      },
      "miranda": {
        "title": "米兰达警告",
        "completeWarning": "完整的米兰达警告：",
        "warning1": "你有权保持沉默。",
        "warning2": "你所说的一切都可以而且将会在法庭上被用作对你不利的证据。",
        "warning3": "你有权请律师。",
        "warning4": "如果你请不起律师，将为你指定一位。",
        "warning5": "你是否理解我刚才宣读的这些权利？",
        "warning6": "了解这些权利后，你是否愿意与我交谈？",
        "whenApply": "米兰达警告的适用情况：",
        "apply1": "当你被警方拘留并且正在接受讯问时",
        "apply2": "不适用于交通拦停或自愿回答问题",
        "apply3": "必须在拘留讯问开始之前告知",
        "apply4": "你可以在讯问过程中随时行使这些权利",
        "alertTitle": "重要：",
        "alertText": "如果警察没有向你宣读米兰达警告，你在拘留期间所说的话可能不被法庭采纳，但这并不会自动撤销你的案件。"
      },
      "arrest": {
        "title": "逮捕期间的权利",
        "keyPoints": "逮捕期间需了解的事项：",
        "c1": "沉默权意味着在大多数州您不必回答超出基本身份信息以外的问题。行使该权利需要明确的口头声明。",
        "c2": "羁押讯问中的米兰达保障包括保持沉默和要求律师的权利；这些保障不以正式提出指控为前提。第六修正案规定的律师权在正式刑事程序开始时生效，而非仅因被捕就生效。这包括首次在司法官员面前出庭、被告知指控且人身自由受到限制的情形，即使尚未有大陪审团起诉或正式提审。在羁押讯问中明确要求律师后，讯问必须停止。警方通常不得在律师不在场时重新开始讯问；例外包括当事人主动重新交谈并有效放弃该权利，或羁押中断符合相关法律条件。",
        "c3": "在大多数情况下，不需要同意对您的人身、车辆或住所进行搜查。警察进行大多数搜查需要搜查令或法律认可的例外情况。",
        "c4": "对非法逮捕的抵抗——即使您认为逮捕是非法的——通常会带来额外的刑事指控。法院一贯认为，对非法逮捕的救济途径是事后的法律挑战，而非当场的抵抗。",
        "c5": "从被捕那一刻起对警察说的任何话都可以作为证据使用，无论意图如何。旨在解释情况的陈述往往会使情况复杂化。",
        "shouldDo": "你应该做的：",
        "do1": "保持冷静，不要抗拒逮捕",
        "do2": "让你的双手保持可见",
        "do3": "行使你的沉默权",
        "do4": "立即要求律师",
        "do5": "记住细节，之后告诉你的律师",
        "shouldNotDo": "你不应该做的：",
        "dont1": "不要跑或进行身体反抗",
        "dont2": "不要和警察争论",
        "dont3": "不要同意搜查",
        "dont4": "没有律师不要回答问题",
        "dont5": "不要签署任何文件",
        "policePowers": "逮捕期间的警察权力：",
        "power1": "可以搜查你和你身边区域以寻找武器/证据",
        "power2": "可以扣押视线范围内的物品",
        "power3": "如果在交通拦停中被逮捕，可以搜查你的车辆",
        "power4": "在大多数情况下，未经搜查令不能搜查你的手机"
      },
      "court": {
        "title": "法庭上的权利",
        "constitutional": "法律权利：",
        "right1": "获得公正和快速审判的权利",
        "right2": "获得公正、不偏不倚的陪审团的权利",
        "right3": "质询证人的权利",
        "right4": "提出辩护的权利",
        "right5": "对定罪提出上诉的权利",
        "burdenProof": "举证责任：",
        "burden1": "检察官必须证明有罪达到排除合理怀疑的标准",
        "burden2": "在被证明有罪之前，你被推定为无罪",
        "burden3": "你不需要证明自己的清白",
        "burden4": "你有权不出庭作证",
        "etiquetteTitle": "法庭礼仪：",
        "etiquetteText": "穿着得体，准时到达，法官进场时起立，称呼法官为\"法官大人\"，让你的律师代你发言。"
      },
      "prison": {
        "title": "被定罪后的权利",
        "continuing": "持续享有的权利：",
        "right1": "对定罪提出上诉的权利",
        "right2": "上诉时获得律师代理的权利",
        "right3": "在监狱中获得人道待遇的权利",
        "right4": "获得医疗服务的权利",
        "right5": "宗教信仰自由的权利",
        "right6": "与家人联络的权利（有一定限制）",
        "afterRelease": "释放后：",
        "after1": "可能需要接受缓刑或假释监管",
        "after2": "可能面临就业限制",
        "after3": "可能失去某些公民权利（投票权、持枪权）",
        "after4": "对非公民可能产生移民方面的后果",
        "after5": "可能申请犯罪记录消除或封存",
        "collateralTitle": "附带后果：",
        "collateralText": "刑事定罪可能影响就业、住房、专业执照、学生资助和移民身份。请与你的律师讨论这些问题。"
      }
    },
    "disclaimer": {
      "title": "重要：",
      "text": "本信息仅供一般性教育参考，不构成法律建议。使用本网站不产生律师-客户关系，本网站信息不受法律特权保护。各州法律不同。请就您的具体情况咨询持牌律师。",
      "needHelp": "需要紧急法律帮助？",
      "emergencyAid": "紧急法律援助",
      "caseGuidance": "获取案件指导"
    }
  },
  "immigration": {
    "common": {
      "importantLabel": "重要："
    },
    "hero": {
      "title1": "移民执法",
      "title2": "了解你的权利",
      "subtitle": "在ICE遭遇和驱逐出境程序中，公民和非公民都需要了解的基本权利信息",
      "nextStep": "查看紧急资源"
    },
    "criticalAlert": {
      "title": "关键提示：",
      "text": "这些权利适用于在美国的所有人，无论你的公民身份如何。即使在移民执法行动中，你也享有法律保护。"
    },
    "aosNotice": {
      "date": "政策更新 — 2026年5月",
      "title": "USCIS 更改了对美国境内绿卡申请的评估方式",
      "body": "2026年5月22日，USCIS发布政策备忘录PM-602-0199，表明调整身份——在美国境内申请绿卡——现在被视为非凡的自由裁量救济，而非标准福利。默认途径是在美国驻外大使馆或领事馆进行领事处理。这影响到目前在美国且有资格申请绿卡并计划在国内申请的人。即使符合所有法律要求的申请人也可能在此政策下被拒绝。",
      "cta": "移民律师可以解释这对具体情况意味着什么。"
    },
    "rapidResponse": {
      "title": "紧急：快速响应热线",
      "subtitle": "如果您或您认识的人正受到移民执法机构的针对，请立即拨打",
      "selectorLabel": "显示您所在地区的热线",
      "textTo": "发送短信至",
      "languagesLabel": "语言：",
      "verifiedLabel": "验证于",
      "nationalAlwaysTitle": "全国热线 — 全国可用",
      "fullDirectoryLink": "查看完整国家目录（NNIRR）",
      "lastVerifiedNote": "号码于2026年6月验证。如果号码有误，请联系我们。"
    },
    "emergencyRights": {
      "title": "ICE遭遇时的即时权利",
      "subtitle": "这些权利适用于所有人——公民、非公民、有身份者和无身份者",
      "constitutionalTitle": "你的法律权利",
      "constitutionalRights": {
        "silent": {
          "title": "沉默权：",
          "text": "你不必回答关于你的移民身份、国籍或出生地的问题。"
        },
        "refuseSearch": {
          "title": "拒绝搜查的权利：",
          "text": "你可以拒绝同意对你本人、随身物品、汽车或住宅的搜查。"
        },
        "attorney": {
          "title": "律师权：",
          "text": "你有权在回答问题之前与律师交谈。"
        },
        "interpreter": {
          "title": "翻译权：",
          "text": "你在诉讼程序中有权获得翻译。"
        }
      },
      "whatNotToDoTitle": "可能被用于对您不利的事项",
      "whatNotToDo": {
        "lie": {
          "title": "撒谎或提供虚假文件：",
          "text": "这是单独的联邦罪行，可在移民法庭上被用来对您不利。"
        },
        "run": {
          "title": "逃跑或反抗：",
          "text": "这可能导致额外的刑事指控，即使原来的拘留是非法的。"
        },
        "sign": {
          "title": "在不理解的情况下签字：",
          "text": "有些文件是自愿离境协议。签字前请要求时间咨询律师。"
        },
        "carryDocuments": {
          "title": "携带外国证件：",
          "text": "外国护照或身份证会给执法人员提供可用于执法程序的信息。只携带法律要求的证件。"
        }
      }
    },            "deportationPhases": {
      "title": "驱逐出境流程阶段",
      "subtitle": "了解移民执法程序的每个阶段",
      "phase1": {
        "title": "第一阶段：初次遇到 ICE",
        "rightsTitle": "您的权利：",
        "rights": {
          "askLeave": "询问您是否可以自由离开",
          "warrant": "在允许进入您的住所之前，要求查看搜查令",
          "silent": "对您的移民身份保持沉默",
          "attorney": "立即要求律师"
        },
        "expectTitle": "可能会发生什么：",
        "expect": {
          "approach": "ICE 探员可能会在您家、工作地点或公共场所接近您",
          "documents": "他们可能会要求您出示身份证件和移民文件",
          "adminWarrant": "行政令 ≠ 司法令",
          "detention": "如果他们认为您可以被驱逐，您可能会被拘留"
        }
      },
      "phase2": {
        "title": "第二阶段：移民拘留",
        "rightsTitle": "您在拘留中的权利：",
        "rights": {
          "phone": "有权打电话给家人和律师",
          "consulate": "有权联系您的领事馆（非公民）",
          "interpreter": "在程序中有权获得翻译",
          "charges": "有权被告知对您的指控",
          "bond": "有权要求保释金听证会（大多数情况下）"
        },
        "importantTitle": "重要须知：",
        "important": {
          "duration": "拘留可能持续数周、数月或更长时间",
          "nta": "您将收到出庭通知 (NTA)",
          "mandatory": "某些人必须被强制拘留",
          "bondAmount": "保释金金额差异很大（$1,500 - $25,000+）",
          "criminal": "某些刑事定罪会影响保释金资格"
        }
      },
      "phase3": {
        "title": "第三阶段：移民法庭诉讼",
        "rightsTitle": "法庭权利：",
        "rights": {
          "attorney": "有权聘请律师（自费）",
          "interpreter": "有权获得翻译",
          "examine": "有权查看对您不利的证据",
          "present": "有权提出证据和证人",
          "appeal": "有权对不利裁决提出上诉"
        },
        "outcomesTitle": "可能的结果：",
        "outcomes": {
          "relief": "免除驱逐：庇护、取消驱逐、身份调整",
          "voluntary": "自愿离境：自费离开美国",
          "removal": "驱逐令：强制驱逐出境",
          "continuances": "延期：案件因各种原因被推迟",
          "closure": "行政关闭：案件暂时关闭"
        }
      },
      "phase4": {
        "title": "第四阶段：上诉和最终驱逐",
        "rightsTitle": "上诉权利：",
        "rights": {
          "deadline": "必须在30天内向移民上诉委员会 (BIA) 提交上诉",
          "federal": "BIA 裁决后可能进行联邦法院审查",
          "stay": "上诉期间暂停驱逐（如已申请）",
          "motions": "在特定情况下可以提出重新审理/重新考虑的动议"
        },
        "processTitle": "最终驱逐流程：",
        "process": {
          "schedule": "最终命令下达后，ICE 安排驱逐日期",
          "period": "90天驱逐期（可延长）",
          "refusal": "某些国家可能拒绝接收被遣返者",
          "supervision": "部分人可能在监管下被释放",
          "bar": "未来可能被禁止入境美国数年"
        }
      }
    },
    "specialProtections": {
      "title": "特殊保护",
      "subtitle": "针对弱势群体的额外权利和保护",
      "usCitizens": {
        "title": "美国公民",
        "items": {
          "noDeportation": "不能被驱逐出境（宪法保护）",
          "detained": "如果身份受到质疑，可能会被拘留",
          "proof": "应随身携带公民身份证明",
          "contact": "如被拘留，立即联系家人/律师",
          "complaints": "如果权利受到侵犯，可以投诉"
        }
      },
      "vulnerable": {
        "title": "弱势群体",
        "pregnant": "孕妇：特殊羁押裁定",
        "nursing": "哺乳期母亲：扩展的家庭拘留替代方案",
        "minors": "未成年人：特殊程序和保护",
        "mentallyIll": "精神疾病患者：需要进行行为能力评估",
        "trafficking": "人口贩卖受害者：特殊签证保护"
      },
      "sanctuary": {
        "title": "庇护管辖区",
        "items": {
          "policies": "限制与 ICE 合作的地方政策",
          "notice": "ICE 行动的提前通知（某些地区）",
          "know": "了解您所在地区的政策",
          "canOperate": "ICE 仍然可以在庇护区域内执法",
          "contact": "联系当地移民权利组织"
        }
      }
    },
    "resources": {
      "title": "其他资源和联系方式",
      "subtitle": "移民紧急情况的重要电话号码和资源",
      "hotlines": {
        "title": "全国热线",
        "nif": {
          "name": "National Immigration Forum",
          "number": "1-800-954-6287",
          "description": "24/7 驱逐防御热线"
        },
        "aclu": {
          "name": "ACLU",
          "number": "Text \"IMMIGRANT\" to 88823",
          "description": "了解您的权利信息"
        },
        "doj": {
          "name": "DOJ Executive Office for Immigration Review",
          "number": "1-800-898-7180",
          "description": "律师名单和听证会信息"
        }
      },
      "locators": {
        "title": "查找服务",
        "iceDetainee": {
          "name": "ICE 被拘留者查找",
          "url": "ice.gov/detain/ice-ero/locate-detainee",
          "description": "查找被 ICE 拘留的人员"
        },
        "legalServices": {
          "name": "Immigration Advocates Network",
          "url": "immigrationadvocates.org/nonprofit/legaldirectory",
          "description": "查找免费和低费用的移民法律服务"
        },
        "consulate": {
          "name": "领事馆查找",
          "url": "state.gov/foreign-embassies",
          "description": "查找您所在国家在美国的领事馆"
        }
      },
      "prepareTitle": "提前准备",
      "prepare": {
        "plan": "制定家庭紧急计划",
        "documents": "将重要文件存放在安全的地方",
        "attorney": "记住移民律师的联系方式",
        "redCard": "随身携带写有您权利的移民\"红卡\"",
        "trustee": "指定一位信任的人来做儿童照顾决定"
      }
    },
    "finalCta": {
      "title": "获取更多帮助",
      "rights": "了解您的基本权利",
      "local": "查找当地资源"
    },
    "hub": {
      "detailedGuides": {
        "title": "详细指南",
        "subtitle": "关于特定移民主题的深入信息",
        "dacaCard": {
          "title": "DACA 和 TPS 信息",
          "description": "资格要求、续期截止日期以及身份失效后怎么办"
        },
        "raidsCard": {
          "title": "工作场所搜查",
          "description": "ICE 执法期间您的权利，以及雇主必须做什么"
        },
        "familyCard": {
          "title": "混合身份家庭规划",
          "description": "紧急计划、看护人授权、文件准备"
        },
        "bondCard": {
          "title": "保释金听证会",
          "description": "资格、听证流程以及被拒后怎么办"
        },
        "attorneyCard": {
          "title": "寻找和验证律师",
          "description": "避免欺诈、验证资质、寻找免费法律帮助"
        },
        "findDetainedCard": {
          "title": "查找被拘留者",
          "description": "使用 ICE 被拘留者查找工具，了解 A-Number、保释金信息和设施联系方式"
        },
        "kyrCard": {
          "title": "了解您的权利资料",
          "description": "可打印的红卡、ICE 遭遇应对脚本、搜查令识别指南"
        },
        "raidsToolkitCard": {
          "title": "社区搜查应对工具包",
          "description": "安全检查清单、紧急联系卡、针对不同情况的应对指南"
        }
      },
      "backButton": "返回移民中心"
    },
    "daca": {
      "badge": "移民保护",
      "title": "DACA 和 TPS 信息",
      "subtitle": "了解童年入境暂缓遣返 (DACA) 和临时保护身份 (TPS) 计划、资格要求和续期流程。",
      "disclaimer": "移民法经常变化。在采取行动之前，请务必在 USCIS.gov 或向移民律师确认当前要求。",
      "dacaSection": {
        "title": "DACA（童年入境暂缓遣返）",
        "whatIs": "什么是 DACA？",
        "whatIsText": "DACA 为儿童时期来到美国的个人提供临时免驱逐保护和工作许可。它不提供入籍或合法永久居留的途径。",
        "eligibility": "基本资格要求（于2012年设定，这些日期是固定的，不会随时间推移而变化）",
        "req1": "截至2012年6月15日未满31岁（即：1981年6月15日之后出生）",
        "req2": "16岁之前来到美国",
        "req3": "自2007年6月15日以来持续居住在美国",
        "req4": "2012年6月15日在美国境内",
        "req5": "目前在校、已毕业或拥有 GED",
        "req6": "无重罪、重大轻罪或3次以上轻罪",
        "renewal": "续期时间表",
        "renewalText": "DACA通常批准两年，续期并非自动进行。USCIS建议在到期前120至150天申请。处理延误可能导致保护和工作许可中断。待审的DACA续期申请不会自动延长已到期的工作许可。请在到期前核对USCIS最新指引并咨询移民律师。"
      },
      "tpsSection": {
        "title": "TPS（临时保护身份）",
        "whatIs": "什么是 TPS？",
        "whatIsText": "TPS 授予正在经历持续武装冲突、环境灾害或其他特殊情况的指定国家的公民。它提供临时合法身份和工作许可。",
        "countries": "当前指定国家",
        "countriesNote": "*名单可能会变化。请在 USCIS.gov 确认最新指定国家",
        "benefits": "TPS 福利",
        "benefit1": "TPS 有效期内免受驱逐",
        "benefit2": "就业授权文件 (EAD)",
        "benefit3": "可以申请旅行授权",
        "reregistration": "重新注册",
        "reregistrationText": "TPS 持有者必须在 USCIS 公布的每个重新注册期间进行重新注册。错过截止日期可能导致身份丧失。"
      },
      "statusLapse": {
        "title": "如果您的身份失效了怎么办？",
        "dontPanic": "了解身份失效",
        "dontPanicText": "身份失效并不意味着会立即被驱逐。请立即咨询移民律师，了解您的选择。",
        "gatherDocs": "收集文件",
        "gatherDocsText": "收集您所有的移民文件、持续居留证明以及 USCIS 的任何通信。这些对于任何补救措施都至关重要。",
        "seekHelp": "寻求法律帮助",
        "seekHelpText": "联系经认证的代表或移民律师。许多组织为 DACA/TPS 持有者提供免费或低费用咨询。"
      },
      "resources": "官方资源"
    },
    "raids": {
      "badge": "工作场所权利",
      "title": "工作场所搜查和您的权利",
      "subtitle": "了解 ICE 工作场所执法行动期间您的权利。了解执法人员能做什么和不能做什么有助于保护您。",
      "criticalAlert": "如果 ICE 现在在您的工作场所：",
      "criticalAlertText": "保持冷静。您有权利。不要逃跑。不要提供虚假文件。",
      "yourRights": {
        "title": "工作场所搜查期间您的权利",
        "silent": "沉默权",
        "silentText": "您不必回答关于您出生地、移民身份或如何进入美国的问题。",
        "refuse": "拒绝同意的权利",
        "refuseText": "您可拒绝自愿性的文件请求，但移民文件义务仍然适用：非公民在移民官要求时须出示随身携带的移民文件。成年人须携带已签发的登记文件。就业资格核实是另一程序。",
        "attorney": "律师权",
        "attorneyText": "在回答任何问题之前，您可以要求与律师交谈。",
        "basis": "知情权",
        "basisText": "如果被拘留，您可以询问原因并要求查看逮捕令或相关文件。"
      },
      "whatNotToDo": {
        "title": "可能被用于对您不利的事项",
        "run": "逃跑或躲藏",
        "runText": "逃跑可能在法庭上被用来对您不利，并可能导致额外的指控。",
        "falseDocs": "提供虚假文件",
        "falseDocsText": "使用虚假文件是联邦犯罪，可能导致监禁并阻碍未来的移民救济。",
        "lie": "谎报身份",
        "lieText": "向联邦执法人员提供虚假信息是单独的联邦罪行。保持沉默是更安全的选择。",
        "sign": "在不理解的情况下签署文件",
        "signText": "某些表格可能是自愿离境协议。签字前要求时间咨询律师。"
      },
      "employer": {
        "title": "雇主的义务",
        "mustProvide": "雇主必须提供的",
        "must1": "只有持有司法令（非行政令）才能进入非公共区域",
        "must2": "给员工合理时间咨询律师（如有）",
        "must3": "I-9检查通常须至少提前三个工作日通知雇主提交表格。有搜查令或传票时，检查可能无需该提前通知。",
        "canDo": "雇主可以做的",
        "can1": "要求查看搜查令并确认其由法官签署",
        "can2": "在允许进入非公共区域之前联系自己的律师",
        "can3": "记录搜查过程（执法人员姓名、警徽号码、采取的行动）",
        "can4": "在工作场所张贴\"了解您的权利\"信息"
      },
      "afterRaid": {
        "title": "工作场所搜查之后",
        "detained": "如果您被拘留",
        "detained1": "记住或写下您的 A-Number",
        "detained2": "联系家人告知您的位置",
        "detained3": "要求打电话 - 这是您的权利",
        "detained4": "不理解的文件不要签字",
        "detained5": "如果符合条件，要求保释金听证会",
        "notDetained": "如果您没有被拘留",
        "notDetained1": "记录您所目击的一切",
        "notDetained2": "记下警徽号码和执法人员姓名",
        "notDetained3": "咨询移民律师",
        "notDetained4": "向社区组织报告民权侵犯行为",
        "notDetained5": "制定家庭紧急计划"
      },
      "emergency": {
        "title": "紧急联系方式",
        "subtitle": "将这些号码保存在您的手机中",
        "nilc": "National Immigration Law Center",
        "aclu": "ACLU Immigrants' Rights"
      }
    },
    "family": {
      "badge": "家庭保护",
      "title": "混合身份家庭规划",
      "subtitle": "通过提前规划来保护您的家人。制定紧急计划、指定看护人并整理重要文件。",
      "planningAlert": "提前规划保护您的家人。",
      "planningAlertText": "即使什么都没有发生，有一个计划也能减轻压力，确保您的孩子得到照顾。",
      "documents": {
        "title": "需要准备的重要文件",
        "poa": {
          "title": "委托书",
          "description": "如果您被拘留，指定某人代您做出法律和财务决定。",
          "item1": "用于财务事项的一般委托书",
          "item2": "持久委托书（在丧失行为能力后仍然有效）",
          "item3": "通常需要公证才具有法律效力。各州要求不同，请核实所在州的规定。"
        },
        "caregiver": {
          "title": "看护人授权书",
          "description": "允许信任的人照顾您的孩子并做出日常决定。",
          "item1": "授权入学登记",
          "item2": "允许同意医疗治疗",
          "item3": "期限和医疗授权取决于所在州及所用表格。"
        },
        "guardianship": {
          "title": "监护人提名",
          "description": "如果您无法长期照顾孩子，指定您希望的监护人。",
          "item1": "法院会考虑但不一定遵循",
          "item2": "也要指定备选监护人",
          "item3": "通常需要公证。请核实所在州的具体要求。",
          "item4": "在加利福尼亚州，您还可以提名与您共享监护权的联合监护人，这是2026年一项法律专门为面临移民拘留或驱逐出境的父母扩大的选项。"
        }
      },
      "emergencyPlan": {
        "title": "制定家庭紧急计划",
        "communication": {
          "title": "通讯计划",
          "step1": "记住重要电话号码",
          "step1Text": "让孩子记住一位信任的成年人的电话号码，以防你们分开。",
          "step2": "建立联系人名单",
          "step2Text": "列出3-5位可以在紧急情况下联系的信任的人。将此名单分享给孩子的学校。",
          "step3": "暗号",
          "step3Text": "制定一个家庭暗号，信任的成年人在接孩子时使用。"
        },
        "documentPrep": {
          "title": "文件准备",
          "step1": "收集出生证明",
          "step1Text": "备份所有家庭成员的出生证明，包括美国公民子女的。",
          "step2": "护照信息",
          "step2Text": "将所有护照（母国和美国（如适用））的副本保存在安全的地方。",
          "step3": "移民记录",
          "step3Text": "保存所有移民文件的副本，包括被拘留家庭成员的 A-Number。"
        }
      },
      "financial": {
        "title": "财务和实际考虑事项",
        "bank": "银行账户",
        "bankText": "将信任的人添加到您的银行账户，或开设联名账户，以便您被拘留时可以支付账单。",
        "property": "房屋使用",
        "propertyText": "将备用钥匙留给信任的邻居或朋友。记录家中重要物品的位置。",
        "medical": "医疗信息",
        "medicalText": "将孩子的药物、过敏情况和医生联系方式清单与看护人授权书放在一起。"
      },
      "generator": {
        "title": "照护人授权表格",
        "description": "选择所在州，查看政府发布的照护人授权表格。这些文件不能替代用于长期监护的监护人提名。"
      },
      "freeHelp": "可获得的免费帮助：",
      "freeHelpText": "许多移民援助组织提供免费的家庭紧急规划帮助。请联系您当地的法律援助组织或移民权利团体，获取帮助来准备这些文件。"
    },
    "documentChecklist": {
      "title": "重要文件清单",
      "all": "全部",
      "progress": "进度",
      "privacy": "您的进度仅保存在您的设备上，我们不会将数据发送到服务器。",
      "storageTips": "存储建议",
      "tip1": "制作数字副本并存储在安全的云存储中",
      "tip2": "将副本交给不与您同住的可信赖人员",
      "tip3": "考虑将原件存放在银行保险柜中",
      "tip4": "切勿同时携带所有原始文件",
      "printBtn": "打印清单",
      "printTitle": "重要文件清单",
      "critical": "关键",
      "high": "重要",
      "medium": "一般"
    },
    "bond": {
      "badge": "拘留与释放",
      "title": "移民保释金听证会",
      "subtitle": "了解保释金流程、资格要求以及如何为移民法庭的保释金听证会做准备。",
      "importantAlert": "并非所有人都有资格获得保释金。某些人必须被强制拘留。移民律师可以帮助确定资格。",
      "whatIsBond": {
        "title": "什么是移民保释金？",
        "delivery": {
          "title": "交付保释金",
          "description": "允许在移民案件审理期间从拘留中释放。当事人必须出席所有听证会。",
          "amount": "典型金额：",
          "amountValue": "$1,500 - $25,000+",
          "setter": "由谁设定：",
          "setterValue": "ICE 或移民法官"
        },
        "voluntary": {
          "title": "自愿离境保释金",
          "description": "允许某人自费自愿离开美国。如果在截止日期前离境，保释金将退还。",
          "amount": "典型金额：",
          "amountValue": "$500 - $5,000",
          "benefit": "好处：",
          "benefitValue": "避免被驱逐令"
        }
      },
      "eligibility": {
        "title": "保释金资格",
        "mayBeEligible": "可能有资格",
        "eligible1": "没有严重犯罪记录的人",
        "eligible2": "不被视为逃跑风险的人",
        "eligible3": "与社区有紧密联系的人",
        "eligible4": "有美国公民家庭成员的人",
        "eligible5": "有稳定就业历史的人",
        "mandatoryDetention": "§ 1226(c)及相关法律规定的强制拘留",
        "mandatory1": "严重重罪定罪",
        "mandatory2": "某些毒品犯罪",
        "mandatory3": "枪支犯罪",
        "mandatory4": "与恐怖主义相关的指控",
        "mandatory5": "2025年《莱肯·赖利法》新增§ 1226(c)(1)(E)：须符合§ 1182(a)(6)(A)、(6)(C)或(7)规定的特定不得入境事由，并因入室盗窃、盗窃、窃盗、商店行窃、袭击执法人员或造成死亡或严重身体伤害的犯罪被逮捕、指控、定罪或作出符合法定要求的承认。不一定需要定罪。"
      },
      "process": {
        "title": "保释金听证会流程",
        "step1": "申请保释金听证会",
        "step1Text": "您或您的律师必须向移民法官申请保释金听证会。ICE 也可能设定初始保释金金额，该金额可以被质疑。",
        "step2": "收集证据",
        "step2Text": "准备证明社区联系的文件：家人的信、就业证明、租约、水电费账单、税单和品格证明信。",
        "step3": "出席听证会",
        "step3Text": "法官将考虑您是否有逃跑风险或对社区构成威胁。有律师代理会显著改善结果。",
        "step4": "支付保释金",
        "step4Text": "如果获批，保释金必须通过 ICE（而非法庭）支付。家人或朋友可以代您支付。一些组织提供保释金基金。"
      },
      "denied": {
        "title": "如果保释金被拒",
        "options": "您还有其他选择",
        "option1": "向移民上诉委员会 (BIA) 提出上诉",
        "option2": "如果情况发生变化，申请重新考虑",
        "option3": "向联邦法院提交人身保护令申请",
        "timeline": "时间线",
        "time1": "BIA 上诉必须在30天内提交",
        "time2": "BIA 裁决可能需要数月",
        "time3": "请立即咨询律师"
      },
      "resources": {
        "title": "保释金基金资源",
        "subtitle": "付不起保释金？这些组织也许可以帮助您：",
        "bailFund": "National Bail Fund Network",
        "bailFundText": "帮助家庭支付移民保释金的地方保释金基金目录。",
        "raices": "RAICES Bond Fund",
        "raicesText": "总部位于得克萨斯州的RAICES目前仅为其获准保释的在押客户提供保释基金支持。请直接联系RAICES确认代理、服务地区、资格及可用资金；援助并无保证。"
      }
    },
    "attorney": {
      "badge": "法律代理",
      "title": "寻找和验证移民律师",
      "subtitle": "如何找到合法的移民法律帮助并保护自己免受欺诈。",
      "scamWarning": "小心 Notario 欺诈！",
      "scamWarningText": "在美国，\"notarios\" 没有资格提供法律建议。只有持牌律师和 DOJ 认证的代表才能在移民法庭代表您。",
      "whoCanHelp": {
        "title": "谁可以合法帮助处理移民案件？",
        "attorneys": {
          "title": "持牌律师",
          "description": "获得任何美国州律师执照的律师都可以在移民事务中代表您，即使他们是在另一个州获得执照的。",
          "item1": "可以在法庭上代表您",
          "item2": "可以向 USCIS 提交申请",
          "item3": "受职业道德规则和纪律约束"
        },
        "accredited": {
          "title": "DOJ 认证代表",
          "description": "经过培训并获得司法部授权代表移民的非律师。他们在认可的组织中工作。",
          "item1": "通常提供免费或低费用服务",
          "item2": "可以在移民法庭代表您",
          "item3": "在非营利组织工作"
        }
      },
      "verify": {
        "title": "如何验证移民律师",
        "stateBar": {
          "title": "查询州律师协会",
          "description": "每个州都有律师协会网站，您可以在那里验证律师是否持有执照且信誉良好。",
          "link": "ABA Bar Directory"
        },
        "eoir": {
          "title": "EOIR 认可名单",
          "description": "DOJ 维护着一份获授权提供移民服务的认可组织和认证代表名单。",
          "link": "EOIR Roster"
        },
        "aila": {
          "title": "AILA 律师搜索",
          "description": "美国移民律师协会 (AILA) 有一个专门从事移民法的会员律师目录。",
          "link": "AILA Lawyer Search"
        }
      },
      "redFlags": {
        "title": "危险信号：移民欺诈的迹象",
        "warnings": {
          "title": "警告信号",
          "item1": "保证特定结果或批准",
          "item2": "声称与 USCIS 或法官有特殊关系",
          "item3": "要求您签署空白表格",
          "item4": "不提供书面合同",
          "item5": "鼓励您在申请中撒谎",
          "item6": "扣留您的原始文件",
          "item7": "使用 \"notario\" 或 \"移民顾问\" 的头衔"
        },
        "legitimate": {
          "title": "合法律师的特征",
          "item1": "提供书面收费协议",
          "item2": "诚实地解释风险和可能的结果",
          "item3": "给您所有提交文件的副本",
          "item4": "归还您的原始文件",
          "item5": "回复您的问题和电话",
          "item6": "可以通过州律师协会或 EOIR 验证",
          "item7": "让您自己审查和签署表格"
        }
      },
      "freeHelp": {
        "title": "免费和低费用法律帮助",
        "organizations": "法律援助组织",
        "org1": "Catholic Charities 移民服务",
        "org2": "CLINIC (Catholic Legal Immigration Network)",
        "org3": "当地法律援助协会",
        "org4": "法学院移民诊所",
        "findingHelp": "寻找帮助",
        "find1": "搜索 ImmigrationAdvocates.org",
        "find2": "联系您当地的律师协会",
        "find3": "咨询社区组织"
      },
      "reportFraud": {
        "title": "举报移民欺诈",
        "subtitle": "如果您是移民欺诈的受害者，请举报：",
        "ftc": "FTC Complaint",
        "eoir": "EOIR Complaint"
      }
    }
  },
  "courtRecords": {
    "design": {
      "viewDocket": "查看案卷",
      "searching": "正在搜索法院记录…",
      "fullAccess": "结果来自 RECAP 档案库和判例数据库。",
      "limitedAccess": "目前无法完整访问 RECAP，搜索结果可能有限。",
      "about": "关于 RECAP",
      "locator": "查找法院",
      "sources": "数据来源"
    },
    "hero": {
      "title": "法庭记录搜索",
      "subtitle": "从 RECAP Archive 和判例法数据库中搜索免费的法庭记录"
    },
    "freeFirstAlert": {
      "title": "免费优先政策：",
      "text1": "我们首先搜索免费的 RECAP Archive。如果文件无法免费获取，我们会告诉您在 PACER（收费）上哪里可以找到。安装",
      "linkText": "RECAP 浏览器扩展",
      "text2": "可以将您的 PACER 购买内容自动保存到免费档案中。"
    },
    "searchParams": {
      "title": "搜索条件",
      "description": "请至少输入一个搜索条件",
      "searchTerm": "搜索词",
      "searchTermPlaceholder": "关键词、当事人名称...",
      "caseName": "案件名称",
      "caseNamePlaceholder": "Smith v. Jones",
      "docketNumber": "案卷编号",
      "docketNumberPlaceholder": "1:20-cv-12345",
      "searchButton": "搜索法庭记录",
      "semanticSearchLabel": "AI 语义搜索",
      "semanticSearchNew": "新功能",
      "semanticSearchOnDesc": "使用自然语言按含义和意图查找案件",
      "semanticSearchOffDesc": "使用关键词匹配搜索案件名称和案卷编号",
      "semanticSearchPlaceholder": "描述您要查找的内容..."
    },
    "results": {
      "title": "搜索结果",
      "totalResults": "{{count}} 条结果",
      "noResults": "未找到结果",
      "searchFailed": "搜索失败。请重试或调整搜索条件。",
      "recapSection": "RECAP Archive - 联邦法庭文件 ({{count}})",
      "opinionsSection": "判例法意见 ({{count}})",
      "filed": "提交日期：{{date}}",
      "decided": "裁决日期：{{date}}",
      "free": "免费",
      "viewOnPacer": "在 PACER 上查看",
      "viewOpinion": "查看意见书",
      "downloadFree": "免费下载 PDF",
      "natureOfSuit": "诉讼性质：",
      "assignedTo": "指派给：",
      "referredTo": "转交给：",
      "dateTerminated": "结案日期：",
      "citedBy": "被 {{count}} 个案件引用",
      "citations": "引用：",
      "status": "状态：",
      "precedentialStatus": "法院判决类型："
    },
    "partialFailure": {
      "title": "部分搜索失败：",
      "text": "某些搜索服务暂时不可用。",
      "recapFailed": "RECAP 案卷搜索失败。",
      "opinionsFailed": "判例法意见搜索失败。",
      "incomplete": "显示的结果可能不完整。"
    }
  },
  "statutes": {
    "feedback": {
      "emptyTitle": "未返回任何法规。",
      "emptyHint": "请尝试其他关键词或清除搜索。此处没有匹配结果，并不表示不存在相关法律。",
      "clear": "清除搜索",
      "searching": "正在搜索法规……",
      "results_one": "找到 {{count}} 条法规",
      "results_other": "找到 {{count}} 条法规",
      "source": "来源",
      "selectState": "选择州",
      "chooseState": "请选择一个州以查看可用的法规。",
      "citationLabel": "法规引文",
      "lookUp": "查询",
      "citationHint": "在上方输入引文，以查找 OpenLaws 提供的法规文本。"
    },
    "reader": {
      "heading": "刑事法律",
      "accent": "查阅原文",
      "intro": "按法律名称、引文或关键词搜索联邦和州刑事法律。",
      "example": "法律引文指向具体条文",
      "title": "编",
      "code": "《美国法典》",
      "section": "条",
      "query": "法律名称、引文或关键词",
      "search": "搜索",
      "federal": "联邦法律",
      "state": "州法律",
      "lookup": "实时查询",
      "glossary": "法律术语表",
      "counsel": "获得律师帮助的权利",
      "sources": "数据来源",
      "official": "官方来源",
      "summary": "摘要",
      "penalties": "处罚",
      "untitled": "未命名法规",
      "related": "相关页面"
    },
    "liveText": {
      "readLaw": "阅读法律",
      "hideStatuteText": "隐藏法规文本",
      "fetching": "正在从 OpenLaws 获取法规……",
      "viewOnOpenLaws": "在 OpenLaws 中查看",
      "source": "来源：OpenLaws · 实时法规文本",
      "unavailable": "此引文（{{citation}}）没有可用的完整法规文本。请咨询律师以了解法规的准确措辞。"
    },
    "errors": {
      "loadFailed": "法规搜索暂时不可用。请稍后重试。",
      "retry": "重试",
      "citationFailed": "官方文本服务商暂时不可用。请稍后重试引文查询。",
      "invalidCitation": "无法识别该引文格式。请尝试标准格式后重新搜索。",
      "citationNotFound": "未找到“{{citation}}”对应的法规。请调整引文格式或检查引文是否正确。"
    }
  },
  "recapExtensions": {
    "hero": {
      "title": "RECAP 浏览器扩展",
      "subtitle": "免费的浏览器工具，让法院记录更容易获取且更经济实惠"
    },
    "disclaimer": {
      "title": "第三方工具免责声明",
      "important": "重要提示：",
      "text": "RECAP 浏览器扩展由 Free Law Project（一个独立的非营利组织）开发和维护。虽然我们提供这些链接方便您使用，但请注意：",
      "items": {
        "security": "我们不对 RECAP 扩展的安全性、功能或隐私做法负责",
        "risk": "安装和使用这些扩展的风险由您自行承担",
        "availability": "我们不保证这些第三方工具的正常可用性或运行性能",
        "review": "请在安装前查阅 Free Law Project 的服务条款和隐私政策"
      },
      "acknowledge": "点击以下链接即表示您确认正在离开我们的网站并访问第三方服务。"
    },
    "whatIsRecap": {
      "title": "什么是 RECAP？",
      "subtitle": "RECAP 是 PACER 的倒写！",
      "description1": "RECAP 是一套浏览器扩展，使联邦法院记录免费且易于访问。当您使用 PACER（按页收费的联邦法院记录系统）时，RECAP 会自动将您购买的文件保存到免费的公共档案中。任何安装了 RECAP 的人都可以免费访问这些文件。",
      "description2": "数万名用户的贡献使得 RECAP 档案现在包含了数百万份联邦法院文件，否则需要付费才能访问。这是一个众包解决方案，使司法更加公开透明。",
      "developedBy": "由 Free Law Project 开发",
      "nonprofitDesc": "RECAP 由 Free Law Project 维护，这是一个 501(c)(3) 非营利组织，致力于通过技术、数据和倡导使法律材料更易于获取。"
    },
    "benefits": {
      "title": "为什么使用 RECAP？",
      "saveMoney": "节省费用",
      "saveMoneyDesc": "访问其他人已经购买的文件，减少您的 PACER 费用",
      "helpCommunity": "帮助社区",
      "helpCommunityDesc": "您从 PACER 购买的每份文件都会自动保存到免费档案中",
      "instantAccess": "即时访问",
      "instantAccessDesc": "在购买前直接在 PACER 中查看哪些文件是免费的",
      "openSource": "开源且注重隐私",
      "openSourceDesc": "由 Free Law Project 维护，这是一个致力于法律透明度的非营利组织"
    },
    "howItWorks": {
      "title": "工作原理",
      "step1": "为您的浏览器安装 RECAP 扩展",
      "step2": "当您搜索 PACER 时，来自 RECAP 的免费文件会被高亮显示",
      "step3": "如果您从 PACER 购买文件，RECAP 会自动将其保存到档案中",
      "step4": "其他 RECAP 用户可以免费访问该文件"
    },
    "install": {
      "title": "安装 RECAP",
      "subtitle": "选择您的浏览器安装扩展",
      "installFor": "为 {{browser}} 安装",
      "chromeDesc": "Chrome 网上应用店",
      "edgeDesc": "通过 Chrome 网上应用店",
      "firefoxDesc": "Firefox 附加组件",
      "safariDesc": "Mac App Store",
      "afterInstalling": "安装后：",
      "afterInstallingDesc": "扩展在后台自动运行。只需正常使用 PACER，RECAP 就会显示哪些文件是免费的，并将您的购买保存到档案中。"
    },
    "learnMore": {
      "title": "了解更多",
      "officialWebsite": "RECAP 官方网站",
      "browseArchive": "浏览 RECAP 档案",
      "aboutFreeLaw": "关于 Free Law Project",
      "searchArchive": "搜索 RECAP 档案"
    }
  },
  "legalGlossary": {
    "reader": {
      "heading": "法律术语。",
      "accent": "通俗解释。",
      "intro": "查找您在法院文书、谈话或指南中遇到的英文术语。可按名称或别称搜索。",
      "search": "查找法律术语",
      "topic": "主题",
      "allTopics": "所有主题",
      "all": "全部",
      "guide": "查看相关指南",
      "related": "相关资源",
      "rights": "了解您的权利",
      "resources": "所有资源",
      "guidance": "案件指南"
    },
    "hero": {
      "title": "法律术语表",
      "subtitle": "了解法律术语和概念，帮助您理解刑事司法系统"
    },
    "navigation": {
      "backToHome": "返回首页",
      "termsCount": "{{total}} 个术语中的第 {{count}} 个"
    },
    "search": {
      "placeholder": "搜索法律术语、定义或关键词...",
      "browseByLetter": "按字母浏览：",
      "filterByCategory": "按类别筛选：",
      "clearFilters": "清除所有筛选"
    },
    "terms": {
      "title": "法律术语和定义",
      "relatedTerms": "相关术语：",
      "commonUsage": "常见用法：",
      "examples": "示例：",
      "legalContext": "法律语境：",
      "aliases": "又称：",
      "categories": "类别："
    },
    "results": {
      "noResults": "未找到相关术语",
      "tryDifferentSearch": "请尝试不同的搜索词或清除筛选条件"
    }
  },
  "process": {
    "hero": {
      "title": "刑事司法流程时间线",
      "subtitle": "逮捕、首次出庭、审判和量刑的详细步骤指南"
    },
    "crossLinks": {
      "timeline": "互动指南 — 选择您的阶段查看权利和建议",
      "quickRef": "可打印的卡片，列出每个阶段的权利"
    },
    "alert": {
      "important": "重要提示：",
      "text": "具体的时间和步骤在每个州和不同案件中可能有所不同。请务必咨询真正的律师来获取针对您具体情况的帮助。"
    },
    "steps": {
      "yourRights": "您在此阶段的权利：",
      "whatToExpect": "需要了解的内容：",
      "step1": {
        "title": "逮捕",
        "description": "执法人员根据合理理由或逮捕令将您拘留。",
        "timeframe": "即时",
        "rights": [
          "沉默权",
          "律师权",
          reviewedRightsCopy.phoneShort,
          "被告知指控的权利"
        ]
      },
      "step2": {
        "title": "登记入册",
        "description": "在警察局进行处理，包括指纹采集、拍照和个人信息登记。",
        "timeframe": "1-3小时",
        "rights": [
          "有需要时获得医疗救助的权利",
          "联系律师或家人的权利",
          "获得人道对待的权利"
        ]
      },
      "step3": {
        "title": "首次出庭",
        "description": "第一次出庭，正式宣读指控并由您做出答辩。",
        "timeframe": "24-72小时",
        "rights": [
          "被告知指控的权利",
          "律师在场的权利",
          "要求公设辩护人的权利",
          "获得合理保释的权利"
        ]
      },
      "step4": {
        "title": "初步听证",
        "description": "法庭确定是否有合理理由认为您犯了罪。",
        "timeframe": "1-2周",
        "rights": [
          "质疑证据的权利",
          "盘问证人的权利",
          "律师代理的权利"
        ]
      },
      "step5": {
        "title": "证据开示",
        "description": "双方交换证据、证人名单和其他案件信息。",
        "timeframe": "数周到数月",
        "rights": [
          "查看控方证据的权利",
          "提出辩护证据的权利",
          "聘请专家证人的权利"
        ]
      },
      "step6": {
        "title": "审判",
        "description": "在法官或陪审团面前正式出示证据，以确定有罪或无罪。",
        "timeframe": "视情况而定",
        "rights": [
          "陪审团审判的权利",
          "与证人对质的权利",
          "沉默权",
          "提出辩护的权利"
        ]
      },
      "step7": {
        "title": "量刑",
        "description": "如果被定罪，法庭决定适当的处罚。",
        "timeframe": "审判后2-6周",
        "rights": [
          "在量刑时发言的权利",
          "上诉权",
          "获得公正和适当处罚的权利"
        ]
      }
    },
    "additionalInfo": {
      "title": "重要说明",
      "pleaBargains": {
        "title": "认罪协议",
        "text": "大多数刑事案件通过认罪协议而非审判来解决——联邦法院约97%，州法院估计约94–97%。这通常发生在证据开示阶段，检察官和辩护律师就减少指控或量刑进行谈判，以换取认罪。（来源：美国量刑委员会2024年联邦量刑统计年鉴；司法统计局，2009年大城市县重罪被告数据）"
      },
      "speedyTrial": {
        "title": "快速审判权",
        "text": "法律保障您获得快速审判的权利。联邦案件通常必须在被起诉或首次出庭后70天内开庭。各州规定不同，通常为60到180天。"
      },
      "publicDefender": {
        "title": "获得公设辩护人",
        "text": "如果您请不起律师，您有合法权利获得一位。公设辩护人在您第一次出庭时被指派。您可能需要填写一份表格来证明您无力负担律师费。"
      },
      "bondBail": {
        "title": "保释金",
        "text": "保释金是向法院支付的金额，以确保您会回来出庭。如果您付不起保释金，您可能需要留在拘留所或申请保释听证会。一些司法管辖区为低风险被告提供具结释放（ROR）。"
      }
    },
    "guides": {
      "title": "了解关键法律程序",
      "subtitle": "了解您在案件中可能面临的重要决定。点击每个部分展开了解更多。",
      "bail": {
        "title": "现金保释",
        "intro": "保释金是法院持有的金额，用来确保您会回来出庭。以下是作为被告您需要知道的信息。注意：保释法在全美各地正在迅速变化。一些州已经取消或限制了现金保释；另一些州扩大了无需保释羁押被告的权力。以下信息反映的是一般原则——请询问您的律师您所在司法管辖区的具体规定。（来源：审前司法研究所；阿诺德基金会审前研究，2013年；1984年保释改革法，18 U.S.C. § 3142）",
        "whatIs": {
          "title": "什么是保释金？",
          "description": "保释金是在等待案件结案期间从监狱释放的一种方式。您支付金额（或由他人代付），法院持有该金额直到案件结束。",
          "points": [
            "保释金不是罚款或处罚 - 它就像一笔押金",
            "如果您每次出庭都到场，您可以拿回这笔钱（扣除手续费）",
            "目的是确保您在审判前不会逃跑"
          ]
        },
        "howSet": {
          "title": "保释金金额如何确定",
          "description": "法官根据以下几个因素决定您的保释金金额：",
          "factors": [
            "指控的严重程度",
            "您的犯罪记录（如有）",
            "您是否与社区有紧密联系（工作、家庭、住所）",
            "您是否被视为逃跑风险",
            "您的支付能力",
            "公共安全考虑"
          ]
        },
        "options": {
          "title": "您的保释选项",
          "types": [
            {
              "name": "现金保释",
              "description": "您向法院支付全部保释金额。案件结束后如果您每次都到庭，您可以拿回全部金额。"
            },
            {
              "name": "保释担保（通过保释担保人）",
              "description": "您向保释担保人支付保释金额的约10-15%。他们支付全部保释金。您的付款不退还 - 那是他们的费用。"
            },
            {
              "name": "财产保释",
              "description": "您用财产（如房屋）作为抵押代替现金。如果您不出庭，法院可以没收该财产。"
            },
            {
              "name": "具结释放 (ROR)",
              "description": "仅凭承诺回来出庭就可被释放 - 无需支付金额。这适用于低风险且与社区有紧密联系的被告。"
            },
            {
              "name": "无担保保释保证（签名保证）",
              "description": "您签署承诺，如果未按要求出庭，将支付规定金额。无需预先缴款。与仅凭出庭承诺释放（ROR）不同，无担保保证规定了具体金额。是否可用及其条件因司法管辖区而异。"
            }
          ]
        },
        "cantAfford": {
          "title": "如果付不起保释金怎么办？",
          "description": "不要失去希望。您可以采取以下步骤：",
          "options": [
            "让您的律师申请降低保释金的听证会",
            "收集社区联系的证据（工作证明信、家庭支持、租约）",
            "了解保释金基金 - 帮助支付保释金的非营利组织",
            "询问家人或朋友是否可以帮助支付保释担保",
            "在某些地区，有审前服务项目作为替代方案"
          ]
        },
        "conditions": {
          "title": "释放条件",
          "description": "即使您缴纳了保释金，法官也可能设定您在外期间必须遵守的规则：",
          "examples": [
            "定期向审前官员报到",
            "留在本地区（未经许可不得外出）",
            "避免与某些人接触（如证人或受害者）",
            "禁止饮酒或吸毒，可能需要接受检测",
            "佩戴电子脚镣",
            "保持或找到工作",
            "遵守宵禁"
          ]
        },
        "missCourt": {
          "title": "如果您错过出庭会怎样？",
          "description": "缺席出庭是很严重的事。以下是可能发生的后果：",
          "consequences": [
            "如果您缺席必须参加的庭审，法院通常会签发逮捕令",
            "您将失去保释金（或保释担保人会来找您）",
            "您可能面临因未到庭而被追加的刑事指控",
            "再次获得保释会变得更加困难",
            "法官在审理您的案件时可能认为您不可信赖"
          ]
        },
        "preventiveDetention": {
          "title": "法官能完全拒绝保释吗？",
          "description": "可以。法官可以命令您在审判前被羁押，没有保释选项。这称为预防性羁押。当法官认为没有任何保释金额能确保您出庭，或您很可能逃跑时，就会发生这种情况。",
          "points": [
            "联邦法院和许多州允许法官对严重指控（如暴力重罪、毒品走私和某些武器犯罪）拒绝保释",
            "近年来，一些州扩大了预防性羁押，而另一些州则对其加以限制",
            "审判前被羁押并不意味着您有罪——法律上您仍被推定为无罪",
            "您的律师可以申请羁押听证会来对这一决定提出异议",
            "即使最初被拒绝保释，如果您的情况发生变化，您的律师可以再次提出申请"
          ]
        },
        "schedule": {
          "title": "什么是保释时间表，它可以更改吗？",
          "description": "保释时间表是法院设定的清单，为每种类型的指控规定标准保释金额。它允许人们快速缴纳保释金，有时甚至在见到法官之前就可以。",
          "points": [
            "保释时间表通常用于轻罪和较低级别的重罪",
            "规定的金额可能无法反映您的支付能力或个人情况",
            "您有权申请法官出席的保释听证会，法官可以降低、提高或取消规定的金额",
            "保释时间表在全国各地的法院受到挑战——一些法官裁定，如果不考虑被告实际能支付的金额，则违宪",
            "您的律师可以申请保释听证会，并争取降低金额或无条件释放"
          ]
        },
        "landscape": {
          "title": "不断变化的保释法律格局",
          "description": "保释法是刑事司法领域变化最快的领域之一。一个州适用的规定可能在另一个州并不适用，去年有效的法律可能已经改变。",
          "points": [
            "几个州已基本取消现金保释——被告根据风险而非金钱多少被释放",
            "其他州扩大了无需保释羁押被告的权力",
            "法院正积极讨论忽视支付能力的保释时间表是否违宪",
            "联邦保释法（1984年保释改革法）有其自己的规定，与州法不同",
            "最安全的做法：询问您的律师您所在具体司法管辖区的现行规定"
          ]
        },
        "riskAssessment": {
          "title": "风险评估工具及其对您意味着什么",
          "description": "许多法院现在使用软件工具帮助法官决定是否释放被告。这些工具称为审前风险评估工具。",
          "points": [
            "它们使用您的年龄、指控类型和犯罪记录等因素来预测您缺席出庭或再次被捕的可能性",
            "该工具向法官提供分数或建议——但法官不必遵循",
            "这些工具因种族和经济偏见受到批评，其准确性也受到质疑",
            "如果您的案件使用了风险评估，请让您的律师解释评估结果以及是否可以提出异议",
            "被工具标记为'高风险'并不意味着必须拒绝保释——这只是众多因素之一"
          ]
        }
      },
      "plea": {
        "title": "认罪协议",
        "intro": "约97–98%的刑事定罪通过认罪协议而非审判解决。了解这个过程有助于您做出明智的决定。（来源：美国量刑委员会，2024财年；美国律师协会认罪协议工作组报告，2023年）",
        "whatIs": {
          "title": "什么是认罪协议？",
          "description": "认罪协议是您（被告）和检察官之间的协议。您同意对某项指控认罪，作为交换，您可以获得一些好处 - 通常是较轻的判决或更少的指控。",
          "points": [
            "这是一种谈判 - 您的律师代表您进行协商",
            "法官必须批准这个协议",
            "接受后，您就放弃了审判的权利",
            "一旦接受，很难撤回"
          ]
        },
        "types": {
          "title": "认罪协议的类型",
          "deals": [
            {
              "name": "指控协商",
              "description": "您对较轻的指控认罪。例如，重罪可能被降为轻罪。"
            },
            {
              "name": "刑期协商",
              "description": "您对原始指控认罪，但检察官向法官建议较轻的判决。"
            },
            {
              "name": "罪名数量协商",
              "description": "如果您面临多项指控，部分指控会被撤销以换取您对其他指控认罪。"
            },
            {
              "name": "事实协商",
              "description": "某些事实从案件中省略，这可能影响量刑（较不常见）。"
            }
          ]
        },
        "rights": {
          "title": "认罪谈判中的权利",
          "description": "请记住，您在这个过程中有重要的权利：",
          "list": [
            "您始终可以拒绝任何认罪协议 - 没人能强迫您接受",
            "您有权选择去审判",
            "在认罪之前必须被告知移民后果（如适用）",
            "您可以要求时间来考虑提议",
            "做决定之前应该咨询律师"
          ]
        },
        "questions": {
          "title": "接受前应该问的问题",
          "description": "在同意任何认罪协议之前，确保您理解：",
          "list": [
            "我到底要对什么认罪？",
            "我可能面临的最高刑罚是什么？",
            "检察官建议的刑期是什么？",
            "法官是否必须遵循这个建议？",
            "我会有犯罪记录吗？能否被消除？",
            "这会如何影响我的移民身份（如适用）？",
            "我还能拥有枪支吗？",
            "我是否需要登记为性犯罪者（如适用）？",
            "如果我违反缓刑会怎样？"
          ]
        },
        "collateral": {
          "title": "附带后果",
          "description": "认罪可能会在判决之外影响您的生活。这些被称为「附带后果」：",
          "consequences": [
            "移民：可能导致驱逐、拒绝入籍或签证问题",
            "就业：某些工作需要背景调查；某些职业可能不允许从事",
            "住房：公共住房和某些房东可能拒绝您",
            "教育：可能影响助学金或学校录取",
            "投票权：在某些州，重罪犯失去投票权",
            "枪支权利：重罪和某些轻罪会阻止拥有枪支",
            "专业执照：某些定罪会阻止成为护士、教师等",
            "子女监护权：可能在家事法庭裁决中被考虑"
          ]
        },
        "decide": {
          "title": "接受协议还是去审判？",
          "description": "这是您案件中最重要的决定之一。以下是需要考虑的因素：",
          "acceptTitle": "考虑接受如果：",
          "acceptReasons": [
            "对您不利的证据很强",
            "该协议大幅减少了您可能面临的刑罚",
            "去审判可能导致更严重的后果",
            "该协议让您避免某些有严重附带后果的指控",
            "您的律师强烈建议接受"
          ],
          "trialTitle": "考虑去审判如果：",
          "trialReasons": [
            "您确实是无辜的",
            "对您不利的证据很弱",
            "您的宪法权利被侵犯了（非法搜查、被迫供述）",
            "认罪协议并不比审判结果好多少",
            "您愿意为争取无罪的机会承担风险"
          ]
        }
      }
    },
    "legalDisclaimer": {
      "title": "法律免责声明：",
      "text": "本信息仅供教育目的，不构成法律建议。各州和联邦管辖区的法律和程序各有不同。请务必咨询合格的律师以获取针对您具体情况的建议。"
    }
  },
  "counselDesign": {
    "label": "获得律师帮助的权利",
    "heading": "律师的职责。",
    "accent": "您获得律师帮助的权利。",
    "subtitle": "了解获得律师帮助的权利何时适用、涵盖什么，以及为什么讯问与刑事诉讼涉及不同的保护。",
    "explore": "从您的问题开始。",
    "sectionsLabel": "页面章节",
    "related": "相关指南",
    "help": "寻找法律援助。",
    "findHelp": "公设辩护律师与法律援助"
  },
  "standaloneGuides": {
    "bail": {
      "heading": "保释与",
      "subtitle": "了解释放选项、费用、条件以及可以向律师提出的问题。",
      "support": "财务与法院费用支持",
      "accent": "审前释放。"
    },
    "plea": {
      "heading": "认罪协议。",
      "subtitle": "了解协议可能意味着什么、涉及的权利以及对您生活的潜在影响。",
      "support": "移民信息与支持",
      "accent": "了解您正在考虑的选择。"
    },
    "orientation": "了解保释与释放。",
    "immediate": "费用、条件与出庭日期。",
    "rules": "规则如何适用。",
    "agreement": "认罪协议可能涉及什么。",
    "effects": "决定的更广泛影响。",
    "context": "关于本指南。",
    "related": "相关资源",
    "help": "需要帮助了解您的选项吗？",
    "findHelp": "寻找法律援助",
    "sources": "资料来源"
  },
  "caseTimeline": {
    "design": {
      "feesTitle": "法院罚款和费用在量刑时确定",
      "feesDescription": "罚款、缓刑费用、赔偿和附加费通常在此阶段确定。许多法院为符合条件的人提供费用减免和分期付款计划。",
      "feesLink": "了解如何管理法院费用",
      "reentryTitle": "正在规划量刑之后的生活吗？",
      "reentryDescription": "重返社会资源中心涵盖身份证件补办、住房、有犯罪记录者的就业和投票权，并提供具体行动步骤和经过核实的资源。",
      "reentryLink": "前往重返社会资源",

      "heading": "了解诉讼流程，一次了解一个阶段。",
      "count": "第 {{step}} 阶段，共 {{total}} 个阶段",
      "previous": "上一阶段",
      "next": "下一阶段",
      "state": "查看您所在州的规定（可选）",
      "bailLink": "保释如何运作：类型、无力支付时的选择及条件"
    },
    "title": "案件时间线与诉讼流程",
    "subtitle": "从头到尾跟踪刑事案件的各个阶段。选择您当前的阶段，了解会发生什么以及您的权利。",
    "nextStep": "选择您当前的阶段",
    "selectStage": "选择一个阶段，了解会发生什么以及您有什么权利",
    "yourRights": "您的权利",
    "whatToKnow": "须知事项",
    "viewQuickRef": "速查卡片",
    "disclaimer": {
      "title": "重要提示：",
      "text": "每个案件都不一样。这里展示的阶段是典型刑事案件的一般指南。您的案件可能有更多或更少的步骤。请务必就您的具体情况咨询您的律师。",
      "deadlines": "日期和期限可能属于估算，也可能因司法辖区或法院命令而改变；请向律师和最新官方规则核实。"
    },
    "stages": {
      "arrest": {
        "title": "逮捕",
        "timeframe": "几分钟到几小时",
        "description": "逮捕是指警方将您拘留。您可能会被戴上手铐并带到警察局。这可以在有或没有逮捕令的情况下发生。警察必须有合理理由相信您犯了罪。",
        "rights": [
          "您有权保持沉默",
          "您有权聘请律师",
          "您不必同意搜查",
          "您有权知道为什么被逮捕"
        ],
        "tips": [
          "保持冷静，不要反抗，即使您觉得逮捕不公平",
          "明确说出：'我行使我的沉默权'",
          "说：'我要找律师'——然后停止说话",
          "记住警察的警徽号码和巡逻车号码",
          "没有律师在场，不要签署任何文件"
        ]
      },
      "booking": {
        "title": "入案登记",
        "timeframe": "1-4小时",
        "description": "逮捕后，您会被带到看守所或警察局进行入案登记。这是记录您信息的行政程序。您的个人物品会被收走保管。",
        "rights": [
          "您仍然有权保持沉默",
          reviewedRightsCopy.phoneShort,
          "如果需要，您可以要求医疗救治",
          "您被释放时，您的物品必须归还给您"
        ],
        "tips": [
          "您会被按指纹和拍照",
          reviewedRightsCopy.callsShort,
          "不要在拘留区与任何人讨论您的案件",
          "对登记人员保持礼貌——这不会影响您的案件",
          "询问什么时候能见到法官"
        ]
      },
      "firstAppearance": {
        "title": "首次出庭",
        "timeframe": "逮捕后24-72小时",
        "description": "您第一次出现在法官面前。正式宣读指控，法官决定保释事宜。如果您请不起律师，您可以在这个阶段申请公设辩护人。",
        "rights": [
          "有权被告知指控内容",
          "有权聘请律师（如果请不起可以申请公设辩护人）",
          "有权要求合理的保释金",
          "有权做无罪答辩"
        ],
        "tips": [
          "在这个阶段几乎总是应该做'无罪'答辩",
          "如果您请不起律师，就申请公设辩护人",
          "穿着得体，称呼法官为'法官大人'",
          "不要在公开法庭上讨论案件事实",
          "带上您与社区联系的相关信息，用于保释辩论"
        ]
      },
      "pretrial": {
        "title": "审前阶段",
        "timeframe": "数周到数月",
        "description": "从首次出庭到审判之间的时期。您的律师审查证据、提交动议，并可能与检察官协商。认罪协商通常在这个阶段进行。",
        "rights": [
          "有权查看检方掌握的所有证据（证据开示）",
          "有权获得快速审判",
          "有权让律师代您提交动议",
          "有权拒绝任何认罪协议"
        ],
        "tips": [
          "与您的律师保持密切联系",
          "每次开庭日期都要到场——缺席会导致法院签发逮捕令",
          "仔细遵守所有保释条件",
          "不要在社交媒体上发布与案件有关的内容",
          "约97–98%的定罪来自认罪协议而非审判（美国量刑委员会，2024年）"
        ]
      },
      "discovery": {
        "title": "证据开示",
        "timeframe": "审前阶段的一部分",
        "description": "双方交换证据。检方必须将所有证据与您的辩护律师共享，包括任何可能有助于证明您无罪的证据（这叫做Brady规则）。",
        "rights": [
          "有权查看所有不利于您的证据",
          "有权获得可能证明您无罪的证据（Brady材料）",
          "有权通过动议对证据提出质疑",
          "有权让律师审查所有证据开示材料"
        ],
        "tips": [
          "与律师分享所有信息——律师-客户保密特权保护您",
          "帮助律师找到可能的证人",
          "收集任何支持您案件的文件、短信或记录",
          "您的律师可能会提交动议，排除非法获取的证据",
          "记下您对事件的所有记忆"
        ]
      },
      "trial": {
        "title": "审判",
        "timeframe": "数天到数周",
        "description": "如果您的案件进入审判，双方在法官或陪审团面前陈述案情。检方必须排除合理怀疑地证明您有罪。您有权作证或保持沉默。",
        "rights": [
          "有权接受陪审团审判（适用于大多数刑事案件）",
          "有权与证人对质和交叉询问",
          "有权提出自己的证据和证人",
          "有权作证或保持沉默（不能因此对您不利）",
          "在被证明有罪之前推定无罪"
        ],
        "tips": [
          "信任律师的策略——他们了解流程",
          "穿着正式，在法庭上保持礼貌",
          "不要对证词或证据做出情绪化反应",
          "由律师决定您是否应该作证",
          "举证责任在检方，不在您"
        ]
      },
      "sentencing": {
        "title": "量刑",
        "timeframe": "判决后立即或数周后",
        "description": "如果被判有罪，法官会根据量刑指南、犯罪严重程度、犯罪记录和其他因素来决定您的处罚。您有权在量刑前发言。",
        "rights": [
          "有权在量刑时发言（最后陈述权）",
          "有权让律师提出从轻情节",
          "有权对定罪或刑期提起上诉",
          "有权获得公正、适当的处罚（第八修正案）"
        ],
        "tips": [
          "表现出真诚的悔过——法官会注意到",
          "强调改过自新的步骤（心理咨询、就业、教育）",
          "让家人或社区成员写支持信",
          "询问律师是否有替代刑罚选项（缓刑、社区服务）",
          "了解您的上诉权利——有截止日期"
        ]
      }
    }
  },
  "quickRef": {
    "reader": {
      "title": "了解您的权利。",
      "accent": "一目了然。",
      "rights": "了解您的权利",
      "timeline": "案件时间线",
      "consequences": "定罪的附带后果",
      "pleaNote": "认罪可能产生监禁之外的后果，包括对住房、工作和移民身份的影响。"
    },
    "title": "速查卡片",
    "subtitle": "简洁、可打印的权利指南，涵盖每个阶段。保存到手机或打印出来。",
    "printAll": "打印所有卡片",
    "tabs": {
      "police": "警察盘问",
      "court": "法庭阶段",
      "all": "所有卡片"
    },
    "disclaimer": {
      "title": "重要提示：",
      "text": "这些卡片提供关于您权利的一般信息。各州法律和具体情况有所不同。这不是法律建议。请务必就您的具体案件咨询律师。"
    },
    "police": {
      "title": "如果您被警察拦下",
      "stay": "权利与问题",
      "stay1": "选择行使保持沉默权的人可以明确地说：“我正在行使保持沉默的权利。”仅仅保持沉默可能不够；仍可能有表明身份的义务。",
      "stay2": "选择不同意搜查的人可以说：“我不同意搜查。”这并不妨碍警方依据其他合法理由进行搜查。",
      "stay3": "能否离开取决于接触是自愿的还是合法拘留。",
      "stay4": "在羁押讯问中，选择要求律师的人可以明确地说：“我希望律师在场后再回答问题。”含糊地提及律师可能不足以行使这项权利。",
      "doHeading": "接触详情",
      "do1": "拦查期间，警员可能就手部位置和行动发出指示。",
      "do2": "提供姓名或身份证明的义务因州和接触类型而异，包括交通拦查。",
      "do3": "语言、听力或其他沟通需求可能影响接触过程。",
      "do4": "警员姓名、警号和巡逻车编号有助于确认在场人员。",
      "do5": "日期、地点和当时的记录有助于律师了解发生的情况。",
      "dontHeading": "法律事项",
      "dont1": "即使对逮捕有异议，身体反抗仍可能带来安全风险及额外指控。",
      "dont2": "警方行为是否合法，可在之后的法律程序或投诉程序中审查。",
      "dont3": "搜查是否合法取决于法律依据和具体情况，而不只取决于同意。",
      "dont4": "向警方作出的陈述可能成为证据。是否回答的问题需要针对具体案件的法律意见。",
      "dont5": "文件可能包含具有法律后果的权利放弃、承认或条件。",
      "ifArrested": "如果您被逮捕",
      "arrested1": "在羁押讯问期间，明确请求律师可能要求依据适用规则停止讯问。",
      "arrested2": reviewedRightsCopy.phoneShort,
      "arrested3": "与他人讨论案件的谈话可能不保密，并可能成为证据。",
      "arrested4": reviewedRightsCopy.timingShort
    },
    "arraignment": {
      "title": "传讯",
      "expect": "会发生什么",
      "expect1": "法官宣读对您的指控",
      "expect2": "您作出答辩；可用选项因司法管辖区而异",
      "expect3": "可能会设定或调整保释金额",
      "expect4": "法院依据适用的资格规则审查指定律师的申请。",
      "say": "常见法庭事项",
      "say1": reviewedRightsCopy.pleaShort,
      "say2": "申请指定律师可能涉及经济资格问题。",
      "say3": "法官可能询问是否理解指控及听证程序。",
      "dontSay": "不应该说什么",
      "dontSay1": "不要在公开法庭上讨论案件事实",
      "dontSay2": "没有先和律师谈过，不要做有罪答辩",
      "dontSay3": "不要与法官或检察官争论",
      "rights": "您的权利",
      "right1": "获得律师帮助以及在符合法律资格时获得指定律师的权利",
      "right2": "有权知道对您的指控",
      "right3": "有权获得合理的保释",
      "right4": "有权获得快速审判"
    },
    "bail": {
      "title": "保释听证",
      "expect": "会发生什么",
      "expect1": "法官决定是否准予保释以及金额",
      "expect2": "考虑因素：指控严重程度、逃跑风险、社区联系、犯罪记录",
      "expect3": "您或您的律师可以争取降低保释金或释放",
      "expect4": "可能会设定释放条件（宵禁、禁止接触令等）",
      "say": "法院通常考虑的因素",
      "say1": "强调社区联系：家庭、工作、居住时间",
      "say2": "表示您会遵守所有出庭日期",
      "say3": "如果保释金太高，提出替代方案（电子脚环、定期报到）",
      "dontSay": "不应该说什么",
      "dontSay1": "不要讨论案件细节",
      "dontSay2": "不要做出无法兑现的承诺",
      "dontSay3": "不要对法庭表现出沮丧或愤怒",
      "rights": "您的权利",
      "right1": "免于过高保释金的保护；并不保证获释",
      "right2": "适用的获释听证程序",
      "right3": "可用于申请复审保释决定的程序"
    },
    "pretrial": {
      "title": "审前 / 证据开示",
      "expect": "会发生什么",
      "expect1": "双方交换证据（证据开示程序）",
      "expect2": "您的律师可能会提交动议，要求排除证据或撤销指控",
      "expect3": "认罪协商通常在这个阶段进行",
      "expect4": "这个阶段可能持续数周到数月",
      "say": "常见审前事项",
      "do1": "与律师的沟通涉及听证日期、证据和具体案件决定。",
      "do2": "错过出庭日期可能导致逮捕令或保释金被没收，取决于适用规则和法院决定。",
      "do3": "涉嫌违反获释条件可能导致听证、条件变更或撤销获释；程序和事实认定很重要。",
      "do4": "收集任何有助于案件的证据或证人",
      "dontSay": "不应该做的",
      "dont1": "不要在社交媒体上或与他人讨论您的案件",
      "dont2": "不要直接联系证人或受害者",
      "dont3": "不要在没有完全了解后果的情况下接受认罪协议",
      "rights": "您的权利",
      "right1": "有权查看所有不利于您的证据（Brady规则）",
      "right2": "有权获得快速审判",
      "right3": "有权提出自己的证据和证人"
    },
    "plea": {
      "title": "认罪听证",
      "expect": "会发生什么",
      "expect1": "法官询问您是否理解认罪及其后果",
      "expect2": "您必须确认认罪是自愿的，不是被强迫的",
      "expect3": "法官说明可能的最高刑期",
      "expect4": "量刑可能立即进行或安排在以后",
      "say": "听证通常如何进行",
      "say1": "\"是的，我理解\"——当法官解释认罪条款时",
      "say2": "\"是的，这是我自愿的决定\"——确认您没有被强迫",
      "say3": "让律师解释您不理解的任何内容",
      "dontSay": "不应该说什么",
      "dontSay1": "在做有罪答辩时不要说\"我没有做\"——法官可能会驳回认罪",
      "dontSay2": "如果您不了解附带后果（移民、住房、就业），不要同意认罪",
      "dontSay3": "不要着急——您可以要求更多时间来决定",
      "rights": "您的权利",
      "right1": "在某些情况下有权撤回有罪答辩",
      "right2": "在认罪前有权知道全部后果",
      "right3": "有权拒绝任何认罪协议并选择审判"
    },
    "sentencing": {
      "title": "量刑",
      "expect": "会发生什么",
      "expect1": "法官考虑量刑指南、受害者影响陈述和您的背景",
      "expect2": "您的律师可以提出从轻情节（初犯、就业、家庭责任）",
      "expect3": "可能的结果：罚款、缓刑、社区服务、监禁或组合处罚",
      "expect4": "您可能有机会向法庭陈述",
      "say": "法院通常权衡的因素",
      "say1": "如果被判有罪，表达真诚的悔意",
      "say2": "提到您采取的改过步骤（心理咨询、课程、就业）",
      "say3": "描述您的责任（子女、家庭、社区）",
      "dontSay": "不应该说什么",
      "dontSay1": "不要指责受害者或淡化犯罪行为",
      "dontSay2": "不要与法官的提问争论",
      "dontSay3": "不要找借口——在适当的时候承担责任",
      "rights": "您的权利",
      "right1": "有权在量刑时发言（最后陈述权）",
      "right2": "有权对刑期提出上诉",
      "right3": "有权获得公正、适当的处罚（第八修正案）",
      "right4": "有权让律师在场"
    }
  },
  "diversionPrograms": {
    "directory": {
      "lookupUnavailable": "邮政编码查询暂不可用",
      "lookupHelp": "无法确定此邮政编码所属的州。请重试，或清除邮政编码并选择一个州。这并不表示您所在地区没有项目。",
      "retry": "重新查询邮政编码",
      "title": "了解分流项目。",
      "accent": "探索您的选择。",
      "intro": "按地点和项目类型查找分流和替代量刑项目。请与律师讨论具体信息，了解哪些项目可能适用于您的案件。",
      "location": "城市、县、州或邮政编码",
      "details": "资格条件与联系方式",
      "notice": "项目的开放情况、资格条件、要求和结果各不相同。作出决定前，请与您的律师和项目方确认最新信息。",
      "related": "相关页面"
    },
    "hero": {
      "title": "转处计划",
      "subtitle": "寻找替代方案，避免定罪并获得所需帮助"
    },
    "navigation": {
      "backToHome": "返回首页",
      "programsCount": "{{total}} 个计划中的 {{count}} 个",
      "totalPrograms": "{{total}} 个计划可用"
    },
    "search": {
      "placeholder": "输入您的邮编、县或城市...",
      "filterByState": "按州筛选：",
      "allStates": "所有州",
      "federalPrograms": "联邦计划",
      "filterByProgramType": "按计划类型筛选：",
      "allProgramTypes": "所有计划类型",
      "clearAllFilters": "清除所有筛选条件",
      "searching": "正在搜索您附近的计划..."
    },
    "initialState": {
      "title": "搜索转处计划",
      "description": "在上方输入您的城市、县或州，以查找您所在地区的转处计划。",
      "programCount": "我们在多个州共有 {{count}} 个计划，随时准备提供帮助。"
    },
    "expandedSearch": {
      "message": "正在显示 {{state}} 中邮编 {{zipCode}} 的全部 {{count}} 个计划。这些计划可能适用于您，或接受来自您所在地区的转介。"
    },
    "infoBanner": {
      "title": "什么是转处计划？",
      "description": "转处计划允许符合条件的被告通过完成治疗、社区服务或其他要求来避免传统起诉。成功完成后通常会撤销指控或减轻处罚。",
      "disclaimer": "本目录列出了各项目自行报告的项目信息及资格标准。项目可用性和条款因司法管辖区而异。特定项目是否适合您的情况，是您和您的律师共同做出的决定。本页面不构成律师-客户关系。"
    },
    "programCard": {
      "location": "地点",
      "county": "县",
      "moreLocations": "+{{count}} 个更多地点",
      "programTypes": "计划类型",
      "eligibility": "资格条件",
      "contactInformation": "联系信息",
      "visitWebsite": "访问网站"
    },
    "emptyState": {
      "title": "未在该地区找到计划",
      "description": "我们已收录全美50个州及哥伦比亚特区的项目，但部分地区的本地都市覆盖可能有限。请尝试按州名搜索，或使用下方的NDAA全国目录进行更详细的本地搜索。",
      "clearFilters": "清除筛选条件",
      "ndaaLink": "搜索NDAA全国目录"
    },
    "quickNav": {
      "legalGuidanceTitle": "需要法律指导？",
      "legalGuidanceDesc": "获取针对您的具体指控和情况的个性化法律建议。",
      "legalGuidanceButton": "获取法律指导",
      "recordClearingTitle": "了解消除记录",
      "recordClearingDesc": "检查您是否有资格消除或封存犯罪记录。",
      "recordClearingButton": "检查资格"
    }
  },
  "recordExpungement": {
    "hero": {
      "title": "犯罪记录消除",
      "subtitle": "检查您是否有资格清除犯罪记录，获得全新开始"
    },
    "navigation": {
      "backToHome": "返回首页"
    },
    "infoBanner": {
      "title": "什么是犯罪记录消除？",
      "description": "犯罪记录消除是将犯罪记录从公开查询中删除或封存，帮助您不再因过去的定罪影响就业、住房或其他机会而继续前行。",
      "stateNote": "每个州有不同的规定、等待期和资格要求。"
    },
    "eligibilityForm": {
      "title": "检查您的资格",
      "stateQuestion": "您的定罪是在哪个州？",
      "statePlaceholder": "选择您所在的州...",
      "federalCourt": "联邦法院",
      "offenseTypeQuestion": "犯罪类型是什么？",
      "misdemeanor": "轻罪",
      "felony": "重罪",
      "completionDateQuestion": "您何时完成了刑期/缓刑？",
      "offenseCategoryQuestion": "犯罪类别是什么？（如持有毒品、酒驾、盗窃、人身伤害）",
      "offenseCategoryPlaceholder": "如持有毒品、盗窃、酒驾、人身伤害",
      "multipleConvictions": "我有多次定罪记录",
      "checkEligibility": "检查资格",
      "reset": "重置"
    },
    "eligibilityResult": {
      "likelyEligible": "很可能符合资格",
      "possiblyEligible": "可能符合资格",
      "unlikelyEligible": "不太可能符合资格",
      "nextSteps": "下一步",
      "stateInfo": "{{state}} 犯罪记录消除信息",
      "overview": "概述",
      "commonExclusions": "常见排除情况",
      "moreExclusions": "+{{count}} 个更多",
      "legalSources": "法律来源",
      "disclaimerTitle": "重要提示：",
      "disclaimerText": "这只是初步评估。资格取决于许多因素，包括具体情况、当地规定和法官裁量权。请咨询合格律师，获取关于您情况的明确法律建议。"
    },
    "quickNav": {
      "legalHelpTitle": "需要法律帮助？",
      "legalHelpDesc": "获取针对您具体情况的个性化法律指导。",
      "legalHelpButton": "获取法律指导",
      "diversionProgramsTitle": "查找转处计划",
      "diversionProgramsDesc": "探索可能帮助避免定罪的替代方案。",
      "diversionProgramsButton": "探索选项"
    }
  },
  "friendsFamily": {
    "hero": {
      "title": "帮助被捕的亲友",
      "subtitle": "您可以采取的实际步骤，帮助被逮捕或拘留的人"
    },
    "criticalAlert": {
      "title": "最初24小时至关重要：",
      "text": "迅速行动可以对帮助您的亲人产生重大影响。重点收集信息、确保法律代理和提供支持。"
    },
    "sectionTitle": "分步行动计划",
    "step1": {
      "title": "找到他们被关在哪里",
      "description": "第一步是找到关押您亲人的设施。",
      "howToFindTitle": "如何找到他们：",
      "howToFind1": "致电当地警察局或县看守所",
      "howToFind2": "在线查看在押人员查询系统（县治安官网站）",
      "howToFind3": "致电法院书记官办公室",
      "howToFind4": "联邦逮捕：致电联邦监狱局",
      "infoToProvideTitle": "需要提供的信息：",
      "infoToProvide1": "完整法定姓名",
      "infoToProvide2": "出生日期",
      "infoToProvide3": "大约逮捕日期/时间",
      "infoToProvide4": "逮捕地点（如果知道的话）"
    },
    "step2": {
      "title": "确保法律代理",
      "description": "尽早让律师介入是您能做的最重要的事情之一。",
      "alertTitle": "重要提示：",
      "alertText": "如果他们请不起律师，他们有权获得公设辩护人。申请在第一次出庭时提出——越早获得法律代理越好。",
      "publicDefenderTitle": "公设辩护人",
      "publicDefenderDesc": "对于符合条件的人，法院会免费指派公设辩护人。在第一次出庭时告诉法官您无力支付律师费即可申请。",
      "publicDefenderLink": "了解获得公设辩护人的权利",
      "legalAidTitle": "法律援助机构",
      "legalAidDesc": "为符合条件的个人提供免费或低价法律服务。",
      "legalAidLink": "查找您附近的法律援助组织",
      "privateAttorneyTitle": "私人律师",
      "privateAttorneyDesc": "聘请的代理人。费用可能较高，但可能提供更个性化的服务。",
      "alternativeCounselTitle": "如果公设辩护人办公室无法提供服务",
      "alternativeCounselText": "如果公设辩护人与案件存在利益冲突，或办公室已达到接案上限，法院会改为从当地名单中指派一名私人律师。该人员仍可获得免费代理，流程不变。",
      "alternativeCounselCheck": "查看法院网站，查找“指定律师”或“指派律师名单”栏目。",
      "alternativeCounselAsk": "直接询问法院书记官。他们负责管理该名单，知道名单上有哪些律师。",
      "bailPreparationTitle": "准备保释听证",
      "bailPreparationText": "保释听证通常在逮捕后的24至48小时内进行。提前收集信息可以帮助律师争取释放。就业记录、住房证明、当地家属姓名和品格证明都会影响结果。",
      "bailPreparationLink": "保释准备清单和模板",
      "drugCaseTitle": "如果这是涉及毒品的案件",
      "drugCaseText": "在毒品案件中，法院通常会考虑被告在决定监禁还是其他替代方案时是否已经参加治疗项目。在第一次出庭前参加治疗可能很重要。律师可以提交治疗项目确认参加的证明信。",
      "drugCaseLink": "治疗衔接指南：如何参加项目并提供证明"
    },
    "step3": {
      "title": "收集重要信息",
      "description": "收集有助于律师和法庭程序准备的详细信息。",
      "keyInfoTitle": "需要记录的关键信息：",
      "keyInfo1": "入案编号/在押人员编号",
      "keyInfo2": "对他们提出的指控",
      "keyInfo3": "开庭日期和时间",
      "keyInfo4": "保释金额（如果已设定）",
      "keyInfo5": "逮捕警察的姓名",
      "keyInfo6": "案件编号",
      "keyInfo7": "指定公设辩护人的姓名（如适用）",
      "keyInfo8": "证人联系方式",
      "keyInfo9": "哪个办公室提起了指控（不是警察——见下文）",
      "prosecutorNote": "提起指控的办公室不是警察部门。查看任何文件的顶部，寻找地区检察官办公室、市检察官或联邦检察官等名称。这表明案件在哪个法院审理，以及可能适用哪些项目——律师需要了解这些信息。",
      "prosecutorCta": "查看词汇表：检察官",
      "toolkitPromptTitle": "准备好收集这些信息了吗？",
      "toolkitPromptText": "家庭工具包包含可填写的联系信息套件、法院记录查询等功能。",
      "toolkitPromptButton": "打开工具包"
    },
    "step4": {
      "title": "了解保释和担保",
      "description": "保释允许在等待审判期间从看守所临时释放。",
      "bailOptionsTitle": "保释选项：",
      "cashBailTitle": "现金保释：",
      "cashBailDesc": "向法院支付全额（案件结束后退还）",
      "bailBondTitle": "保释担保：",
      "bailBondDesc": "向保释担保人支付10-15%（不退还）",
      "propertyBondTitle": "财产担保：",
      "propertyBondDesc": "用财产作为抵押",
      "rorTitle": "自行具结释放：",
      "rorDesc": "无需付款即可释放（逃跑风险低）",
      "warningTitle": "保释担保人警告：",
      "warningText": "如果您使用保释担保人，当事人不出庭时您要承担责任。您可能会失去抵押品或被要求支付全额保释金。"
    },
    "step5": {
      "title": "提供持续支持",
      "description": "被逮捕是一件压力很大的事。以下是您在整个过程中可以提供帮助的方式。",
      "practicalHelpTitle": "实际帮助：",
      "practicalHelp1": "参加法庭听证以表示支持",
      "practicalHelp2": "帮助收集品格证明",
      "practicalHelp3": "收集就业记录",
      "practicalHelp4": "保管重要文件",
      "practicalHelp5": "在拘留期间代为处理事务",
      "practicalHelp6": "为狱中消费账户/电话充值",
      "reentryLead": "现在开始为重新融入社会做计划：",
      "reentryLink": "身份证件、住房、就业和投票权",
      "emotionalSupportTitle": "情感支持：",
      "emotionalSupport1": "通过批准的渠道保持联系",
      "emotionalSupport2": "如果无法探视，就写信",
      "emotionalSupport3": "保持积极和鼓励的态度",
      "emotionalSupport4": "不要在监控电话中讨论案件细节",
      "emotionalSupport5": "帮助他们与家人保持联系",
      "emotionalSupport6": "关注心理健康需求"
    },
    "warnings": {
      "title": "重要提醒",
      "jailCallsTitle": "看守所电话均被录音：",
      "jailCallsText": reviewedRightsCopy.callsDetail,
      "interferenceTitle": "证人联系与干预：",
      "interferenceText": "联系证人、篡改证据或干预正在进行的调查，可能导致妨碍司法指控——对您和您的亲人均适用。避免任何可能被视为试图影响案件的行为。"
    },
    "disclaimer": {
      "title": "法律免责声明：",
      "text": "此信息仅供教育目的，不构成法律建议。每种情况各有不同。请咨询合格律师，获取针对您亲人案件的具体专业指导。"
    },
    "orientation": {
      "heading": "本网站现在能为您做什么",
      "subheading": "您来对地方了。以下是本网站针对您情况最有用的三个部分。",
      "first24h": {
        "title": "前24小时指南",
        "desc": "逐步了解目前正在发生的事情——逮捕、登记入册、保释听证会，以及如何与您的亲人沟通。",
        "cta": "打开指南"
      },
      "lifeSupport": {
        "title": "生活支持资源",
        "desc": "逮捕的影响不只限于法律案件。住房、福利、就业和家庭照料——为每个方面找到实用帮助。",
        "cta": "浏览资源"
      },
      "guidance": {
        "title": "获取个性化指导",
        "desc": "一旦知道了指控，这个工具将创建个性化路线图，帮助您了解接下来会发生什么以及您的亲人需要做什么。",
        "cta": "获取指导"
      }
    },
    "followingCase": {
      "sectionTitle": "提审后的案件跟进",
      "sectionSubtitle": "一旦处理了眼前的危机，案件将持续数周或数月。以下是如何保持了解进展的方法。",
      "courtDocketTitle": "查找法院案件档案",
      "courtDocketText": "案件档案是案件中所有文件的官方记录：指控、预定庭审、动议和法院命令。大多数州法院在其网站上都有公共案件查询工具。请使用被告的完整法定姓名和县名进行搜索。档案会随事件发生而更新。",
      "hearingDatesTitle": "庭审日期和延期",
      "hearingDatesText": "即将到来的庭审作为预定事件出现在档案中。如果庭审被推迟（称为延期），新日期将显示在那里。延期很常见，并不意味着出了什么问题。请定期查阅档案，而不是依赖上次庭审时所说的内容。",
      "federalTitle": "联邦案件",
      "federalText": "联邦案件在PACER（pacer.gov）上。许多文件也可以通过CourtListener免费获取，CourtListener已整合到我们的法院记录工具中。联邦案件号有独特的格式；例如，2:24-CR-00123。如果您看到这样的格式，该案件就是联邦案件。",
      "vineTitle": "羁押状态通知",
      "vineText": "VINELink（vinelink.com）是一项免费政府服务，当被拘留人员的羁押状态发生变化时（包括转移、预定释放和意外释放），它会自动发送通知。请在线注册或通过电话注册。",
      "continuanceNote": "延期是一种推迟。案件在解决之前通常会有几次延期，这是正常流程的一部分。"
    },
    "probationParole": {
      "sectionTitle": "如果您的家人处于缓刑或假释期间",
      "sectionSubtitle": "在监督期间被捕是一种更为复杂的情况。以下是家属需要了解的内容。",
      "holdTitle": "缴纳保释金可能无法释放他们",
      "holdText": "监督令与新指控的保释金是两回事。即使您缴纳了全额保释金，缓刑或假释令也可能使他们继续被羁押。监督令无法用钱解除。请询问律师是否需要同时处理两种羁押令。",
      "facilityTitle": "他们可能被关押在您意料之外的地方",
      "facilityText": "重新被捕的假释人员可能被转移到州立惩教机构，而非留在当地县监狱。这就是为什么县级在押人员查询系统可能找不到他们。请同时查询州惩教部的在押人员数据库。",
      "parallelTitle": "现在有两个独立的法律程序",
      "parallelText": "新刑事案件与撤销听证同时在不同程序中进行。它们可能在不同法院、按不同时间表推进，可能需要不同的律师。即使新指控最终被撤销，撤销裁决也可能导致您的家人服完原来刑期的剩余部分。",
      "poTitle": "缓刑或假释官员已经知道了",
      "poText": "官员通常会在逮捕信息进入系统后数小时内收到通知。您不需要代表家人致电官员。",
      "disclaimer": "结果因管辖区、新罪行性质、监督历史和官员自由裁量权而有很大差异。聘请一位了解两项程序的律师是最重要的一步。"
    },
    "atRisk": {
      "sectionTitle": "还有哪些方面面临风险",
      "sectionSubtitle": "定罪可能引发远超刑期本身的后果。这些被称为附带后果——可能影响家人的工作、住房、福利、移民身份等。在做出任何认罪决定之前，及时与律师提出这些问题至关重要。",
      "employment": {
        "title": "就业与职业执照",
        "text": "定罪可能导致失业、背景调查不通过，或职业执照被自动暂停（如护理、教育、商业驾驶执照、承包商等）。这些后果甚至可能在量刑完成之前就已发生。"
      },
      "housing": {
        "title": "公共及补贴住房",
        "text": "有关特定行为的证据可能影响联邦补助租约。仅有逮捕记录不能证明行为。入住审核和终止租约适用不同规则。"
      },
      "benefits": {
        "title": "政府福利（SNAP、SSI、Medicaid）",
        "text": "一些毒品重罪定罪按州规则影响个人的 SNAP 或 TANF 资格。其他家属可能仍符合条件。SSI、SSDI 和 Medicaid 对监禁另有规定。"
      },
      "immigration": {
        "title": "移民身份",
        "text": "即使是轻罪定罪，也可能触发非公民的驱逐出境、公民身份被拒或签证资格丧失。即使在审判前认罪，这一风险也可能适用。应尽早请移民律师审查案件。"
      },
      "custody": {
        "title": "子女监护权与家庭法庭",
        "text": "涉及暴力、毒品或儿童的指控可能引发儿童保护服务介入，或被用作家庭法庭修改监护权的理由。这些程序可能与刑事案件同时进行，各有自己的截止日期。"
      },
      "firearms": {
        "title": "枪支、投票权与公民权利",
        "text": "重罪定罪通常会导致根据联邦法律丧失拥有或持有枪支的权利。在许多州，投票权在服刑或假释期间会被暂时中止。部分州会自动恢复这些权利；其他州则需要单独申请。"
      },
      "warningStrong": "这些后果有时被称为「隐形惩罚」",
      "warningText": "——它们不会在法庭上宣布，负责刑事案件的律师可能不会主动提及，除非被问及。解决这些问题的最佳时机是在做出任何认罪决定之前。",
      "warningCta": "请访问我们的附带后果页面了解更多。"
    },
    "longTerm": {
      "sectionTitle": "如果您的家人已被羁押一段时间",
      "sectionSubtitle": "最初的48小时过去了。案件还将持续数周乃至数月。以下是如何在较长时间内支持被羁押的家人，以及如何为接下来的事情做计划。",
      "contact": {
        "title": "保持联系",
        "item1": "监狱电话是录音的，可能受到监控。不要讨论案件、证据或任何可能在法庭上被使用的内容。",
        "item2": "邮件通常由设施工作人员查阅。对书面信件也应保持同样的谨慎。",
        "item3": "现场探视规定因设施而异。请致电监狱了解探视安排、已批准访客名单及证件要求。",
        "item4": "保持稳定的联系对当事人的心理健康非常重要，也有助于向法庭展示家庭支持。"
      },
      "financial": {
        "title": "羁押期间的经济支持",
        "item1": "大多数设施都有小卖部账户系统。您通常可以通过网络、电话或汇票存入资金。当事人可将这些资金用于电话、食品和个人卫生用品。",
        "item2": "监狱电话费用往往较高。Securus和ICSolutions等是常见服务提供商——您可以设置预付账户以降低每次通话的费用。",
        "item3": "向监所账户存款不会授予外部账户权限。亲属身份本身不足以取得权限。管理资金或更改地址前，请核实共同持有人身份、银行签字授权、财务授权书或法院任命。"
      },
      "caseSupport": {
        "title": "从外部支持其案件",
        "item1": "与其律师或公设辩护人保持联系。他们可以向您通报庭审日期，以及需要哪些文件或品格证明。",
        "item2": "收集来自雇主、社区成员、教师或宗教领袖的品格证明。了解当事人的人所写的书面证明信可以提交给法庭。",
        "item3": "在涉及毒品的案件中，帮助其参加治疗项目——即使是在羁押期间——也可能影响量刑结果。请向律师询问有哪些可用项目。"
      },
      "release": {
        "title": "为释放做计划",
        "item1": "离开羁押的人通常需要在释放后立即获得身份证件、住所和就业计划。尽早开始规划至关重要。",
        "item2": "部分释放条件（假释、报到、治疗项目）从释放当日起生效。提前了解这些条件有助于避免违规。",
        "item3": "我们的回归社会资源页面详细介绍了身份证件恢复、有犯罪记录者的住房以及就业权利。",
        "linkText": "回归社会资源"
      },
      "selfCare": {
        "title": "照顾好自己",
        "text": "在漫长的法律案件中支持他人是令人精疲力竭且压力巨大的。许多家庭在此期间经历焦虑、经济压力和人际关系紧张。本网站的心理健康资源也适用于家属——不仅仅是被告。寻求支持并不意味着放弃。",
        "linkText": "心理健康与治疗资源"
      }
    },
    "toolkitCta": {
      "title": "现在使用家庭工具包",
      "text": "收集联系信息、查询法院记录，并跟踪需要通过认证邮件寄送的事项，一站式完成。",
      "button": "打开工具包"
    },
    "privacyBanner": {
      "title": "隐私优先：",
      "text": "OpenDefender 使用必要会话 Cookie 和临时内存记录。详情请参阅隐私政策。"
    }
  },
  "courtLocator": {
    "design": {
      "zip": "邮政编码",
      "before": "出发前",
      "notice": "附近的法院可能不是审理您案件的法院。请查看出庭通知或联系法院，确认地址、法庭、日期和时间。",
      "federal": "查找联邦法院",
      "prepare": "准备出庭",
      "unavailable": "暂时无法搜索法院。请重试或使用联邦法院查找工具。",
      "nearby": "附近的法院地点",
      "website": "法院网站"
    },
    "hero": {
      "title": "查找法院。",
      "subtitle": "输入邮政编码，查找附近的法院及地点信息。"
    },
    "search": {
      "inputPlaceholder": "输入邮编",
      "searchButton": "查找法院",
      "searching": "搜索中...",
      "error": "请输入有效的5位数邮编",
      "errorGeneral": "无法搜索法院。请重试或联系您当地法院获取信息。"
    },
    "results": {
      "title": "法院搜索结果",
      "foundCourts": "在您所在地区找到 {{count}} 个法院{{plural}}",
      "noCourts": "未找到法院",
      "tryDifferent": "请尝试使用不同的邮编搜索"
    },
    "sections": {
      "stateTitle": "州和地方法院 ({{count}})",
      "stateDesc": "按县组织的法院，同县法院排在前面",
      "federalTitle": "联邦法院 ({{count}})",
      "federalDesc": "联邦法院处理联邦犯罪和民事案件"
    },
    "courtTypes": {
      "federal": "联邦法院",
      "state": "州法院",
      "municipal": "市法院",
      "traffic": "交通法院",
      "bankruptcy": "破产法院",
      "court": "法院"
    },
    "courtCard": {
      "phone": "电话",
      "hours": "办公时间",
      "services": "服务",
      "directions": "获取路线",
      "milesAway": "{{distance}} 英里",
      "distance": "距离",
      "address": "地址",
      "county": "{{county}}县",
      "miles": "英里"
    },
    "info": {
      "title": "了解法院类型",
      "subtitle": "不同的法院处理不同类型的案件。以下是您需要了解的内容。",
      "federal": {
        "title": "联邦法院",
        "desc": "处理违反联邦法律的案件，包括联邦犯罪、破产以及涉及联邦机构或宪法问题的案件。",
        "examples": "银行抢劫、跨州贩毒、联邦逃税、移民违规"
      },
      "state": {
        "title": "州法院",
        "desc": "处理大多数刑事和民事案件，包括重罪、轻罪、家庭法和违反州法律的案件。",
        "examples": "人身伤害、盗窃、酒驾、家庭暴力、遗嘱认证、家庭法院事务"
      },
      "municipal": {
        "title": "市法院",
        "desc": "处理市区范围内的地方法规违规和轻微犯罪。",
        "examples": "噪音投诉、分区违规、轻微交通违规、市政法规违规"
      }
    },
    "faq": {
      "title": "常见问题",
      "q1": "我怎么知道哪个法院处理我的案件？",
      "a1": "指控的类型决定了哪个法院有管辖权。联邦犯罪由联邦法院审理，州犯罪由州法院审理。如果不确定，请查看您的传票或联系法院书记官。",
      "q2": "我可以在开庭日之前去法院看看吗？",
      "a2": "可以，大多数法院在工作时间对公众开放。这可以帮助您找到正确的法庭，让您在正式开庭时更加自在。",
      "q3": "去法院应该带什么？",
      "a3": "带上您的传票、有效身份证件、与案件相关的任何文件，以及记事用的纸笔。穿着正式并提前到达。"
    },
    "courtInformation": {
      "title": "重要法院信息",
      "courtTypesCard": {
        "title": "法院类型",
        "description": "不同的法院处理不同类型的案件。联邦法院处理联邦犯罪，州法院处理大多数刑事案件，市法院处理地方违规。"
      },
      "courtHoursCard": {
        "title": "法院办公时间",
        "description": "大多数法院在工作日的工作时间内运作。部分法院针对特定事务有延长时间或周末开放。"
      },
      "dataSourcesCard": {
        "title": "数据来源",
        "description": "附近法院的位置来自 OpenStreetMap。覆盖范围和联系方式因地点而异。请提前致电确认办公时间和办事流程。"
      }
    }
  },
  "developmentRoadmap": {
    "hero": {
      "title": "开发路线图",
      "subtitle": "我们的未来愿景",
      "description": "跟踪我们构建最全面的免费法律援助平台的进展。这个路线图是透明的、数据驱动的，专注于扩大司法公正的可及性。",
      "progressTitle": "开发进度"
    },
    "mission": {
      "title": "我们的使命与原则",
      "accessToJustice": {
        "title": "司法公正",
        "description": "让每个人都能获得法律指导，无论经济状况或所在位置"
      },
      "privacyFirst": {
        "title": "隐私优先",
        "description": "通过尽量减少数据、临时内存记录和已披露的保留期限保护隐私"
      },
      "continuousImprovement": {
        "title": "持续改进",
        "description": "根据用户反馈和不断变化的法律环境持续迭代"
      }
    },
    "stats": {
      "completed": "已完成",
      "inProgress": "进行中",
      "planned": "已规划",
      "researching": "研究中"
    },
    "categories": {
      "all": "所有类别",
      "data": "数据来源",
      "features": "功能",
      "infrastructure": "基础设施",
      "ai": "AI 与机器学习",
      "legal": "法律内容"
    },
    "filters": {
      "title": "按类别筛选",
      "viewAll": "查看全部"
    },
    "progress": {
      "overall": "总体进度",
      "completion": "{{percent}}% 完成"
    },
    "status": {
      "completed": "已完成",
      "inProgress": "进行中",
      "planned": "已规划",
      "researching": "研究中"
    },
    "priority": {
      "critical": "关键",
      "high": "高",
      "medium": "中",
      "low": "低"
    },
    "roadmapItem": {
      "estimatedCompletion": "预计完成时间",
      "dependencies": "依赖项",
      "challenges": "挑战",
      "impact": "影响",
      "progress": "进度"
    },
    "items": {
      "attorneyTools": {
        "title": "律师工具门户",
        "description": "为持牌律师提供的专属板块，包含法院记录查询、文件资源和专业工具。律师专属功能的基础。",
        "impact": "为法律专业人士提供专属功能，同时保持核心资源的共享访问"
      },
      "courtlistener": {
        "title": "CourtListener API 集成",
        "description": "与 Free Law Project 的 CourtListener API 完整集成，可访问840万+法院意见和联邦案卷",
        "impact": "提供对联邦判例法和法院记录的基础访问"
      },
      "pacer": {
        "title": "PACER 认证与数据访问",
        "description": "实现 PACER 认证 API 和经济高效的文件检索系统",
        "impact": "访问5亿+联邦法院文件和实时案件更新",
        "challenges": {
          "cost": "每页$0.10的成本管理",
          "rateLimit": "速率限制合规",
          "bulk": "批量数据优化"
        }
      },
      "stateStatutes": {
        "title": "州法律数据库",
        "description": "已实现50个州加哥伦比亚特区的完整覆盖，收录5,956项刑事法规，涵盖所有犯罪类别，包括杀人、人身伤害、盗窃、欺诈、毒品犯罪等。全部51个辖区均链接至官方立法网站。",
        "impact": "全国范围内州刑事法规的完整覆盖"
      },
      "aiGuidance": {
        "title": "AI 法律指导引擎",
        "description": "基于案件参数生成个性化法律指导的先进AI系统。目前由 Claude Sonnet 4.6 驱动，支持管辖区感知提示。",
        "impact": "个性化法律援助的核心功能",
        "challenges": {
          "accuracy": "法律准确性验证",
          "bias": "偏见检测和缓解",
          "jurisdiction": "管辖区特定的细微差别"
        }
      },
      "attorneyDocGen": {
        "title": "律师文件生成",
        "description": "为持牌律师提供28个AI驱动的文件模板：17个刑事动议（覆盖50个州加哥伦比亚特区，按县/区划分）和11个移民动议（EOIR格式，按区/分区划分）。涵盖从初始文件到量刑后的所有案件阶段。",
        "impact": "减轻处理大量案件的公设辩护人和法律援助律师的时间负担"
      },
      "publicApiV1": {
        "title": "公共 REST API v1",
        "description": "开放API，为第三方提供法律内容、刑事指控、转处计划、术语表和犯罪记录消除规则的访问。包括OpenAPI规范、可嵌入组件、CORS支持和速率限制。",
        "impact": "使法律援助机构和开发者能够将我们的数据集成到他们自己的工具中"
      },
      "securityAudit": {
        "title": "安全与代码审计",
        "description": "全面的安全加固：从AI提示中移除个人信息、将API密钥从URL迁移至安全头部、结构化生产安全日志、移除1,400多行无用代码并卸载未使用的依赖项。",
        "impact": "更强的数据隐私保护和更干净、更易维护的代码库"
      },
      "bilingualSupport": {
        "title": "英语/西班牙语/中文三语支持",
        "description": "在整个平台上提供完整的三语支持，包括案件指导、权利信息、刑事指控、术语表、移民指导、案件时间线、速查卡片和全站搜索。每种语言超过3,150个翻译键。",
        "impact": "为使用西班牙语和中文的社区提供可访问的法律信息，帮助他们了解司法系统"
      },
      "additionalLanguages": {
        "title": "更多语言支持",
        "description": "在英语、西班牙语和中文之外扩展到越南语、韩语、他加禄语以及移民社区中常用的其他语言。",
        "impact": "为不讲英语的个人提供更广泛的司法系统导航支持"
      },
      "expandedJurisdictions": {
        "title": "扩展管辖区覆盖",
        "description": "增加法院专属规则、当地程序和针对更多州和县的管辖区特定指导。",
        "impact": "为全国各地用户提供更准确、更贴近当地的指导"
      },
      "judgeAnalytics": {
        "title": "法官与法院分析",
        "description": "对量刑模式、认罪协议和司法决策的统计分析",
        "impact": "为案件策略和结果提供预测性见解",
        "challenges": {
          "privacy": "数据隐私问题",
          "significance": "统计显著性",
          "historicalBias": "历史数据中的偏见"
        }
      },
      "mobileApp": {
        "title": "移动应用",
        "description": "适用于iOS和Android的原生移动应用，具备紧急情况下的离线功能",
        "impact": "在逮捕和紧急情况下的可及性"
      },
      "privacyEncryption": {
        "title": "高级隐私与加密",
        "description": "完整的隐私保护：基于NLP的个人信息检测、匿名同意跟踪、传输加密（HTTPS）、静态加密（数据库）以及基于会话的临时性和用户可控的数据删除。",
        "impact": "为弱势用户提供最大程度的隐私保护"
      },
      "clientE2E": {
        "title": "客户端端到端加密",
        "description": "高级未来功能：基于浏览器的加密，用户数据在离开设备前即被加密，确保零知识架构。",
        "impact": "为极其敏感的咨询提供终极隐私保护",
        "challenges": {
          "keyManagement": "在浏览器中安全生成和存储密钥，无需服务器访问",
          "aiCompatibility": "AI处理需要明文——加密与指导质量之间的权衡"
        }
      }
    },
    "badges": {
      "quickWin": "速赢"
    },
    "getInvolved": {
      "title": "参与其中",
      "subtitle": "这是一个社区驱动的项目。以下是您可以贡献的方式：",
      "contribute": {
        "title": "在GitHub上贡献",
        "description": "提交代码、报告错误或提出改进建议"
      },
      "feedback": {
        "title": "分享反馈",
        "description": "告诉我们哪些功能对您最有帮助"
      },
      "spread": {
        "title": "帮助传播",
        "description": "将此工具分享给需要法律援助的人"
      }
    },
    "featureRequest": {
      "modalTitle": "请求新功能",
      "description": "对于如何更好地服务正在了解法律系统的个人，您有什么想法吗？我们很乐意听取您的意见。",
      "nameLabel": "您的姓名",
      "namePlaceholder": "输入您的姓名",
      "emailLabel": "邮箱地址",
      "emailPlaceholder": "输入您的邮箱",
      "descriptionLabel": "功能描述",
      "descriptionPlaceholder": "描述您想看到的功能...",
      "submitButton": "提交请求",
      "cancelButton": "取消",
      "requestButton": "请求新功能",
      "validationName": "信息不完整",
      "validationNameDesc": "请填写所有字段。",
      "validationEmail": "邮箱无效",
      "validationEmailDesc": "请输入有效的邮箱地址。",
      "successTitle": "邮件客户端已打开",
      "successDesc": "您的默认邮件客户端应该已打开。请发送邮件以提交您的请求。",
      "disclaimer": "提交功能请求即表示您同意我们就您的建议与您联系。我们尊重您的隐私，不会分享您的信息。"
    },
    "transparency": {
      "title": "透明承诺",
      "description": "我们相信开放式开发。所有进展、挑战和决策都会公开分享，以保持问责制并与我们服务的社区建立信任。"
    }
  },
  "missionStatement": {
    "reader": {
      "title": "法律信息。",
      "accent": "向所有人开放。",
      "intro": "为面对美国刑事司法或移民执法程序的人及其亲友提供免费、易懂的信息和实际支持。",
      "technology": "让技术成为公共资源",
      "role": "我们的作用",
      "privacy": "我们如何处理信息",
      "sources": "信息来源与透明度",
      "notice": "须知与免责声明",
      "explore": "查找适合您的支持",
      "directory": "浏览资源目录"
    },
    "hero": {
      "title": "使命宣言",
      "subtitle1": "美国的公设辩护工作长期面临经费不足、人员超负荷的困境。公设辩护人及其盟友被要求在几乎一无所有的情况下完成不可能完成的任务。人们的需求与体制所能提供的之间存在结构性差距，而这一差距长期未得到解决。如果您负担得起私人律师或顾问，您已经知道这个体制对您的运作方式有所不同。如果您像大多数人一样无力承担，您就被迫独自面对这一切。OpenDefender 正是为了改变这一现状而建立的。",
      "subtitle2": "OpenDefender 是一项公益服务，致力于为在美国刑事司法或移民执法体系中独自奋战的个人提供及时、有用、便捷的援助。本网站可免费使用。我们的代码按 MIT 许可证开源。"
    },
    "publicGood": {
      "text": "免费使用 · 无需注册 · 无付费墙 · 数据永不出售"
    },
    "goals": {
      "title": "我们的主要目标",
      "expandAccess": {
        "title": "扩大司法服务覆盖面",
        "description": "为任何有需要的人免费提供初步案件支持、及时行动计划和实用指导。最需要这些帮助的人，正是那些一直被迫独自面对这一切的人，在他们人生中最艰难的时刻。"
      },
      "supportDefenders": {
        "title": "支持客户倡导者的工作",
        "description": "为公设辩护人、法律援助律师和社区倡导者提供快速获取汇总数据、程序工具和支持资源的途径，使他们能将更多时间直接用于服务所帮助的人，无论是在法庭内外。"
      },
      "empowerDecisions": {
        "title": "帮助做出明智的决定",
        "description": "通过基于可靠数据的清晰易懂的解释，帮助人们更好地了解自己的权利、选项和下一步行动。每个人都值得拥有保护自己辛苦建立的生活的机会。"
      },
      "increaseFairness": {
        "title": "提高效率和公平性",
        "description": "整合公共法律数据、程序规则和倡导资源，让律师、倡导者和知情的家庭成员能够快速找到所需信息，无需花费数小时搜索。"
      }
    },
    "philosophy": {
      "title": "我们为何构建这个平台",
      "opening": "大多数法律技术是为强大的政府、律师事务所及其代理的客户而建。我们构建 OpenDefender 是为了普通民众。",
      "body": "科技不必是掠夺性的、以利润为导向的。包括人工智能在内的现代科技有潜力成为真正的公共资源。它可以创造免费、易获取且切实有用的公共产品。没有噱头，不是披着公共服务外衣的数据收割。对于多年来几乎没有任何支持、独自在一个对他们不利的复杂法律体系中挣扎的普通劳动者而言，这种潜力意义深远。"
    },
    "principles": {
      "title": "指导原则",
      "description": "本项目以公平、透明、数据隐私以及遵守适用法律和法律执业道德准则为指导原则。",
      "disclaimer": "OpenDefender 不能替代持证律师。它是一个指导工具，旨在帮助您了解正在发生的事情、您的选择以及在哪里找到合适的支持，无论是法律上的、后勤上的还是个人方面的。"
    }
  },
  "errorRecovery": {"title": "出现了问题", "description": "发生了意外错误。您可以重新加载此页面或返回首页。", "warning": "重新加载或离开此页面可能会丢失尚未保存的输入内容。服务器临时记录的到期方式见隐私政策。", "reload": "重新加载页面", "home": "返回首页", "privacy": "隐私政策"},
  "missingPage": {"title": "找不到此页面", "description": "您要查找的页面可能已移动，或链接有误。", "home": "返回首页", "resources": "浏览资源"},
  "privacyPolicy": {
    "reader": {"contents": "本页内容 · {{count}} 个类别", "index": "隐私政策目录", "sources": "数据来源"},
    "hero": {
      "title": "隐私政策",
      "subtitle": "我们致力于保护您的隐私。本政策说明我们如何处理您的信息。",
      "lastUpdated": "最后更新：2026年12月3日"
    },
    "notice": {
      "title": "隐私优先平台：",
      "description": "我们尽量减少数据，使用必要的会话 Cookie，并将案件记录暂存在服务器内存中，而非永久数据库。"
    },
    "principles": {
      "title": "我们的隐私原则",
      "noPersonalData": {
        "title": "尽量减少数据",
        "description": "公共指导无需提供姓名、电子邮件地址或电话号码。我们使用有效期为六小时的必要会话 Cookie 来保障安全并确认记录归属。案件记录保存在服务器临时内存中，约六小时后失效，服务重启时可能更早清除。"
      },
      "anonymizedData": {
        "title": "汇总使用信息",
        "description": "您无需注册账户即可使用公共指导。我们可能会使用汇总的使用信息来改进服务，具体用途如下。",
        "usage": {
          "metrics": "了解平台使用情况以改善用户体验",
          "improvements": "确定哪些功能和资源最有帮助",
          "integrations": "向希望接入我们服务的机构提供汇总使用信息"
        }
      },
      "noSharing": {
        "title": "不出售个人数据",
        "description": "我们不出售个人数据。托管、安全、地图和法律数据提供商可能处理有限的请求信息。只有使用 AI 辅助功能时，AI 输入才会发送至 Anthropic。"
      }
    },
    "caseData": {
      "title": "我们如何处理案件路线图和AI工具数据",
      "summary": "信息处理方式因工具而异。有些工具将答案保留在您的浏览器中；AI 辅助工具会发送信息进行处理。以下说明哪些信息会离开您的设备。",
      "memoryOnly": {
        "title": "存储什么，不存储什么",
        "description": "自由文本字段和聊天消息可能包含身份信息或敏感的案件细节。案件输入和生成的指导保存在服务器临时内存中，而非永久的公共案件数据库。AI 功能处理完成请求所需的字段或文件文字。自动遮盖身份信息是一项额外保护措施，可能遗漏敏感细节。"
      },
      "piiRedaction": {
        "title": "额外保障：AI 处理前自动遮盖",
        "description": "在将信息发送给 Anthropic 进行 AI 处理前，我们会尝试遮盖电话号码、电子邮箱地址和社会安全号码等常见身份信息。姓名、案号和其他可识别个人身份的细节仍可能保留。"
      },
      "autoDelete": {
        "title": "短期案件记录",
        "description": "案件、反馈及相关同意记录通常会在约六小时后从服务器内存中过期，服务重启时可能会更早清除。我们在共享数据库中使用临时编码标识符，协调各服务器删除记录。这些标识符不含案情。部分同意记录、审计和安全相关的元数据可能保留在内存中，直到服务重启。运行日志和服务提供商的记录适用各自的保留期限。"
      },
      "serverRestart": {
        "title": "在浏览器中运行的表单和工具",
        "description": "记录清除和附带后果筛查工具在您的浏览器中处理答案。我们的照护者表格选择器链接到官方文件，不收集您家庭的表格答案。接案材料、支持页面的信函编辑器，以及减轻情节备忘录工具的基本表单和导出功能，不会将内容发送给 AI 处理。信函生成器在浏览器中生成草稿，不会将信函内容发送给 Anthropic。可选的 AI 润色功能会发送输入的信息进行处理。常规网站请求、必要 Cookie 和技术日志仍然适用。"
      }
    },
    "documentSummarizer": {
      "title": "文件摘要工具隐私说明",
      "summary": "文件摘要工具会将提取文字发送至 Anthropic，以生成摘要。以下保障和限制适用。",
      "noStorage": {
        "title": "临时文件处理",
        "description": "上传的文件字节和提取文字在服务器内存中临时处理，不会保存到永久文件数据库。服务重启可能更早清除。"
      },
      "aiProcessing": {
        "title": "Anthropic AI 处理",
        "description": "文件文字会发送给 Anthropic，以生成摘要。自动遮盖可能遗漏敏感细节。Anthropic 通常在30天内删除 API 输入和输出，但安全和法律要求可能构成例外。"
      },
      "summaryNotStored": {
        "title": "下载和分享的副本",
        "description": "OpenDefender 不建立永久的公共文件或摘要库。下载的文件、打印件、剪贴板内容和您分享的副本，与我们的临时记录相互独立。清除 OpenDefender 记录不会删除这些副本。信函、接案材料和减轻情节文件同样如此。"
      },
      "security": {
        "title": "安全与同意",
        "description": "处理使用加密连接。请仅上传您有权使用的文件，删除不必要的敏感信息，并对照原文核查每份 AI 摘要。"
      },
      "supportedFiles": {
        "title": "可上传的文件",
        "description": "支持上传工具所示限制内的含文本 PDF、DOCX、TXT 文件以及清晰的印刷文字图片。上传前请删除不必要的个人信息。"
      },
      "tool": {
        "title": "文件摘要工具",
        "description": "获取由 AI 生成的法律文件白话摘要",
        "close": "关闭",
        "consentHeading": "上传文件前，请了解以下事项：",
        "memoryProcessing": "OpenDefender 不会将您的文件写入永久文件数据库。生成摘要时，文件会在服务器内存中临时处理。",
        "summaryLibrary": "OpenDefender 不会建立永久摘要库。结果会返回到此浏览器；如需保留，请下载副本。",
        "aiProcessing": "您的文件将由 Anthropic 的 AI 服务 Claude 分析。",
        "providerRetention": "OpenDefender 会将文件文字（包括从图片中识别的文字）发送给 Anthropic 生成摘要。Anthropic 可能保留文字和摘要最多 30 天，某些情况下根据其条款保留更长时间。",
        "courtProceedings": "如果您涉及法律案件，法庭可能会询问您曾使用哪些资源理解法律文件，包括本工具。",
        "notLegalAdvice": "本工具仅提供信息性摘要，并非法律建议。AI 可能出错或遗漏重要细节。重要法律文件应由律师审查。",
        "reviewLinks": "请查看：",
        "privacyLink": "隐私政策",
        "termsLink": "服务条款",
        "disclosureLink": "完整披露",
        "consentAgreement": "我了解文件的用途，并同意将文字发送给 Anthropic。我了解摘要不构成法律建议。",
        "continue": "继续上传文件",
        "chooseDifferent": "选择其他文件",
        "dropHere": "将文件拖放到这里",
        "release": "松开以上传",
        "clickOrDrag": "点击上传，或拖放文件",
        "fileTypes": "PDF/DOCX 最大 10 MB；TXT 最大 1 MB；PNG、JPEG 或 WebP 最大 5 MB。",
        "imageTextNote": "图片会先转换为文字再生成摘要。请使用清晰的印刷文字图片。手写内容、图表和版式可能无法识别；请将摘要与原件核对。",
        "documentType": "文件类型（有助于提高摘要准确度）",
        "documentTypes": {
          "contract": "合同/协议",
          "courtFiling": "法院文件/动议",
          "evidence": "证据文件",
          "general": "一般法律文件",
          "policeReport": "警方报告"
        },
        "supported": "支持格式：",
        "back": "返回",
        "summarize": "生成文件摘要",
        "analyzing": "正在分析您的文件……",
        "processingTime": "较大的文件可能需要最多一分钟",
        "qnaTitle": "就此文件提问",
        "qnaDescription": "您可以继续就文件提问。回答会使用文件文字和直接引文。每次提问都会将文件文字发送至 Anthropic；标准 API 可能保留最多30天。",
        "disclaimerTitle": "免责声明",
        "disclaimerBody": "此 AI 生成的摘要仅供参考，并非法律建议。摘要可能有错误或遗漏重要细节。请让律师审查原始文件。",
        "privacyTitle": "隐私与保留",
        "privacyBody": "OpenDefender 会将文件文字（包括从图片中识别的文字）发送给 Anthropic 生成摘要。Anthropic 可能保留文字和摘要最多 30 天，某些情况下根据其条款保留更长时间。",
        "downloadSummary": "下载摘要",
        "another": "总结另一份文件"
      }
    },
    "noDataTools": {
      "title": "浏览器工具",
      "description": "记录清除和附带后果筛查工具在您的浏览器中处理答案。接案材料以及减轻情节备忘录工具的基本表单和导出功能，不会将内容发送给 AI 处理。可选 AI 润色会发送输入的信息进行处理。下载的副本保留在您的设备上；常规网站请求和技术日志仍然适用。"
    },
    "technical": {
      "title": "技术详情",
      "sessions": {
        "title": "会话数据与 Cookie",
        "description": "OpenDefender 使用必要的 od.sid 会话 Cookie 来保障安全并确认记录归属，通常有效六小时。浏览器存储也会记住语言、主题等设置及部分工具的使用限制。我们不使用广告 Cookie 或跨网站跟踪像素。如果案件指导中断，此标签页可能会暂存您的回答，以便恢复。回答将在六小时后过期。如果标签页已暂停，可能要等到恢复运行时才会清除这些回答。"
      },
      "logs": {
        "title": "服务器日志",
        "description": "为保障安全和排查故障，OpenDefender 及其托管服务商可能会处理 IP 地址、会话标识符、浏览器类型和访问时间。技术日志与案件记录的保留期限各自独立。"
      },
      "external": {
        "title": "外部数据源",
        "description": "我们的平台访问公共法律数据库和服务来为您提供信息：",
        "services": {
          "anthropic": "Anthropic Claude Sonnet 4.6：用于案件指导、文件摘要、律师文件起草与摘要，以及可选的减轻情节 AI 润色。AI 处理前的自动遮盖可能遗漏敏感细节。API 输入和输出通常在30天内删除，但安全和法律要求可能构成例外；默认不用于模型训练。请参阅 ",
          "anthropicTermsLink": "Anthropic 的商业 API 条款",
          "anthropicTermsSuffix": "，了解其数据保留的更多信息。",
          "govInfo": "GovInfo.gov API - 用于联邦刑事法规（美国法典第18编）",
          "courtListener": "CourtListener API - 用于判例法和法院数据",
          "recap": "RECAP Archive - 用于联邦法院文件",
          "cornell": "Cornell Legal Information Institute - 用于法律法规",
          "openLaws": "OpenLaws API - 用于州法规文本和法律数据",
          "legiScan": "LegiScan API - 用于跟踪各司法管辖区的立法法案变更和法规更新",
          "bjs": "司法统计局 (BJS) API - 用于犯罪统计和受害趋势数据",
          "lsc": "法律服务公司 (LSC) - 用于查找您附近的民事法律援助组织",
          "eoir": "EOIR.gov - 用于查找您所在地区的移民法律服务提供者",
          "nominatim": "OpenStreetMap Nominatim - 用于根据您的邮政编码查找附近的法院和公设辩护人办公室。您的位置查询将发送到此免费开源地图服务。"
        },
        "note": "查询可能会传输至这些服务。我们会尝试在 AI 处理前遮盖常见身份信息，但自动遮盖可能遗漏敏感内容。请查阅提供商政策，并避免提交不必要的个人信息。"
      },
      "captcha": {
        "title": "验证码验证",
        "description": "我们使用 Cloudflare Turnstile 来保护我们的 AI 功能免受自动化滥用。当您提交法律指导请求时，Turnstile 可能会收集有限的浏览器信息（例如浏览器类型和交互模式）以验证您是真人。此数据由 Cloudflare 处理，受其隐私政策约束。我们不会从此过程中接收或存储任何个人数据。"
      }
    },
    "rights": {
      "title": "您的隐私权利",
      "description": "OpenDefender 尽量减少数据，公众指导不设用户账户。以下做法适用：",
      "list": {
        "noDataStored": "不设永久的公共案件数据库；案件和反馈记录在服务器内存中约六小时后失效",
        "sessionControl": "关闭浏览器不会立即清除服务器记录；到期或服务重启时清除临时记录",
        "noTracking": "无广告 Cookie 或跨网站跟踪；使用有效期为六小时的必要会话 Cookie"
      }
    },
    "changes": {
      "title": "本政策的变更",
      "description": "我们可能会不时更新本隐私政策。最后更新日期显示在本页顶部。在变更后继续使用我们的平台即表示接受更新后的政策。"
    },
    "contact": {
      "title": "关于隐私的问题？",
      "description": "如果您对我们如何保护您的隐私有疑问，请通过我们的公开 GitHub 仓库或社区渠道联系我们。"
    }
  },
  "documentLibrary": {
    "reader": {
      "heading": "读懂案件文书。",
      "search": "查找文书",
      "clear": "清除筛选条件",
      "note": "这些指南解释文书的内容。文书名称、格式和要求可能有所不同。如需本人案件文书的副本，请联系签发机构。",
      "help": "对文书还有疑问？",
      "helpText": "人工智能助手可以解释常见术语。如对具体案件或期限有疑问，可以咨询律师。",
      "chat": "打开人工智能助手"
    },
    "title": "案件文件库",
    "subtitle": "了解您在案件过程中可能收到的文件。每个部分都用通俗易懂的语言进行了解释。",
    "importance": {
      "critical": "关键",
      "important": "重要",
      "informational": "参考信息"
    },
    "card": {
      "purpose": "用途",
      "whatToDo": "收到这份文件后该怎么做",
      "sections": "文件各部分"
    },
    "filter": {
      "label": "筛选条件：",
      "phase": "案件阶段",
      "category": "类别",
      "allPhases": "所有阶段",
      "allCategories": "所有类别",
      "criminal": "刑事司法",
      "immigration": "移民",
      "showing": "{{count}} 份文件"
    },
    "tabs": {
      "criminal": "刑事司法",
      "immigration": "移民"
    },
    "noDocuments": "没有符合您筛选条件的文件。",
    "cta": {
      "title": "需要个性化指导？",
      "description": "我们的 AI 助手可以帮助您了解在您的具体情况下应该拥有哪些文件。",
      "button": "获取指导"
    }
  },
  "documents": {
    "citationTicket": {
      "title": "传票/罚单",
      "description": "针对轻微违法行为发出的书面通知，代替实际逮捕。",
      "purpose": "本文件正式通知您被指控的罪名，并告诉您何时何地出庭。它相当于法院传唤通知。",
      "whatToDo": "妥善保管这份文件！记下开庭日期和案件编号。如果在规定日期未到庭，可能会被发出逮捕令。",
      "sections": {
        "charges": { "label": "罪名/指控", "explanation": "这部分显示了您被指控的行为。它引用了您涉嫌违反的具体法律或法规。" },
        "courtDate": { "label": "出庭日期", "explanation": "这是您必须出庭的日期和时间。错过这个日期可能会导致额外指控和逮捕令。" },
        "caseNumber": { "label": "案件/传票编号", "explanation": "您案件的唯一标识号。您在网上查询案件或致电法院时需要用到这个编号。" },
        "bailAmount": { "label": "保释金金额", "explanation": "您可能需要支付的释放或免于入狱的金额。并非所有传票都包含此项。" }
      }
    },
    "arrestWarrant": {
      "title": "逮捕令",
      "description": "授权警察逮捕您的法院命令。",
      "purpose": "这份由法官签署的文件赋予警察逮捕您的法律权力。它意味着法官发现有足够证据（合理理由）相信您实施了犯罪。",
      "whatToDo": "如果有人向您出示逮捕令，不要抗拒。要求获得副本并记下法官姓名和所列指控。立即联系律师。",
      "sections": {
        "probableCause": { "label": "合理理由陈述", "explanation": "这解释了法官为什么认为您可能犯了罪。它概述了针对您的证据或指控。" },
        "judgeSignature": { "label": "法官签名", "explanation": "有效的逮捕令必须由法官或地方法官签署。没有签名，逮捕令可能无效。" },
        "chargesListed": { "label": "所列指控", "explanation": "您被指控的具体犯罪。这决定了您案件的严重程度以及您可能面临的处罚。" }
      }
    },
    "propertyVoucher": {
      "title": "财物收据",
      "description": "列出逮捕时从您身上没收的所有个人物品的收据。",
      "purpose": "这是警察在逮捕您时拿走的物品的证明。案件结案后，您需要凭此取回财物。",
      "whatToDo": "保管好这份文件！检查所有物品是否正确列出。您需要凭收据编号取回财物。如有物品遗漏请立即报告。",
      "sections": {
        "itemsList": { "label": "物品清单", "explanation": "从您身上没收的所有物品的详细清单——钱包、手机、首饰、现金等。签字前请核实是否准确。" },
        "voucherNumber": { "label": "收据编号", "explanation": "取回财物时需要的唯一编号。请另外记下，以防丢失原件。" },
        "officerInfo": { "label": "警官信息", "explanation": "没收您财物的警官的姓名和警号。如果对物品有争议，这些信息会有帮助。" }
      }
    },
    "bookingPapers": {
      "title": "入监文件",
      "description": "您被送入看守所时创建的文件。",
      "purpose": "这些文件记录了您的逮捕信息、针对您的指控和您的个人信息。它们将成为您逮捕记录的一部分。",
      "whatToDo": "检查是否准确。入监文件中的错误可能会在以后造成问题。记下您的入监编号——家人可以用它来找到您或办理保释。",
      "sections": {
        "personalInfo": { "label": "个人信息", "explanation": "您的姓名、地址、出生日期和体貌特征。请确保这些信息准确，以避免身份问题。" },
        "arrestDetails": { "label": "逮捕详情", "explanation": "您被逮捕的时间、地点和原因。这些信息对您的辩护很重要。" },
        "bookingNumber": { "label": "入监编号", "explanation": "您在看守所的唯一标识号。家人可以用它在看守所系统中找到您或安排保释。" }
      }
    },
    "mirandaAcknowledgment": {
      "title": "米兰达权利告知书",
      "description": "记录您已被告知权利的表格。",
      "purpose": "此文件证明警察在询问您之前已告知您享有沉默权和获得律师帮助的权利。",
      "whatToDo": "您不必签署此文件。即使签了，也不代表您放弃了权利——您仍然可以随时保持沉默并要求律师。",
      "sections": {
        "rightsListed": { "label": "所列权利", "explanation": "您的米兰达权利：沉默权、您所说的任何话都可能在法庭上被用作不利于您的证据、获得律师帮助的权利、如果无力负担可获得免费律师的权利。" },
        "waiverSection": { "label": "弃权部分", "explanation": "这询问您是否自愿放弃这些权利。您不必签署。即使签了，在讯问过程中您也可以随时行使这些权利。" }
      }
    },
    "criminalComplaint": {
      "title": "刑事起诉书",
      "description": "正式指控您犯罪的文件。",
      "purpose": "这是检察官对您被指控的犯罪及其声称证明您有罪的基本事实的正式陈述。它开启了您的刑事案件。",
      "whatToDo": "与您的律师仔细阅读此文件。它会准确告诉您被指控的罪名。您的辩护策略将围绕回应这些指控来制定。",
      "sections": {
        "charges": { "label": "刑事指控", "explanation": "您被指控的具体犯罪，包括程度（轻罪与重罪）。每项指控有不同的潜在处罚。" },
        "factsAlleged": { "label": "事实陈述", "explanation": "检察官版本的事件经过。这是他们在审判中将试图证明的内容。您的律师会寻找这个叙述中的漏洞。" },
        "statuteCitations": { "label": "法规引用", "explanation": "您涉嫌违反的具体法律条文。这些法规定义了检察官必须证明什么才能给您定罪。" }
      }
    },
    "arraignmentNotice": {
      "title": "提审通知",
      "description": "逮捕后首次出庭的通知。",
      "purpose": "此通知告诉您何时何地参加提审——在提审中您将被正式告知指控并被要求做出答辩。",
      "whatToDo": "不要错过这个日期。提早到达。法官会要求您作出答辩——您的律师必须建议您选择哪种。如果您还没有律师，在此次听证时告知法官。",
      "sections": {
        "courtLocation": { "label": "法院地点", "explanation": "您必须出席的具体法院、房间号和地址。提早到达以通过安检并找到正确的法庭。" },
        "dateTime": { "label": "日期和时间", "explanation": "您必须出庭的确切时间。错过这个日期很可能会导致发出逮捕令。" },
        "caseNumber": { "label": "案件编号", "explanation": "您的唯一案件标识号。到达时用此号码向法院书记员报到。" }
      }
    },
    "bailBondOrder": {
      "title": "保释/担保令",
      "description": "法院关于保释和释放条件的决定。",
      "purpose": "本文件说明您需要支付多少保释金、释放期间必须遵守的条件以及违反这些条件的后果。",
      "whatToDo": "严格遵守所有条件。违反可能导致重新逮捕和保释被撤销。保管好这份文件——上面列有您的下次开庭日期。",
      "sections": {
        "bailAmount": { "label": "保释金金额", "explanation": "释放您所需的金额。您可以支付全额（案件结束后退还），也可以找保释担保人（通常需支付10–15%的不可退还费用，因州而异）。" },
        "conditions": { "label": "释放条件", "explanation": "保释期间必须遵守的规则——比如不得联系某些人、不得离开本州或接受药物检测。违反这些规定可能会让您重新入狱。" },
        "nextCourtDate": { "label": "下次开庭日期", "explanation": "您下次必须出庭的时间。缺席将导致保释金被没收并发出逮捕令。" }
      }
    },
    "discoveryDocuments": {
      "title": "证据开示文件",
      "description": "检方必须与辩方分享的证据。",
      "purpose": "这些是检察官计划在审判中用来指控您的所有材料。您的律师有权查看这些证据以准备辩护。",
      "whatToDo": "与您的律师仔细审阅这些文件。证据开示可以揭示检方案件中的薄弱环节或支持您无罪的证据。",
      "sections": {
        "policeReports": { "label": "警察报告", "explanation": "警官对事件的书面描述。这些报告中通常包含可以被质疑或被其他证据反驳的细节。" },
        "witnessStatements": { "label": "证人陈述", "explanation": "证人对警察所说的话。您的律师将分析这些内容的不一致之处，并为交叉询问做准备。" },
        "evidenceList": { "label": "证据清单", "explanation": "实物证据、视频、照片、实验室结果等。您的律师可以质疑这些证据的收集或解读方式。" }
      }
    },
    "pleaOffer": {
      "title": "认罪协议",
      "description": "检察官提出的不经审判解决案件的书面提议。",
      "purpose": "这是一项交易提议：对某些指控认罪以换取减轻处罚或撤销部分指控。大约90%的案件是通过认罪协议解决的。",
      "whatToDo": "在回复前与律师仔细讨论。考虑证据的强度、可能的审判结果和个人情况。您不必接受。",
      "sections": {
        "offeredCharges": { "label": "认罪的指控", "explanation": "您将承认有罪的具体指控。这些可能比您最初的指控轻。" },
        "recommendedSentence": { "label": "建议刑罚", "explanation": "检察官建议的处罚。注意：法官不一定要遵循这个建议。" },
        "deadline": { "label": "提议截止日期", "explanation": "您有多长时间接受这个协议。截止日期过后，提议可能会被撤回或变得更不利。" }
      }
    },
    "subpoena": {
      "title": "传票",
      "description": "要求您出庭或提供文件的法院命令。",
      "purpose": "这在法律上强制您作为证人作证或提交文件/记录。无视传票可能导致藐视法庭的指控。",
      "whatToDo": "请认真对待！如果您对作证有顾虑，请联系律师。除非法官准许，您必须在规定日期出庭。",
      "sections": {
        "appearanceRequired": { "label": "出庭要求", "explanation": "您必须出庭的时间和地点。这不是可选的——未出庭可能导致被逮捕。" },
        "documentsRequested": { "label": "要求提供的文件", "explanation": "您必须携带的具体记录或物品。「文件传票「要求您提交相关文件。" }
      }
    },
    "sentencingOrder": {
      "title": "判决令/判决书",
      "description": "定罪后写明您刑罚的正式文件。",
      "purpose": "这是法院对您处罚的最终决定——监禁时间、罚款、缓刑、社区服务等。它将成为您永久记录的一部分。",
      "whatToDo": "检查是否准确。了解您必须遵守的所有条件。知道上诉截止日期（通常为30天）。保管好这份文件。",
      "sections": {
        "sentenceImposed": { "label": "判处的刑罚", "explanation": "您的具体处罚——监禁时间、是否缓期执行，以及执行方式（直接服刑 vs. 工作释放等）。" },
        "finesRestitution": { "label": "罚款和赔偿", "explanation": "您需要支付的费用——法庭费用、罚款和对受害者的赔偿。这些是具有法律约束力的债务。" },
        "probationTerms": { "label": "缓刑条件", "explanation": "缓刑期间必须遵守的规则——向缓刑监督官报到、药物检测、旅行限制等。违反可能导致入狱。" },
        "appealRights": { "label": "上诉权利", "explanation": "关于您对定罪或刑罚提出上诉的权利的信息。您通常有30天时间提起上诉。" }
      }
    },
    "noticeToAppearI862": {
      "title": "出庭通知 (NTA)",
      "description": "启动驱逐程序的主要指控文件。",
      "purpose": "这是 ICE 正式通知您他们要驱逐您的文件。它要求您在移民法官面前出庭，并列出他们声称可以将您从美国遣返的理由。",
      "whatToDo": "立即找移民律师！记下您的 A 号码和听证日期。查看提供的免费法律服务清单。千万不要错过听证——缺席会导致自动驱逐令。",
      "sections": {
        "aNumber": { "label": "外国人登记号 (A-Number)", "explanation": "您在移民系统中的唯一9位数标识号。您需要用它在网上或电话查询案件状态。" },
        "charges": { "label": "移民指控", "explanation": "ICE 声称可以驱逐您的法律理由——签证过期、未经检查入境、刑事定罪等。" },
        "hearingInfo": { "label": "听证信息", "explanation": "移民法庭听证的日期、时间和地点。有时会显示「待定」，届时您会收到单独通知。" },
        "legalServices": { "label": "免费法律服务清单", "explanation": "您所在地区免费或低成本移民律师的联系信息。请立即联系。" }
      }
    },
    "recordDeportableAlienI213": {
      "title": "可驱逐/不可入境外国人记录",
      "description": "ICE 对您被逮捕和拘留原因的记录。",
      "purpose": "此文件记录了移民官员逮捕您的方式和原因，包括您所做的任何陈述。它经常被用作不利于您的证据。",
      "whatToDo": "与律师仔细审查此文件。检查事实中的错误。如果您未被适当告知权利，您所做的任何陈述都可以被质疑。",
      "sections": {
        "arrestCircumstances": { "label": "逮捕情况", "explanation": "ICE 逮捕您的方式、时间和地点。这可能包括他们是否持有适当的逮捕令。" },
        "statementsRecorded": { "label": "记录的陈述", "explanation": "ICE 说您在被逮捕时告诉他们的话。这些陈述可能被用来对付您，因此请与律师核实其准确性。" }
      }
    },
    "bondHearingNotice": {
      "title": "保释听证通知",
      "description": "关于您请求从移民拘留中释放的听证通知。",
      "purpose": "此通知告诉您何时可以请求移民法官设定保释金，以便在案件审理期间被释放。",
      "whatToDo": "准备证明您不会逃跑或构成危险的证据——社区关系、就业情况、在美国的家人等。律师可以大大提高您的机会。",
      "sections": {
        "hearingDate": { "label": "听证日期", "explanation": "您可以提出释放申请的时间。错过此日期意味着您将被拘留直到遣返听证。" },
        "eligibilityInfo": { "label": "资格信息", "explanation": "由于犯罪记录或其他因素，有些人可能没有资格获得保释。律师可以解释您的具体情况。" }
      }
    },
    "warrantOfRemovalI205": {
      "title": "遣返/驱逐令",
      "description": "授权 ICE 实际驱逐您的命令。",
      "purpose": "这意味着移民法官已下令遣返您，ICE 现在可以执行驱逐。此令在您败诉或放弃抗辩权之后发出。",
      "whatToDo": "立即联系律师了解上诉选项。您可能只有有限的时间（向 BIA 上诉的期限为30天）。查看您是否有资格获得任何救济或保护。",
      "sections": {
        "removalOrder": { "label": "遣返令", "explanation": "要求您离开美国的正式命令。它包括遣返您的法律依据。" },
        "appealDeadline": { "label": "上诉截止日期", "explanation": "您有多长时间来质疑此命令。错过截止日期可能会失去留下来抗辩的机会。" }
      }
    },
    "orderOfSupervisionI220B": {
      "title": "监管令",
      "description": "当您有遣返令但无法立即被驱逐时的释放条件。",
      "purpose": "如果您有最终驱逐令，但您的祖国不接受您或存在其他障碍，ICE 可能会在严格条件下释放您并进行监管。",
      "whatToDo": "严格遵守所有条件。按要求报到。违规可能导致重新拘留。继续与律师合作寻找其他选项。",
      "sections": {
        "reportingRequirements": { "label": "报到要求", "explanation": "您需要多久以及在哪里向 ICE 报到。错过报到可能导致立即被拘留。" },
        "travelRestrictions": { "label": "旅行限制", "explanation": "对您旅行范围的限制。通常未经许可不能离开所在地区，绝对不能离开美国。" }
      }
    },
    "expeditedRemovalI860": {
      "title": "快速遣返通知",
      "description": "无需法庭听证即可快速驱逐的命令。",
      "purpose": "此命令适用于在边境或边境附近被截获的没有有效入境文件的人。它允许在不见移民法官的情况下进行驱逐。",
      "whatToDo": "如果您担心回国后会受到迫害，您必须立即告诉官员。说「我害怕回到我的国家。「这将触发可信恐惧面谈。",
      "sections": {
        "removalGrounds": { "label": "遣返理由", "explanation": "ICE 声称可以快速遣返您的原因——通常是未经检查入境或使用伪造文件。" },
        "fearClaim": { "label": "恐惧申诉", "explanation": "如果您害怕回到自己的国家（担心暴力、迫害等），您必须表达这种恐惧才能获得听证机会。这是您避免立即被遣返的唯一机会。" }
      }
    },
    "guidance": {
      "documentsSection": {
        "title": "您应该拥有的文件",
        "description": "根据您的案件阶段，您应该已经收到了这些重要文件。点击任何文件了解更多。",
        "noneFound": "此阶段没有特定的预期文件。",
        "learnMore": "了解更多",
        "viewLibrary": "查看所有文件"
      }
    }
  },
  "guidance": {
    "ohioSavedChargeNotice": "需要确认所选指控。已保存的指南已隐藏，因为其内容可能取决于无法核实的指控。新会话可重新选择指控；问答中也有适用于不知道自己面临哪些指控的选项。",
    "checkOhioCharges": "重新核对俄亥俄州当前的罪名",
    "yourCharges": {
      "pendingReviewWarning": {
        "title": "尚未经律师审查。",
        "body": "此说明仅作为一般起点。在依赖此内容之前，请向持牌刑事辩护律师核实具体内容。"
      },
      "translationDraftWarning": {
        "title": "暂定翻译。",
        "body": "此翻译由机器辅助生成，尚未经双语法律专业人士审核。请与您的律师核实关键术语。"
      },
      "jurisdictionCoverageWarning": {
        "title": "州级具体信息尚未核实。",
        "body": "这是一般性的罪名信息。我们目前还没有核实该罪名的州级具体细节。请向持牌律师确认您案件适用的规则、期限和刑罚。"
      }
    },
    "validation": {
      "sourcePending": "核心指导已准备好。可选的来源核查仍在进行。",
      "sourceComplete": "核心指导已准备好。可选的来源核查会在可用时显示。",
      "sourceUnavailable": "部分可选的核验信息暂时无法使用；主要指引不受影响。"
    }
  },
  "chat": {
    "openChat": "打开法律指导对话",
    "progress": {
      "step": "第 {{current}} 步，共 {{total}} 步",
      "safety": "安全",
      "safetyDesc": "检查您是否需要紧急帮助",
      "location": "地点",
      "locationDesc": "告诉我们您的案件在哪里",
      "charges": "指控",
      "chargesDesc": "选择您面临的指控",
      "situation": "情况",
      "situationDesc": "您的案件阶段和当前状态",
      "details": "详情",
      "detailsDesc": "描述发生了什么以获取个性化指导"
    },
    "concerns": {
      "employment": "工作影响",
      "childcare": "儿童照顾",
      "familyCare": "家庭照顾",
      "housing": "住房",
      "finances": "财务",
      "transportation": "交通",
      "mentalHealth": "心理健康与治疗",
      "personalHealth": "个人健康",
      "immigration": "移民身份",
      "reputation": "名誉",
      "courtLogistics": "法庭事务",
      "done": "继续",
      "selectPrompt": "点击所有适用项，然后继续",
      "selected": "已选",
      "none": "未选择"
    },
    "messages": {
      "welcome": "您好！我是提供一般教育信息的 AI 助手。聊天使用会话 Cookie 和临时内存记录；AI 消息会按披露由 Anthropic 处理。\n\n您现在是否处于紧急情况？",
      "emergencyAdviceFull": "🚨 **逮捕或拘留期间**\n\n**身体抵抗：** 身体抵抗，即使是对非法逮捕，也可能使您处于人身危险之中并导致额外指控。挑战非法逮捕的适当途径是通过事后的法律程序，而非在接触当时。\n\n**沉默权：** 宪法第五修正案保护免于自证其罪。通过清楚声明您正在行使该权利来行使它。法院认定，一旦该权利被明确援引，警察必须停止讯问。关于您要去哪里、在做什么或住在哪里的问题不必回答。\n\n**律师权：** 羁押讯问中的米兰达保障包括保持沉默和要求律师的权利；这些保障不以正式提出指控为前提。第六修正案规定的律师权在正式刑事程序开始时生效，而非仅因被捕就生效。这包括首次在司法官员面前出庭、被告知指控且人身自由受到限制的情形，即使尚未有大陪审团起诉或正式提审。\n\n在羁押讯问中明确要求律师后，讯问必须停止。警方通常不得在律师不在场时重新开始讯问；例外包括当事人主动重新交谈并有效放弃该权利，或羁押中断符合相关法律条件。无力支付律师费的人，在符合条件的刑事案件中可以获得法院指定的律师。资格和指定程序取决于指控和司法管辖区。根据米兰达规则，无力聘请律师且希望有律师协助的人，在羁押讯问前也有获得律师的保障；当局可以选择不进行讯问。\n\n**同意搜查：** 明确拒绝同意搜查可为您的案件保护某些权利和法律保障，即使警察仍然进行搜查。\n\n**文件记录：** 警官警号、车号以及接触期间在场证人的身份等信息，通常对审查该事件的律师很有帮助。\n\n---\n**您接下来想做什么？**",
      "mainMenu": "有什么我可以帮助您的？",
      "stateQuestion": "让我为您提供个性化的指导。首先，您的案件在哪个州？",
      "chargeQuestion": "收到，{{state}}。您面临什么指控？请选择所有适用的。",
      "stageQuestion": "您的案件目前处于什么阶段？",
      "custodyQuestion": "您目前是被拘留还是已被释放？",
      "attorneyQuestion": "您是否已有律师或公设辩护人？",
      "descriptionPrompt": "感谢您提供的信息。现在，请简要描述发生了什么，这有助于提供更相关的指导。\n\n（信息会由 AI 分析。我们会尝试遮盖常见身份信息，但可能遗漏。请避免不必要的敏感信息。临时记录和 Anthropic 保留期限详见隐私政策。）",
      "descriptionPromptWithWarning": "感谢您的信息。在下一步之前——**您无需说明发生了什么。**\n\n我们无需了解您案件的任何细节，就能向您说明您的权利、接下来会发生什么以及应该联系谁。\n\n如果您选择分享详情：这里的任何内容都不具有隐私保护或保密性，不受律师-委托人特权保护。Anthropic 通常会在 30 天内删除您的消息，但出于安全或法律要求可能会保留更久。如果法院或政府机构提出请求，这些内容可能被披露。\n\n对大多数人来说更安全的选择：跳过详情。您的指导仍将针对您的具体指控和所在州。",
      "privilegeWarning": "感谢您的信息。在下一步之前——**您无需说明发生了什么。**\n\n我们无需了解您案件的任何细节，就能向您说明您的权利、接下来会发生什么以及应该联系谁。\n\n如果您选择分享详情：这里的任何内容都不具有隐私保护或保密性，不受律师-委托人特权保护。Anthropic 通常会在 30 天内删除您的消息，但出于安全或法律要求可能会保留更久。如果法院或政府机构提出请求，这些内容可能被披露。\n\n对大多数人来说更安全的选择：跳过详情。您的指导仍将针对您的具体指控和所在州。",
      "privilegeAcknowledged": "明白了。请继续——不用着急。",
      "concernsQuestion": "您最担心什么？有什么具体问题吗？\n\n（例如：担心失去工作、负担不起律师费、什么时候必须出庭）",
      "generating": "谢谢。我现在正在分析您的情况并准备个性化指导。这可能需要一些时间……",
      "stillWorking": "仍在准备您的指导……复杂的法律情况需要仔细分析。感谢您的耐心。",
      "guidanceReady": "您的法律指导已准备好！我为您整理了情况摘要、重要截止日期、您的权利和建议的下一步行动。\n\n您可以导出保存以备记录。",
      "error": "抱歉，生成指导时遇到了问题。请重试或在问题持续时联系支持。",
      "captchaRequired": "请先完成下方的验证，然后点击重试。",
      "immigrationSummary": "**移民执法信息**\n\n如果您担心移民执法，以下是法律上重要的内容。\n\n**沉默权：** 该权利适用于有关移民身份的问题。人们没有义务回答关于出生地、入境方式或移民身份的问题。\n\n**律师权：** 该权利在移民程序中存在。在回答问题或签署文件之前咨询律师通常是明智的。\n\n**家庭入境：** 移民官员通常需要法官签署的司法令状才能进入住宅。ICE行政令（I-200表格）不具有相同的权威。\n\n**文件：** 在未经法律审查的情况下签署文件可能放弃权利。处于这种情况的人通常在签署任何文件之前咨询律师会更有益。\n\n如需全面的移民指导，请访问我们的 [移民指导](/immigration-guidance) 页面。\n\n**还有什么我可以帮您的？**",
      "immigrationMenu": "关于移民方面有什么可以帮助您的？",
      "immigrationSituation": "我可以帮助您解答移民相关问题。**哪个最符合您的情况？**",
      "immigrationUrgent": {
        "reminder": "🚨 **即时权利信息：**\n\n• 保持冷静有助于维护安全并为日后法律挑战保留选择。\n• 沉默权适用。有关移民身份的问题不必回答。\n• 询问是否可以自由离开是确定是否被拘留的一种公认方式。\n• 在不理解的情况下签署文件可能放弃权利。\n• 与律师交谈的权利适用。\n\n**这发生在哪里？**",
        "atHome": "🏠 **您在家中的权利：**\n\n• 进入住宅通常需要法官签署的司法令状。ICE行政令（I-200表格）不具有相同的权威。\n• 在门口声明不同意入室是对权利的法律认可主张。\n• 如果官员在没有司法令状的情况下进入，这与任何后续法律挑战相关。\n• 官员姓名和警号等信息通常对审查该事件的律师很有帮助。\n\n📞 **紧急联系方式：**\n• National Immigration Forum: 1-800-954-6287\n• ACLU: 发短信 \"IMMIGRANT\" 到 88823\n\n**立即联系移民律师：**",
        "atWork": "💼 **您在工作场所的权利：**\n\n• 沉默权适用于与移民当局的工作场所接触。\n• 令状应指明地点和其所涵盖人员的姓名。仔细阅读很重要。\n• 接触期间所做的陈述可用于移民程序。\n• 有关移民身份的问题不必回答。\n• 律师可在询问期间在场。\n\n📋 您的雇主不能因为您行使权利而报复您。\n\n**了解更多关于工作场所突袭和雇主责任的信息：**",
        "inPublic": "🚶 **您在公共场所/检查站的权利：**\n\n• 有关移民身份的沉默权适用于公共场所的接触。\n• 在移民检查站，可能会被问到公民身份。沉默权仍然适用。\n• 保持冷静有助于维护安全并为日后法律挑战保留选择。\n• 如果被拘留，与律师交谈的权利适用。\n\n📞 **紧急联系方式：**\n• National Immigration Forum: 1-800-954-6287\n• DOJ Immigration Review: 1-800-898-7180\n\n**联系移民律师：**"
      },
      "immigrationPlanning": {
        "question": "**您在为谁做准备？**\n\n我们有资源帮助您做好准备：",
        "myself": "个人准备方面，请考虑：\n\n• 在任何接触之前**了解您的权利**\n• **准备一张紧急联系卡** 上面有律师信息\n• **将重要文件** 保存在安全且方便取用的地方\n• **制定家庭沟通计划**\n\n如果您有 DACA、TPS 或其他受保护身份，请关注续期和截止日期：",
        "family": "**家庭计划资源：**\n\n为家庭准备应对可能的移民执法：\n\n• 指定一个可信赖的人负责子女照顾决策\n• 准备授权委托书\n• 将重要文件的副本放在方便取用的地方\n• 制定家庭应急计划\n• 了解您孩子在学校的权利\n\n访问我们全面的家庭计划指南：",
        "workplace": "**工作场所准备：**\n\n为工作场所准备应对可能的 ICE 执法：\n\n• 了解司法搜查令和行政令的区别\n• 了解雇主和雇员的权利\n• 制定工作场所应对计划\n• 知道在哪里获得法律帮助\n\n访问我们的工作场所突袭指南："
      },
      "immigrationDetained": {
        "question": "**目前的拘留情况是什么？**",
        "iceDetention": "**如果在 ICE 拘留中：**\n\n📞 **您在拘留中的权利：**\n• 有权给家人和律师打电话\n• 有权联系您的领事馆\n• 有权要求保释听证（在大多数情况下）\n• 有权获得翻译\n\n💰 **保释信息：**\n• 保释金通常在 $1,500 到 $25,000 以上\n• 某些刑事定罪可能使您没有资格获得保释\n• 法官会考虑社区关系、逃跑风险和危险性\n\n**了解保释听证及如何准备：**",
        "countyJail": "**如果因移民拘押在县看守所：**\n\n📋 **这意味着什么：**\n• ICE 已要求看守所在您的刑事案件结束后将您拘留最多48小时\n• 这是一个请求，不是命令（在许多州）\n• 一些看守所拒绝执行这些拘留请求\n\n⚖️ **您的权利：**\n• 您仍然可以在刑事案件中申请保释\n• 询问您的刑事辩护律师关于移民后果\n• 您有权与移民律师交谈\n\n**了解保释听证：",
        "portOfEntry": "**在入境口岸（机场/边境）：**\n\n🛂 **重要信息：**\n• 美国海关和边境保卫局（CBP）在入境口岸拥有比其他环境更广泛的权力。适用的规则与管理内陆执法的规则不同。\n• 与律师交谈的权利仍然适用。\n• 在未完全理解的情况下签署文件可能放弃权利。\n\n📞 **对于美国公民和绿卡持有者：**\n不能拒绝入境，但可能会发生延误和额外询问。\n\n**立即联系移民律师：**",
        "result": "**重要提示：** 移民法非常复杂。一位有经验的移民律师可以对您的案件产生重大影响。\n\n📍 **查找经过验证的移民律师：**"
      },
      "rightsMenu": "您想了解哪个权利话题？",
      "rightsInfo": "**您的主要宪法权利：**\n\n🛡️ **沉默权**（第五修正案）\n您不能被强迫自证其罪。您所说的任何话都可能在法庭上被用作不利于您的证据。\n\n⚖️ **获得律师帮助的权利**（第六修正案）\n您有权获得律师帮助。如果您负担不起，法院将指定一名公设辩护人。\n\n📞 **打电话的权利**\n大多数州允许被登记入监后至少打一个电话联系家人或律师。\n\n📜 **知悉指控的权利**\n您必须被告知被指控的罪名。\n\n---\n如需更详细的信息，请访问我们的 [了解您的权利](/rights-info) 页面。\n\n**您接下来想做什么？**",
      "processInfo": "**刑事司法流程：**\n\n**1. 逮捕和入监**（0-48小时）\n您被拘留、采集指纹和拍照。可能被关押直到提审。\n\n**2. 提审**（逮捕后24-72小时）\n首次出庭，宣读指控，您做出答辩，设定保释金。\n\n**3. 审前阶段**（数周到数月）\n证据开示、认罪协商以及提交各种动议。\n\n**4. 审判**（如果没有认罪协议）\n在法官或陪审团面前出示证据，由他们决定是否有罪。\n\n**5. 量刑**（如果被定罪）\n法官根据量刑指南和案件情况决定处罚。\n\n**6. 上诉**（可选）\n您可以通过上级法院对判决或刑罚提出质疑。\n\n---\n如需完整指南，请访问我们的 [刑事司法流程](/process) 页面。\n\n**您接下来想做什么？**",
      "resourcesCategoryMenu": "您在寻找什么类型的资源？",
      "resourcesMenu": "您在寻找什么类型的资源？",
      "lawsMenu": "您想搜索什么？",
      "enterZipPD": "请输入您的邮政编码以查找附近的公设辩护人办公室：",
      "enterZipLegalAid": "请输入您的邮政编码以查找附近的法律援助组织：",
      "invalidZip": "请输入有效的5位数邮政编码。",
      "noPDFound": "未能在 {{zip}} 附近找到公设辩护人办公室。请尝试其他邮政编码或访问我们的 [资源页面](/diversion-programs) 了解更多选项。\n\n**还有什么我可以帮您的？**",
      "noLegalAidFound": "未能在 {{zip}} 附近找到法律援助组织。请尝试其他邮政编码或访问我们的 [资源页面](/diversion-programs) 了解更多选项。\n\n**还有什么我可以帮您的？**",
      "pdResults": "以下是 {{zip}} 附近的公设辩护人办公室：\n\n{{results}}\n\n**还有什么我可以帮您的？**",
      "legalAidResults": "以下是 {{zip}} 附近的法律援助组织：\n\n{{results}}\n\n**还有什么我可以帮您的？**",
      "searchError": "搜索时遇到了问题。您可以重试或查看其他选项。",
      "whatElse": "还有什么我可以帮您的？",
      "exportedWhatElse": "您的 PDF 已下载。\n\n**还有什么我可以帮您的？**",
      "followUpResponse": "这是个很好的问题。根据您告诉我的情况，以下是我的建议……",
      "whatToDoNow": "**您接下来想做什么？**",
      "verifiedAgainst": "✓ 已根据 {{state}} 刑事法规验证",
      "verifiedGeneric": "✓ 已根据官方刑事法规验证",
      "askFollowUpPrompt": "您现在可以在下方输入任何后续问题。",
      "pathwayMenu": "您想要什么方面的帮助？",
      "lifeFamilyMenu": "法律案件的影响不仅限于法庭。您需要哪方面的帮助？",
      "resourcesDirectoryMenu": "浏览我们的完整资源库。请选择一个类别：",
      "dirGetHelpMenu": "获取帮助。请选择一个工具：",
      "dirKnowRightsMenu": "了解您的权利。请选择一个主题：",
      "dirLegalSupportMenu": "法律支持服务。请选择一个资源：",
      "dirLifeFamilyMenu": "生活与家庭。请选择一个区域：",
      "dirReferenceMenu": "参考资料。请选择一个资源：",
      "dirAttorneyToolsMenu": "律师工具：",
      "concernsQuestionEarly": "在查看指控之前，您现在最担心的是什么？请选择所有适用项，然后继续。",
      "helpingFamilyInfo": "**帮助被捕的人**\n\n以下是未来几小时需要关注的事项。\n\n**找到他们：** 致电县级监狱或使用在线在押人员查询工具。您需要提供他们的完整法定姓名和出生日期。\n\n**法律代理：** 被逮捕县的公设辩护人办公室可以为符合条件的人提供免费代理。在保释听证会前联系很重要。\n\n**保释听证会：** 保释听证会通常在逮捕后24至72小时内举行。此时确定释放条件和保释金额。\n\n**监狱电话：** 监狱的电话被录音，可能被检察官监听。陈述可被传唤作为证据。通话要简短，避免讨论案件。\n\n我们的完整亲友指南涵盖在押人员查询、保释、通讯等更多内容：",
      "first24HoursInfo": "**被捕后的前24小时**\n\n前24小时做出的决定通常会影响整个案件的走向。\n\n**保持沉默权：** 清楚地声明来行使该权利：\"我正在行使我的保持沉默权。我要一名律师。\" 一旦声明，警察必须停止审问。\n\n**在登记入册时：** 标准程序包括拍照、采集指纹和打一个电话。\n\n**获得律师的权利：** 负担不起律师的人有权获得法院指定的律师。\n\n**监狱电话：** 电话被录音，可被传唤并在法庭上使用。\n\n**保释听证会：** 通常在24至72小时内进行。法官确定释放条件。\n\n**提审：** 宣读正式指控并作出认罪答辩。\n\n---\n完整指南涵盖所有7个步骤：逮捕、登记入册、电话、保释、律师、提审和缓刑/假释。"
    },
    "replies": {
      "urgentYes": "是的，我现在需要帮助",
      "urgentNo": "不急，我有时间慢慢说",
      "getHelp": "获取案件帮助",
      "knowRights": "了解我的权利",
      "findResources": "查找资源",
      "legalAidResources": "法律援助资源和支持",
      "lifeSupportResources": "生活支持（工作、财务、心理健康）",
      "personalizedGuidance": "个性化指导",
      "immigrationEnforcement": "移民执法",
      "rightsInfo": "权利信息",
      "resources": "资源",
      "lawsRecords": "法律和文件",
      "attorneyTools": "律师工具",
      "myRights": "我的权利",
      "criminalJusticeProcess": "刑事司法流程",
      "constitutionalRights": "宪法权利",
      "justiceProcess": "司法流程",
      "searchSeizure": "搜查和扣押",
      "helpingFamily": "帮助家人",
      "legalGlossary": "法律词汇表",
      "findPublicDefender": "查找公设辩护人",
      "legalAidOrgs": "法律援助机构",
      "diversionPrograms": "转处计划",
      "recordExpungement": "前科消除",
      "documentSummarizer": "文件摘要工具",
      "courtRecords": "法院记录搜索",
      "statutesSearch": "法规搜索",
      "documentLibrary": "文件库",
      "stageArrest": "刚被逮捕/正在调查中",
      "stageArraignment": "即将提审",
      "stagePretrial": "审前程序",
      "stageTrial": "已安排审判/审判进行中",
      "stageSentencing": "量刑阶段",
      "stageUnsure": "我不确定",
      "inCustody": "是的，在押中",
      "onBail": "已保释",
      "ownRecognizance": "自行释放",
      "notInCustody": "未被拘留",
      "hasAttorney": "是的，我有律师代理",
      "noAttorney": "没有，我需要找一个",
      "privilegeContinue": "我明白了——添加详情",
      "privilegeSkip": "不分享详情，获取指导",
      "viewGuidance": "查看我的指导",
      "exportPdf": "导出为 PDF",
      "saveGuidance": "保存此指导",
      "findPublicDefenderAction": "查找公设辩护人",
      "findLegalAidAction": "查找附近的法律援助",
      "askFollowUp": "提出后续问题",
      "moreOptions": "探索其他话题",
      "retry": "重试",
      "tryAgain": "尝试其他邮政编码",
      "immUrgent": "正在经历执法行动",
      "immPlanning": "计划/准备中",
      "immDetained": "已被拘留/在诉讼中",
      "immGeneralInfo": "只想了解一般信息",
      "immAtHome": "在家中",
      "immAtWork": "在工作中",
      "immInPublic": "在公共场所/检查站",
      "immMyself": "我自己",
      "immFamily": "我的家人",
      "immWorkplace": "我的工作场所",
      "immIceDetention": "在 ICE 拘留中",
      "immCountyJail": "因移民拘押在县看守所",
      "immPortOfEntry": "在入境口岸",
      "immFindAttorney": "查找移民律师",
      "immDacaTps": "DACA/TPS 信息",
      "immFamilyPlanning": "家庭计划指南",
      "immWorkplaceRaids": "工作场所突袭指南",
      "immBondHearings": "保释听证信息",
      "immBackToHub": "返回移民中心",
      "immGeneralHub": "一般信息",
      "immSituationalGuides": "情景指南",
      "immKnowYourRights": "了解您的权利",
      "immFindDetained": "查找被拘留人员",
      "immFindLawyer": "查找律师",
      "first24Hours": "前24小时",
      "caseRoadmap": "案件路线图",
      "lifeFamilyNav": "生活与家庭",
      "resourcesDirectory": "浏览资源",
      "viewFirst24Hours": "查看完整的前24小时指南",
      "dirGetHelp": "获取帮助",
      "dirKnowRights": "了解您的权利",
      "dirLegalSupport": "法律支持服务",
      "dirLifeFamily": "生活与家庭",
      "dirReference": "参考资料",
      "dirAttorneyTools": "律师工具",
      "dirCaseRoadmap": "案件路线图",
      "dirAiChat": "AI聊天",
      "dirDocumentSummarizer": "文件摘要工具",
      "dirLetterGenerator": "信函生成器",
      "dirFirst24HoursGuide": "前24小时指南",
      "dirConstitutionalRights": "宪法权利",
      "dirCaseTimeline": "案件时间线",
      "dirFriendsFamily": "亲友",
      "dirWarrants": "逮捕令",
      "dirRightToCounsel": "获得律师的权利",
      "dirMockQA": "模拟问答练习",
      "dirPublicDefenders": "公设辩护人和法律援助",
      "dirDiversionPrograms": "转处计划",
      "dirRecordExpungement": "前科消除",
      "dirImmigrationHelp": "移民帮助",
      "dirSupportHub": "生活与家庭中心（所有领域）",
      "dirEmployment": "就业权利",
      "dirHousing": "住房",
      "dirFinances": "财务与福利",
      "dirFamilyCare": "家庭照料",
      "dirMentalHealth": "心理健康",
      "dirTransportation": "交通",
      "dirReentry": "重新融入社会",
      "dirLegalGlossary": "法律词汇表",
      "dirCourtLocator": "法院查询",
      "dirStatuteLookup": "法规查询",
      "dirDocumentLibrary": "文件库",
      "dirAttorneyPortal": "律师门户",
      "dirCourtRecords": "法院记录",
      "helpingFamilyMember": "帮助被捕的人",
      "viewFriendsFamily": "查看亲友指南"
    },
    "header": {
      "title": "法律指导对话",
      "subtitle": "私密且安全"
    },
    "input": {
      "placeholder": "提出后续问题……",
      "selectOption": "选择上方的选项以继续",
      "answering": "完成当前步骤以继续",
      "descriptionPlaceholder": "描述发生了什么……",
      "concernsPlaceholder": "您最担心什么？",
      "zipPlaceholder": "输入5位数邮政编码……"
    },
    "voice": {
      "listening": "正在听……",
      "startListening": "开始语音输入",
      "stopListening": "停止语音输入",
      "recordingHint": "请说话……完成后再次点击麦克风。",
      "notSupported": "不支持语音输入",
      "notSupportedDesc": "您的浏览器不支持语音输入。请使用 Chrome、Edge 或 Safari 等现代浏览器。",
      "permissionDenied": "麦克风权限被拒绝",
      "permissionDeniedDesc": "请在浏览器设置中允许麦克风权限以使用语音输入。",
      "networkError": "语音输入不可用",
      "networkErrorDesc": "语音识别需要网络连接。请改为输入文字。",
      "error": "语音输入错误",
      "errorDesc": "语音输入出现错误，请重试。"
    },
    "footer": {
      "privacy": "案件记录暂存在服务器内存中，通常在6小时内过期"
    },
    "exitWarning": {
      "title": "您有尚未导出的指导内容",
      "description": "如果您在未导出的情况下离开，您的指导内容将丢失。"
    },
    "export": {
      "noData": "没有可导出的指导内容",
      "success": "PDF 下载成功",
      "error": "导出 PDF 失败"
    },
    "stateSelector": {
      "placeholder": "搜索您所在的州……",
      "noResults": "未找到相关州"
    },
    "chargeSelector": {
      "title": "选择指控",
      "selected": "已选",
      "available": "可选",
      "ohioCoverageNotice": "俄亥俄州的指控列表仍在补充中。列表中可能缺少许多罪名。如果列表中没有您的指控，请勿选择其他罪名代替。",
      "floridaCoverageNotice": "佛罗里达州的指控列表仍在补充中。列表中可能缺少许多罪名。如果列表中没有您的指控，请勿选择其他罪名代替。",
      "searchPlaceholder": "搜索所有指控……",
      "loading": "正在加载指控……",
      "noResults": "未找到匹配的指控",
      "noCharges": "没有可用的指控",
      "authorityUnavailable": "当前权威来源不可用。在官方来源完成核验前，无法选择指控。",
      "selectAtLeast": "请至少选择一项指控",
      "continue": "继续，已选 {{count}} 项指控",
    "unavailableCharge": "{{name}}不可用",
    "provenance": {
      "show": "查看当前来源详情",
      "hide": "隐藏当前来源详情",
      "loading": "正在加载当前来源详情……",
      "error": "无法加载当前来源详情。请重试。",
      "unavailable": "当前来源不可用。在恢复当前权威来源前，无法选择此项指控。",
      "unavailableShort": "不可用",
      "officialTitle": "官方标题",
      "citation": "官方引文",
      "currentness": "现行性",
      "current": "当前",
      "openSource": "打开官方来源",
      "opensNewTab": "在新标签页打开",
      "retrieved": "获取日期",
      "imported": "清单导入日期",
      "content": "来源内容",
      "contentAvailable": "可用",
      "contentUnavailable": "不可用",
      "hash": "内容哈希",
      "notAvailable": "不可用",
      "unknownDate": "未知",
      "present": "当前"
    },
      "categories": {
        "all": "全部",
        "felony": "重罪",
        "misdemeanor": "轻罪",
        "infraction": "违章"
      },
      "allGroups": "所有犯罪类型",
      "groups": {
        "All Groups": "所有犯罪类型",
        "Violent Crimes": "暴力犯罪",
        "Assault Crimes": "伤害犯罪",
        "Homicide Crimes": "杀人犯罪",
        "Sexual Offenses": "性犯罪",
        "Theft & Property": "盗窃与财产",
        "Burglary Crimes": "入室盗窃",
        "Robbery Crimes": "抢劫犯罪",
        "Drug Offenses": "毒品犯罪",
        "Weapons": "武器犯罪",
        "Fraud": "欺诈",
        "Public Order": "公共秩序",
        "DUI & Traffic": "醉驾与交通",
        "Other": "其他"
      }
    },
    "casePanel": {
      "title": "您的案件信息",
      "state": "州",
      "charges": "指控",
      "stage": "阶段",
      "custody": "拘留状态",
      "attorney": "律师",
      "hasAttorney": "有",
      "noAttorney": "没有",
      "urgentSituation": "紧急情况",
      "stages": {
        "arrest": "调查/逮捕",
        "arraignment": "提审",
        "pretrial": "审前",
        "trial": "审判",
        "sentencing": "量刑",
        "appeal": "上诉",
        "unsure": "未知"
      },
      "custody_status": {
        "yes": "在押中",
        "bail": "已保释",
        "recognizance": "自行释放",
        "no": "未被拘留"
      }
    }
  },
  "exportWarning": {
    "title": "重要提示：导出前请注意",
    "intro": "本文件包含您提供的法律情况详情。请注意以下事项：",
    "notLegalAdvice": "这不是法律建议",
    "notLegalAdviceDesc": "仅为一般性法律信息",
    "notPrivileged": "不受律师-客户保密特权保护",
    "notPrivilegedDesc": "您创建和分享的文件可能会在法律诉讼中被对方要求提供",
    "shareWithAttorney": "仅与您的律师分享",
    "shareWithAttorneyDesc": "如果您有律师，请先与他们分享，然后再给其他人",
    "recommendation": "我们建议在采取任何行动之前，先与持证律师讨论此指导内容。",
    "confirmButton": "我已了解，导出 PDF"
  },
  "attorneyPortal": {
    "hero": {
      "title": "律师工具",
      "subtitle": "为代理刑事和移民案件的持证律师提供的资源和工具。"
    },
    "disclaimer": "这些工具专为持证律师设计。文件生成功能需要确认律师执照资格。",
    "comingSoon": "即将推出",
    "documentGeneration": {
      "title": "文件生成",
      "description": "AI 驱动的常见刑事和移民文书起草工具。生成针对您客户案件量身定制的动议、通知和其他文件。",
      "feature1": "延期动议、证据开示动议、减少保释金动议",
      "feature2": "移民法庭文书（EOIR-28、保释备忘录）",
      "feature3": "特定管辖区格式",
      "getStarted": "开始使用",
      "button": "即将推出"
    },
    "courtRecords": {
      "title": "法院记录查询",
      "description": "通过 PACER 搜索联邦法院记录，并通过 RECAP 免费获取文件。研究案件历史、案卷条目和已提交的文件。",
      "feature1": "联邦法院 PACER 集成",
      "feature2": "通过 RECAP 档案免费访问",
      "feature3": "案卷搜索和文件检索",
      "button": "搜索法院记录"
    },
    "sharedResources": {
      "title": "共享资源",
      "description": "这些资源对所有人开放，可能对您的执业有所帮助。",
      "statutes": "法规查询",
      "statutesDesc": "搜索州和联邦法律",
      "documents": "文件库",
      "documentsDesc": "法律表格和模板",
      "glossary": "法律词汇表",
      "glossaryDesc": "法律术语定义",
      "courts": "法院定位",
      "courtsDesc": "查找法院位置"
    },
    "guidanceNote": {
      "title": "个性化指导",
      "description": "我们的 AI 指导对话也面向律师开放，可以快速了解客户情况或查询权利和程序。",
      "button": "获取指导"
    },
    "verify": {
      "title": "律师身份验证",
      "subtitle": "请验证您的律师执照以使用文件生成工具。",
      "backToPortal": "返回律师门户",
      "formTitle": "律师身份验证",
      "formDescription": "确认所需的认证声明以使用律师文件工具。",
      "attestationsTitle": "所需认证声明",
      "attestation1": "我是一名持有有效执照的律师，目前在州律师协会中信誉良好，我正在代表我的客户使用这些工具。",
      "attestation2": "我正在代表我的客户使用这些工具。",
      "attestation3": "我理解律师-客户保密特权的保护取决于对这些工具的正确使用。",
      "privacyNotice": "律师会话记录保存在服务器内存中，通常在1小时后或服务重启时清除。AI 提供商保留期限详见隐私政策。",
      "verifying": "正在验证……",
      "submit": "验证并继续"
    },
    "session": {
      "expiresIn": "会话到期时间",
      "checking": "正在检查会话……",
      "redirecting": "正在跳转到验证页面……"
    },
    "documents": {
      "title": "文件生成",
      "subtitle": "AI 驱动的刑事和移民案件文书起草工具。",
      "barState": "执照所在州",
      "criminal": "刑事",
      "immigration": "移民",
      "sessionNote": "您的会话将在1小时无活动后自动结束。",
      "endSession": "结束会话",
      "comingSoonTitle": "未找到模板",
      "criminalComingSoon": "没有刑事法律模板匹配当前筛选条件。请尝试选择其他类别或清除搜索内容。",
      "immigrationComingSoon": "没有移民模板匹配当前筛选条件。请尝试选择其他类别或清除搜索内容。"
    },
    "playbooks": {
      "title": "案件操作手册",
      "subtitle": "刑事和移民辩护的分阶段战略路线图。",
      "feature1": "分阶段案件路线图",
      "feature2": "刑事和移民辩护",
      "feature3": "司法管辖区差异说明",
      "button": "浏览操作手册"
    }
  },
  "attorney": {
    "playbooks": {
      "criminal": "刑事",
      "immigration": "移民",
      "back": "返回操作手册",
      "timeline": "典型时间线",
      "difficulty": "难度",
      "keyConsiderations": "关键注意事项",
      "stage": "阶段",
      "actions": "关键行动",
      "templates": "相关模板",
      "clientGuidance": "当事人指导",
      "pitfalls": "常见误区",
      "jurisdictionNotes": "司法管辖区说明",
      "openTemplate": "打开模板"
    }
  },
  "first24Hours": {
    "title": "逮捕后的前24小时",
    "subtitle": "从逮捕到第一次出庭——案件初期做出的决定可能产生深远的后果。",
    "nextStep": "从第一步开始",
    "alert": "以下每个步骤都适用一条规则：除您的律师外，不要与任何人讨论案件事实——不要与警察、家人、狱友交谈，也不要通过监狱电话透露任何信息。",
    "relatedGuides": "相关指南",
    "disclaimer": "本指南仅提供一般性法律信息，不构成法律建议。使用本指南不产生律师-客户关系，本网站的信息不受律师-客户特权保护。法律和程序因州而异。请就您的具体情况咨询持牌律师。",
    "deepDiveTitle": "深入了解",
    "deepDiveSubtitle": "影响您如何度过被捕后24小时的重要议题——点击任意部分展开。",
    "accordion": {
      "counselTitle": "您的律师权利究竟从何时开始？",
      "counselIntro": "律师权利实际上涉及两项独立权利，分别适用于不同修正案，且在不同时机生效。",
      "counselFifthTitle": "第五修正案权利：审讯期间",
      "counselFifthBody": "在羁押讯问中明确要求律师后，讯问必须停止。警方通常不得在律师不在场时重新开始讯问；例外包括当事人主动重新交谈并有效放弃该权利，或羁押中断符合相关法律条件。无力支付律师费的人，在符合条件的刑事案件中可以获得法院指定的律师。资格和指定程序取决于指控和司法管辖区。根据米兰达规则，无力聘请律师且希望有律师协助的人，在羁押讯问前也有获得律师的保障；当局可以选择不进行讯问。",
      "counselSixthTitle": "第六修正案权利：正式程序中",
      "counselSixthBody": "羁押讯问中的米兰达保障包括保持沉默和要求律师的权利；这些保障不以正式提出指控为前提。第六修正案规定的律师权在正式刑事程序开始时生效，而非仅因被捕就生效。这包括首次在司法官员面前出庭、被告知指控且人身自由受到限制的情形，即使尚未有大陪审团起诉或正式提审。",
      "counselGapTitle": "讯问与正式程序",
      "counselGapBody": "米兰达保障涉及羁押讯问。第六修正案权利涉及正式刑事程序，可能在首次司法听证时生效，早于大陪审团起诉或正式提审。仅凭逮捕或登记入监的阶段名称，不能确定哪些保障适用。",
      "counselGapWarning": "权利生效不意味着律师立即在场。指定律师必须及时，以便在关键阶段提供充分的辩护。",
      "probationTitle": "如果您正处于缓刑或假释期间",
      "probationAlert": "如果您正处于缓刑或假释期间，新的逮捕是一种更严重的情况。您不仅面临新的指控，还可能面临针对现有监督的违规程序。两个程序同时进行。",
      "probationImmediateTitle": "立即发生的情况",
      "probationRightsTitle": "仍然适用的权利",
      "probationWhatToDoTitle": "首先应该做什么",
      "firstAppearanceTitle": "第一次出庭：将会发生什么",
      "firstAppearanceIntro": "在正式提审之前，大多数司法管辖区要求在逮捕后24至48小时内，在治安法官或值班法官面前进行简短的首次出庭。",
      "firstAppearanceDecidesTitle": "治安法官决定的内容",
      "firstAppearanceNotTitle": "治安法官不会决定的内容",
      "firstAppearanceNotBody": "有罪或无罪。这不是一次迷你审判。不会要求您解释发生了什么，您也不应主动提供任何信息。",
      "firstAppearanceHowTitle": "首次出庭时应该怎么做",
      "counselVariationsTitle": "各州的差异",
      "counselCtaButton": "完整律师权利指南",
      "probationImmediate1": "您可能面临缓刑或假释保留——这意味着即使您为新指控缴纳了保释金，您也可能因违规被继续羁押。",
      "probationImmediate2": "您的缓刑官或假释官将收到通知——通常在您的逮捕记录进入系统后数小时内。",
      "probationImmediate3": "仅凭逮捕本身即可引发违规程序——即使您最终未被判定新指控成立。违规听证会的证明标准（证据优势）远低于刑事定罪标准。",
      "probationRights1": "您有权就新指控保持沉默。请行使这一权利。",
      "probationRights2": "在正式撤销监督之前，您有权参加撤销听证会。这必须包括：关于违规指控的书面通知、对您所掌握证据的披露、被倾听的机会，以及中立的听证官。",
      "probationRights3": "如果撤销可能导致监禁——通常如此——您有权在撤销听证会上获得法律顾问的帮助。",
      "probationStep1": "立即告知您的律师您的监督状况——这会影响新案件和违规程序两方面的策略。",
      "probationStep2": "未经律师指导，不要试图直接联系您的缓刑官。您对缓刑官的陈述可能不受保护。",
      "probationStep3": "具体询问您的律师：新案件的保释金能让我获释吗？还是存在单独的监督保留？这是同一位律师还是我需要两位？",
      "probationStep4": "检查您的缓刑条款是否要求自我报告。您的律师可以帮助您决定是否以及如何应对。",
      "probationDisclaimer": "违规结果因司法管辖区、新罪行的性质、您的监督历史以及您的缓刑官的自由裁量权而差异显著。了解两个程序的律师至关重要。",
      "firstAppearanceDecides1": "身份核实：确认您就是逮捕报告中所列的人",
      "firstAppearanceDecides2": "合理依据：在某些司法管辖区，裁定是否有合法的逮捕依据",
      "firstAppearanceDecides3": "保释/释放条件：设定或拒绝保释，通常不进行完整听证（这将在后续进行）",
      "firstAppearanceDecides4": "律师权利：告知您有权聘请律师，并在您符合条件时指派律师",
      "firstAppearanceVariationsTitle": "各司法管辖区的程序差异",
      "firstAppearanceHow1": "陈述您的姓名，确认您的身份。除非律师另有指示，不要说其他任何话。",
      "firstAppearanceHow2": "如果您没有律师，请立即申请公设辩护人。治安法官有义务告知您这一权利并协助指派。",
      "firstAppearanceHow3": "如果被问及保释，简要提及您与社区的联系（家庭、工作、居住地）。不要讨论指控内容。",
      "firstAppearanceHow4": "如果您正处于缓刑或假释期间，您的律师在此次听证前需要知晓这一情况。这将影响保释评估。",
      "counselStateCA": "警方必须在任何声明后立即停止讯问。加州还要求在逮捕后48小时内（不含周末/节假日）进行起诉。Humphrey案（2021年）后：法院在确定保释金额前必须考虑被告的支付能力。",
      "counselStateNY": "纽约州法院对律师权利的解释较为宽泛。一旦您聘请或要求律师，警方在讯问前必须联系该律师——比联邦法律提供更强的保护。",
      "counselStateTX": "在德克萨斯州，如果第六修正案权利尚未生效，在第15.17条规定的首次治安法官听证中，向当事人说明指控并限制其人身自由时，该权利即生效，无需等待之后的正式提审。权利生效和指定律师的时间是两个不同的问题。",
      "counselStateFL": "在24小时内于治安法官面前进行首次出庭听证。起诉通常在提交后21至33天进行。",
      "counselStateFed": "必须在'无不必要延迟'的情况下出现在治安法官面前——法院将其解释为48小时内。联邦规定执行严格。",
      "firstAppearanceStateCA": "首次出庭通常在48小时内（不含周末/节假日）。Humphrey案（2021年）后：法院在设定保释金前必须考虑支付能力。",
      "firstAppearanceStateNY": "在纽约州，起诉即为首次出庭——纽约市通常在24小时内，上州在24至48小时内。保释改革（2020年）：大多数轻罪和许多非暴力重罪无需保释。",
      "firstAppearanceStateTX": "裁定必须在48小时内进行。治安法官根据法定因素（德克萨斯刑事诉讼法典第17.15条）确定初始保释金。",
      "firstAppearanceStateFL": "在24小时内于县法官面前首次出庭。法官须告知指控、确定保释金并指定律师。",
      "firstAppearanceStateFed": "在联邦治安法官面前的初次出庭须'无不必要延迟'——法院将其解释为48小时内。"
    },
    "phoneCall": {
      "warningTitle": "普通监所电话可能被录音。",
      "warningBody": reviewedRightsCopy.callsDetail,
      "scriptTitle": "第一次通话的参考脚本：",
      "neverSayTitle": "任何监狱电话中都不要说的话",
      "neverSay": {
        "factsTitle": "关于事件的事实",
        "factsDetail": "「我没有做」「我不在场」「那是自卫」——这些都会为交叉审问打开大门，且可能被断章取义。",
        "alibiTitle": "不在场证明信息",
        "alibiDetail": "不要说您在哪里或与谁在一起。只与您的律师分享这些信息。",
        "codefTitle": "其他涉案人员",
        "codefDetail": "不要提及共同被告、证人或任何可能在场的人。",
        "evidenceTitle": "证据",
        "evidenceDetail": "不要要求任何人寻找、移动或保管与事件相关的任何物品。",
        "victimTitle": "与所谓受害者的联系",
        "victimDetail": "永远不要让任何人向所谓受害者或其家人转达信息、道歉或解释。",
        "frustrationTitle": "对案件的不满",
        "frustrationDetail": "「警察撒谎了」「他们没有真实证据」——检察官可以用这些来证明您有罪意识。"
      }
    },
    "facilityLookup": {
      "title": "查找联系方式：定位被拘留者",
      "subtitle": "输入邮政编码查找您所在县的官方被拘留者查询系统，或选择所在州。",
      "zipPlaceholder": "输入邮政编码（例如 90001）",
      "zipLabel": "邮政编码",
      "countyFound": "找到所在县：",
      "goToLocator": "前往被拘留者查询系统",
      "stateSelect": "或选择州",
      "stateGoButton": "前往州级查询系统",
      "fallbackNote": "找不到？请直接拨打县治安官办公室电话，或搜索「[县名] 治安官在押人员查询」。",
      "zipNotFound": "该邮政编码不在我们的数据库中。请在下方选择一个州进行州级搜索，或直接联系县治安官办公室。",
      "urlNote": "注意",
      "statewideLocatorSuffix": "州级在押人员查询系统（VINELink）",
      "countyLocatorSuffix": "在押人员查询系统"
    },
    "juvenile": {
      "title": "如果被捕者未满18岁",
      "intro": "少年司法系统在一些重要方面运作方式不同：",
      "bullet1": "一些州要求警方在拘留未成年人时通知父母或监护人，但并非各地都有此规定。如果您未成年，可以立即请求联系父母。他们在场可能有帮助，但警方是否必须等待取决于法律和具体情况。要求父母到场不等于要求律师。",
      "bullet2": "根据指控内容和您的年龄，您可能被关押在少年拘留设施而非成人监狱。",
      "bullet3": "少年法庭与成人刑事法庭相互独立，程序、权利和结果有很大不同。",
      "bullet4": "不要放弃您的权利。未成年人在审讯过程中尤其容易受到伤害。在回答任何问题之前，请援引您保持沉默的权利，并要求见父母和律师。",
      "bullet5": "如果指控严重，检察官可能寻求以成人身份对您提起诉讼。您的律师必须对此提出异议。"
    },
    "links": {
      "rightToCounsel": "获得律师的权利",
      "warrants": "了解逮捕令",
      "howBailWorks": "保释金如何运作",
      "fullCounselGuide": "完整律师权利指南",
      "caseTimeline": "完整案件时间线",
      "getGuidance": "获取个性化指导",
      "findDefender": "查找公设辩护人",
      "courtLogistics": "法庭事务与法律支持",
      "lifeSupport": "生活支持"
    },
    "script": {
      "line1": "「是我。我还好，但我被逮捕了。」",
      "line2": "「我在[设施名称]。我的登记号码是[号码]。」",
      "line3": "「我被指控[指控内容，如已知]。」",
      "line4": "「我需要你帮我找律师。如果费用是问题，请联系[县]的公设辩护人办公室，询问法院指派程序——律师是由法官在第一次出庭时指派的，而不是通过办公室直接安排的。」",
      "line5": "「在律师介入之前不要和警察或侦探说话。我现在不能说更多了。」",
      "line6": "「我爱你。我会没事的。去打那些电话吧。」"
    },
    "tagline": "从这里开始您的辩护",
    "calmIntro": "您找对地方了。现在最重要的一件事：不要对警察说任何话，并打一个电话给家人或律师。本页其余内容将解释接下来该怎么做。",
    "stageSelector": {
      "prompt": "您现在处于哪个阶段？",
      "detail": "选择您的情况，我们将突出显示对您最重要的步骤。您仍然可以阅读所有内容。",
      "custody": "仍处于羁押中",
      "custodyDesc": "刚被捕，尚未获释",
      "released": "已获保释或无条件释放",
      "releasedDesc": "已出去，等待开庭日期",
      "arraignment": "即将出庭",
      "arraignmentDesc": "起诉聆讯在未来几天内",
      "priorityLabel": "您情况的优先事项",
      "clear": "同等显示所有步骤",
      "preArrestNote": "尚未被捕？请参阅下方，了解如果警察想与您交谈时该怎么做。"
    },
    "guidanceCta": {
      "title": "想了解您具体情况的指导？",
      "body": "了解整个流程后，您可以根据您的指控和所在州，进一步了解可以预期什么。",
      "button": "获取针对您案件的指导"
    },
    "familyCallout": {
      "title": "您是来帮助家人的吗？",
      "task1": "查明他们被关押在哪里",
      "task2": "协助获得法律代理——私人律师，或在第一次出庭时申请法院指派律师",
      "task3": "了解在监狱电话中该说什么——以及不该说什么",
      "fullGuide": "家属完整指南",
      "jailCallGuide": "监狱电话指南",
      "findDefender": "查找公设辩护人办公室"
    },
    "beforeArrest": {
      "heading": "被捕之前",
      "subheading": "如果警察想与您交谈、您正处于调查之中，或您知道已有逮捕令——请先阅读这部分。",
      "policeWantToTalkTitle": "警察想向您问话",
      "policeWantToTalkC1Title": "自愿问询",
      "policeWantToTalkC1": "在大多数州，您通常无需回答超出身份证明之外的警方问题。同意接受自愿问询——即使被描述为例行程序——会产生可用于未来程序的记录。",
      "policeWantToTalkC2Title": "援引权利",
      "policeWantToTalkC2": "您可以通过声明以下内容来援引沉默权：「在与您交谈之前，我希望有一名律师在场。」一旦您明确表明这一点，警察必须停止审问。",
      "policeWantToTalkC3Title": "如果您决定交谈",
      "policeWantToTalkC3": "如果您决定与调查人员交谈，事先咨询了解您情况的律师通常会带来更好的结果。",
      "policeWantToTalkContext": "在大多数州，您没有义务回答超出表明身份之外的问题。许多人与警察交谈以为能「说清楚」，却在无意中提供了调查人员所需的证据。",
      "policeWantToTalkDo1": "说：「我希望在接受问询之前先与律师交谈。」然后停止说话。",
      "policeWantToTalkDo2": "在任何自愿接受的问询之前——即使被描述为例行程序——也要先致电刑事辩护律师。",
      "policeWantToTalkDo3": "在行使权利的同时保持冷静和礼貌。",
      "policeWantToTalkDont1": "不要解释、提供背景或试图「配合」调查人员。所有内容都在被记录。",
      "policeWantToTalkDont2": "不要同意去警察局接受自愿问询，即使对方告诉您不是嫌疑人。",
      "policeWantToTalkDont3": "不要认为保持沉默会让您显得有罪。事实并非如此——而且这是您的权利。",
      "targetLetterTitle": "您收到了目标信或认为您正在接受调查",
      "targetLetterC1Title": "意味着什么",
      "targetLetterC1": "目标信意味着大陪审团正将您作为可能的被告展开调查。此阶段存在法律选择，这些选择在正式起诉后可能不再可用——时机至关重要。",
      "targetLetterC2Title": "陈述",
      "targetLetterC2": "向检察官或调查人员所作的陈述将成为官方记录的一部分，可用于任何未来的起诉。",
      "targetLetterC3Title": "销毁文件",
      "targetLetterC3": "删除或销毁与调查相关的材料——即使是非正式地——本身可被单独以妨碍司法起诉，与基础案件无关。",
      "targetLetterContext": "目标信意味着大陪审团正将您作为可能的被告展开调查。您现在拥有的选择比正式起诉后要多——但时间窗口正在缩小。",
      "targetLetterDo1": "立即联系刑事辩护律师。不要等待。",
      "targetLetterDo2": "停止与任何人——包括朋友、家人或同事——讨论相关事项。",
      "targetLetterDont1": "不要直接联系检察官或调查人员。",
      "targetLetterDont2": "不要销毁或删除任何与调查相关的内容——这可能被单独指控为妨碍司法。",
      "targetLetterDont3": "不要认为聘请律师会让您显得有罪。这是您的权利，也是最好的保护。",
      "warrantTitle": "有针对您的逮捕令",
      "warrantC1Title": "仍有选择",
      "warrantC1": "如果您知道存在逮捕令，仍有法律选择。律师有时可以安排协调投案，使保释听证当天就能进行——这通常比意外被捕的结果要好。",
      "warrantC2Title": "逃避",
      "warrantC2": "继续逃避有效逮捕令通常会导致额外指控，并使最终被捕时获得保释变得更加困难。",
      "warrantC3Title": "先行调查",
      "warrantC3": "指控的性质、签发令状的法院以及可能的保释金额，都可以由律师在投案前进行调查——这可以显著影响程序的走向。",
      "warrantContext": "如果您知道存在逮捕令，您仍然有选择。在自己的条件下——由律师陪同——主动投案，通常比意外被捕产生更好的结果。",
      "warrantDo1": "在采取任何行动之前，先联系刑事辩护律师。",
      "warrantDo2": "请律师安排协调投案。这通常可以在当天进行保释申辩。",
      "warrantDo3": "收集信息：指控内容是什么、哪个法院签发了逮捕令、可能的保释条件是什么。",
      "warrantDont1": "不要逃跑或回避逮捕令。这会使指控更加复杂，保释也会更加困难。",
      "warrantDont2": "不要独自前往警察局，没有律师陪同。",
      "warrantDont3": "在获得法律顾问之前，不要与任何人讨论与案件相关的内容。",
      "detainedTitle": "您被拦截或羁押，但尚未被逮捕",
      "detainedC1Title": "羁押与逮捕",
      "detainedC1": "羁押与逮捕不同。询问「我可以离开吗？」可以确定是哪种情况。如果是，您可以平静地离开。如果不是，您正在被羁押，可以援引沉默权。",
      "detainedC2Title": "沉默权",
      "detainedC2": "您无需回答有关行踪、同行者或所做之事的问题。这适用于羁押期间以及逮捕时。",
      "detainedC3Title": "身体抵抗",
      "detainedC3": "抵制拦截或羁押——即使您认为其不合法——会带来相应的法律后果。适当的应对方式是通过法律途径提出质疑。",
      "detainedContext": "羁押与逮捕不同。两种情况下您都有权利——但运作方式不同。",
      "detainedDo1": "清楚询问：「我可以离开吗？」如果可以，请冷静离开。",
      "detainedDo2": "如果不能离开：「我援引保持沉默的权利」和「我要一名律师」。",
      "detainedDo3": "在身体上配合合法命令。不要抵抗——事后在法庭上对拦截提出质疑。",
      "detainedDont1": "不要回答关于您的行踪、您与谁在一起或您在做什么的问题。",
      "detainedDont2": "不要同意对您的人身、车辆或随身物品进行搜查。",
      "detainedDont3": "即使您认为拦截是非法的，也不要进行身体抵抗。",
      "probationParoleTitle": "您已处于缓刑或假释期间",
      "probationParoleC1Title": "两个并行程序",
      "probationParoleC1": "在缓刑或假释期间被捕通常会触发两个并行程序：新指控和单独的违规程序。这两个程序同时进行，可能在不同法院处理。",
      "probationParoleC2Title": "监督令",
      "probationParoleC2": "即使新指控设定了保释金，监督令也可能使您继续被羁押——这是两个需要分别解决的独立羁押令。",
      "probationParoleC3Title": "违规标准",
      "probationParoleC3": "仅凭逮捕就可以触发违规听证——不需要在新指控上定罪。违规听证的证明标准低于刑事审判。",
      "probationParoleC4Title": "向监督官的陈述",
      "probationParoleC4": "向缓刑或假释官员所作的陈述可能不具有与向警察陈述相同的法律保护。在与您的监督官有任何沟通之前，应寻求律师指导。",
      "probationParoleDo1": "立即告诉您的律师您处于缓刑或假释状态。这会影响新指控和违规程序的策略。",
      "probationParoleDo2": "询问律师是否会有监督令阻止您获释，即使新指控已设定保释金。这是两种不同的羁押令，必须分别处理。",
      "probationParoleDo3": "确认您的监督条件是否要求自行报告新的逮捕。律师可帮您决定是否以及如何回应。",
      "probationParoleDont1": "在没有律师陪同的情况下，不要与您的缓刑或假释官员交谈。向官员的陈述可能不具有与向警察陈述相同的法律保护。",
      "probationParoleDont2": "不要假设必须经过定罪才能触发违规程序。仅凭逮捕就可能启动撤销程序，且证明标准远低于刑事审判。",
      "probationParoleDont3": "不要直接联系您的官员或案例管理员。所有沟通都应通过律师进行。"
    },
    "steps": {
      "step1": {
        "title": "被捕时",
        "timeframe": "立即",
        "context": "警察正在拘留您。您的权利此刻即存在，但只有当您行使时，它们才能保护您。",
        "c1Title": "援引权利",
        "c1": "要援引沉默权，请清楚说出：「我援引保持沉默的权利。」要要求律师，请说：「我要一名律师。」一旦您清楚表明这一点，警察必须停止审问。",
        "c2Title": "配合",
        "c2": "抵抗逮捕——即使您认为逮捕是非法的——在大多数州会带来单独的刑事指控。挑战非法逮捕的方式是事后通过法律途径，而非在现场抵抗。",
        "c3Title": "搜查同意",
        "c3": "在大多数情况下，同意对您的人身、车辆或住所进行搜查并非强制要求。您可以声明：「我不同意进行此次搜查。」",
        "c4Title": "向警察的陈述",
        "c4": "从被捕那一刻起对警察所说的任何话都可以作为证据使用。旨在解释或澄清事情的陈述往往会造成问题而非解决问题。保持沉默不是认罪。",
        "c5Title": "记录细节",
        "c5": "尽量记录您能记录的内容——警徽号码、警官姓名、在场证人以及地点。这些信息可能对您的律师有用。",
        "c6Title": "逮捕与登记入册之间",
        "c6": "登记入监前，当事人可能被留在警车、拘留区或讯问室。羁押讯问前通常必须告知米兰达权利，包括登记入监之前。如果警方应当知道非正式谈话很可能引出自证其罪的回答，这种谈话也可能构成讯问。即使没有告知权利，主动说出的陈述仍可能被用作证据。",
        "do1": "要援引保持沉默的权利，请清楚说出：「我援引保持沉默的权利。」要要求律师，请说：「我要一名律师。」一旦您清楚表明这一点，警察必须停止审问。",
        "do2": "在行动上配合。即使您认为逮捕是非法的，也不要抗拒。",
        "do3": "尽量记住警官编号、姓名以及所发生的一切。",
        "dont1": "不要试图解释、辩解或「澄清事情」。您说的任何话都可能被用来对付您。",
        "dont2": "不要同意对您的人身、车辆或住所进行搜查。",
        "dont3": "不要争论逮捕是否合法。那是您律师的工作。",
        "note": "第五修正案保护您免于被迫自证其罪。您无需等待米兰达警告就可以要求律师。第六修正案规定的律师权在正式刑事程序开始时生效，而非仅因被捕就生效。这包括首次在司法官员面前出庭、被告知指控且人身自由受到限制的情形，即使尚未有大陪审团起诉或正式提审。请注意，逮捕令不赋予警察搜查您住所的权利。"
      },
      "step2": {
        "title": "登记入案",
        "timeframe": "逮捕后数小时内",
        "context": "您将被带到警察局或看守所进行处理：采集指纹、拍照、盘点个人财物，以及将指控录入系统。",
        "do1": "配合登记入案的程序（指纹、照片、财物）。",
        "do2": "记下设施名称、您的案件编号和指控内容。您将需要这些信息。",
        "do3": "询问家人如何得知您被关押的地点以及如何联系您。",
        "do4": "如果您正在服药或有医疗状况，请立即以书面形式告知登记人员，并要求与医疗人员交谈。羁押设施依法必须提供必要的药物。记录每一个请求。",
        "do5": reviewedRightsCopy.phoneShort,
        "do6": "如果您不能流利地说英语，请清楚地说「我需要一名翻译」。您有权免费获得翻译服务。",
        "do7": "对于超出您姓名和出生日期的任何问题，援引保持沉默的权利。登记入案的询问（「您昨晚在哪里？」）属于审讯。",
        "dont1": "不要与任何人讨论您的案件：其他被拘留者、接待官员或看守所工作人员。",
        "dont2": "不要签署任何您不理解的文件。您可以询问表格的用途。",
        "dont3": "不要认为登记人员是中立的。一切都会被记录在案。",
        "dont4": "不要回答有关事件、您的下落或任何其他相关人员的问题，即使这些问题看起来很常规或与犯罪无关。",
        "dont5": "在要求与您的律师交谈之前，不要同意采集DNA样本、额外搜查或超出登记程序的审讯。",
        "c1Title": "登记程序",
        "c1": "登记手续包括指纹采集、拍照、财物清点以及正式记录指控。配合登记程序是法律要求。",
        "c2Title": "电话",
        "c2": reviewedRightsCopy.californiaDetail,
        "c3Title": "医疗需求",
        "c3": "如果您需要服药或有健康状况，请立即以书面形式告知登记人员。看守所在法律上有义务提供必要药物——记录您的每一次申请。",
        "c4Title": "起诉文件",
        "c4": "登记文件标明了提起指控的办公室——查看文件抬头。记录检察机构的名称和书面记载的确切指控。这与警察部门不同。",
        "c5Title": "登记时的问题",
        "c5": "登记期间询问的有关案件或您行踪的问题与案件相关。此阶段任何关于案件的陈述均可作为证据使用。",
        "propertyNote": "在登记手续前后，尽量记下所有被没收的物品：手机、钱包、身份证、钥匙和现金。您的财物保存在逮捕您的分局的证据室，而非羁押机构。本网站生活支持指南中的<1>【法庭与法律】</1>部分详细说明了如何取回这些财物。",
        "prosecutorNote": "您在登记时收到的每份文件都会标明提起指控的办公室名称，请查看文件抬头。这不是警察部门，可能显示地区检察官办公室、市检察官或联邦检察官等名称。请记下该名称并立即告诉您的律师，这是律师最先需要了解的信息之一。"
      },
      "step3": {
        "title": "您的第一个电话",
        "timeframe": "登记期间或之后不久",
        "context": reviewedRightsCopy.phoneDetail,
        "do1": "可询问如何联系律师。如果无法直接联系，可信赖的亲友也可以帮助寻找律师。",
        "do2": "告诉他们：(1) 设施名称，(2) 您的案件编号，(3) 如果知道的话告知指控内容，(4) 请他们找私人律师，或如有费用顾虑，联系您被捕所在县的公设辩护人办公室了解法院指派程序。",
        "do3": "保持通话简短实用。通话时间越长，录音材料越多。",
        "do4": "请家人记下一切内容，并立即开始寻找法律援助。",
        "do5": "对于后续通话：只讨论实际事务——法庭日期、监狱用品、法律代理进展、家人健康状况。",
        "do6": "在讨论案件细节之前，请向您的律师确认其电话线路已登记为律师-委托人通话。",
        "dont1": "不要说任何关于所发生的事情。即使是「我没有做」也可能被用来对付您。",
        "dont2": "不要提及不在场证明信息、共同被告或其他任何相关人员。这些只能与您的律师分享。",
        "dont3": "不要要求任何人销毁、转移或保管任何与事件相关的物品。",
        "dont4": "不要联系受害者，即使是为了道歉或解释。",
        "dont5": "不要使用暗语。执法人员受过解读暗语的训练，陪审团可能从回避性言辞中得出不利推断。",
        "c1Title": "电话被录音",
        "c1": reviewedRightsCopy.callsDetail,
        "c2Title": "分享什么",
        "c2": "最重要的分享内容：设施名称、案件编号、书面记载的指控以及所给定的任何开庭日期。您联系的人需要这些信息才能找到律师并跟踪您的案件。",
        "c3Title": "法律代理",
        "c3": "如果您负担不起律师，法院将在您首次出庭时指派一位——届时您告诉法官需要法院指派的律师。家属可联系您被捕所在县的公设辩护人办公室了解指派程序。",
        "c4Title": "不要讨论的内容",
        "c4": "这通电话不是描述案件经过、讨论证据或与案件相关人员协调的场合。此类对话不受保护，并将成为记录的一部分。",
        "dont6": "不要以为从看守所发出的信件、短信或电子邮件比电话更私密。它们同样不私密。"
      },
      "step4": {
        "title": "保释听证",
        "timeframe": "通常在24至48小时内",
        "context": "法官将确定您的释放条件或拒绝保释。这通常是最重要的早期听证之一，因为它决定了您是回家还是在案件进行期间继续被羁押。",
        "do1": "如果您有律师，请让律师争取以您自己的担保（OR）释放或降低保释金。",
        "do2": "保持冷静、态度恭敬、仪表得体。第一印象很重要。",
        "do3": "如果发言，请提及您与社区的联系：家庭、工作、在该地区居住的时间。",
        "dont1": "不要在保释听证上说任何关于案件基本事实的话。",
        "dont2": "不要放弃您的保释听证权利。",
        "dont3": "不要假设保释金是负担不起的。如果您无法支付，有多种选择。",
        "bailHeader": "如果您负担不起保释金，以下是您的选择：",
        "bail1": "申请以担保方式释放（OR）：请您的律师论证您不存在潜逃风险。不需要任何金钱。法官会考虑您与社区的联系、就业状况和家庭情况。",
        "bail2": "申请降低保释金：您的律师可以论证保释金相对于您的收入而言过高。法院有义务考虑您的支付能力。",
        "bail3": "保释基金：为无力支付保释金的人支付保释金的非营利组织。搜索「[您的城市] 保释基金」或咨询您的律师。案件结束后，资金通常会被循环利用。",
        "bail4": "保释保证公司：保证人以不可退还的费用（通常为10-15%）支付您的全部保释金。警告：如果您错过庭审，保证人可以追查您并没收您提供的任何抵押品。",
        "bail5": "房产担保：以房屋净值作为抵押替代现金。风险：如果您错过听证，法院可能对该房产设置留置权。",
        "c1Title": "如何设定保释金",
        "c1": "是否设定保释金以及金额多少，取决于指控内容、犯罪记录、与社区的联系以及潜逃风险。这些因素在保释听证会上向法院呈报。",
        "c2Title": "保释条件",
        "c2": "如果以保释金获释，每项保释条件都是法律要求。任何违反——包括意外违反——通常会导致立即重新被捕并没收已缴纳的款项。",
        "c3Title": "保释类型",
        "c3": "保释选项包括：全额现金缴纳、保释担保（担保人通常收取10-15%的不可退还费用）、财产担保，或者在法院批准的情况下以自身信用担保获释。",
        "c4Title": "如果继续被羁押",
        "c4": "如果您继续被羁押，律师可以申请降低保释金的听证。这是一个重要的早期步骤，应在律师被联系后尽快提出。",
        "bail6": "暂时继续被羁押。有时，到起诉的时间足够短，争取释放的重要性相对较低。请与您的律师讨论。"
      },
      "step5": {
        "title": "获得法律代理",
        "timeframe": "在起诉之前",
        "context": "您有权在案件的每个关键阶段获得律师帮助。如果您负担不起，法院将在第一次出庭时为您指派公设辩护人——告诉法官即可。在没有律师的情况下，请勿讨论您的案件。",
        "do1": "如果您负担不起律师，请在首次出庭时正式申请公设辩护人。",
        "do2": "如果您能负担得起律师，请让家人立即开始联系私人刑事辩护律师。许多人提供紧急咨询。",
        "do3": "当您与律师交谈时，如实告知一切。这些对话受律师-委托人特权保护。",
        "dont1": "不要放弃您获得律师帮助的权利。在刑事案件中代表自己几乎从来都不是个好主意。",
        "dont2": "不要拖延。律师介入越早，能做的事情越多。",
        "dont3": "没有律师在场，不要与检察官达成任何协议或作出任何陈述。",
        "c1Title": "律师权利",
        "c1": "律师权利适用于您案件的每个关键阶段。如果您负担不起律师，法院将在您首次出庭时指派公设辩护人——您告诉法官需要法院指派的律师即可。",
        "c2Title": "早期介入",
        "c2": "律师介入越早，可用的选择就越多。某些步骤——例如为监控录像或随身摄像机录像发送证据保全函——有在逮捕后数小时或数日内关闭的时间窗口。",
        "c3Title": "律师-客户特权",
        "c3": "您告诉律师的一切都受律师-客户特权保护。您告诉其他任何人的内容——包括家人、朋友或看守所工作人员——均不受保护，可作为证据使用。",
        "c4Title": "向检察官的陈述",
        "c4": "在没有律师在场的情况下与检察官达成的协议或作出的陈述可能产生严重后果。律师-客户特权仅在律师-客户关系建立后才开始。",
        "attorneyUrgencyTitle": "为什么是今天——而不是下周——很重要",
        "attorneyUrgencyBody": "在警察局阶段、正式提出指控之前介入的律师，有时可以与调查人员沟通，从而影响所提指控的内容——乃至是否提出指控。在起诉时才参与的律师已不再拥有这一选项。证据被删除，起诉决定已定，早期干预的窗口关闭。律师越早参与，可能的结果范围就越广。",
        "c5Title": "公设辩护人实际上是如何被指派的",
        "c5": "公设辩护人由法官在您首次出庭时指派。您无法事先获得指派，致电公设辩护人办公室也不会改变这一点。家属致电办公室能获得的信息：关于哪个法庭可能审理案件以及大致预期的一般性说明。他们无法获得的信息：指派给您案件的律师。在律师到场之前，您最有效的保护是清晰、一致的声明：「我要律师。我不回答任何问题。」"
      },
      "step6": {
        "title": "起诉：您的首次法庭出庭",
        "timeframe": "通常为24至72小时；具体取决于州和羁押状态",
        "context": "在起诉时，正式宣读指控并要求您作出答辩。这是一个关键决定，您的律师必须给予指导。法官在此次听证中也会处理保释问题。",
        "do1": reviewedRightsCopy.pleaShort,
        "do2": "如果您尚未聘请律师，请告知法官。您可以要求更多时间聘请律师，或者如果您负担不起，可以申请法院指派律师。",
        "do3": "如果已获保释释放，请穿着整洁得体的衣服出庭。",
        "dont1": "在未先与律师交谈的情况下作出任何答辩，意味着在不了解所有选项的情况下作出具有永久法律效力的决定。",
        "dont2": "不要向法官谈论案件的事实。",
        "dont3": "如果您缺席必须参加的庭审，法院通常会签发逮捕令，也可能产生其他后果。如果无法出席或已经错过日期，请尽快联系律师或法院。",
        "c1Title": "作出答辩",
        "c1": reviewedRightsCopy.pleaDetail,
        "c2Title": "无代理出庭",
        "c2": "如果没有律师陪同出庭，请告知法官。您可以要求更多时间，或在此次听证会上申请法院指派律师。",
        "c3Title": "起诉是什么",
        "c3": "起诉是程序性步骤——不是决定案件的环节。试图在起诉时解释情况或讨论案件实质内容通常无济于事，还可能造成问题。",
        "c4Title": "起诉时的保释",
        "c4": "保释问题可能在起诉时处理。如果被羁押，可以在此提出保释论据。如果已获释，保释条件可能被调整。",
        "whoCharges": {
          "heading": "究竟是谁在起诉您？",
          "intro": "警察负责逮捕，但由一个单独的办公室决定提出什么指控并在法庭上追诉案件。这个办公室称为检察官。它不是警察部门，而知道是哪个办公室从第一天起就影响您的辩护策略。",
          "howToFindHeading": "如何查明是哪个办公室起诉了您",
          "howToFind": "每份起诉文件的抬头都会注明起诉办公室的名称，通常在左上角。常见名称包括：地区检察官办公室、市检察官或联邦检察官。联邦案件编号有其特有格式（例如2:24-CR-00123）。您的律师会立即识别。",
          "layersHeading": "起诉办公室取决于犯罪类型及发生地点",
          "layerFederal": "联邦犯罪：由联邦检察官办公室在联邦法院起诉。如果联邦探员（FBI、DEA、ATF或ICE刑事案件）逮捕了您，您的案件很可能是联邦案件。联邦规则、时间表和量刑与州法院有很大不同。",
          "layerCounty": "重罪（州级）：由犯罪发生地所在县的地区检察官起诉。在某些州称为州检察官或县检察官。",
          "layerCity": "轻罪：通常由市检察官起诉，而非县地区检察官。在大都市地区，每个建制城市可能都有自己独立运作的市检察官。例如在洛杉矶县，有数十个独立检察机构。案发城市决定了哪个办公室受理此案。",
          "layerContracted": "一些较小的城市将某些案件的起诉工作外包给私人律师事务所。您的律师可以通过案件编号和庭审文件迅速确认这一点。",
          "whyMatters": "每个办公室有不同的辩诉交易政策、不同的分流项目和不同的工作人员。您的律师需要知道是哪个办公室受理您的案件，才能评估您的选项。",
          "action": "将文件上检察机构的确切名称告诉您的律师。如果您还没有文件，一旦有了案件编号，律师可以帮您查询。"
        }
      },
      "step7": {
        "title": "从现在到下次法庭日期",
        "timeframe": "持续进行",
        "context": "起诉后，您的案件进入审前阶段。您在此期间的所作所为都很重要。",
        "do1": "毫无例外地出席每次法庭日期。缺席听证将导致逮捕令和没收任何保释金。",
        "do2": "严格遵守保释或释放的每一项条件。违反条件将导致立即重新逮捕。",
        "do3": "趁记忆犹新，尽快写下您对事件的所有记忆。",
        "do4": "及时、诚实地与您的律师沟通。",
        "dont1": "在活跃案件中与指控受害者或证人联系，可能引发严重的法律问题，包括妨碍司法。您的律师应在您联系任何与案件相关的人之前给予建议。",
        "dont2": "您在社交媒体上发布的关于案件的内容可以被检察官获取并在法庭上使用。许多律师建议不要公开讨论案件，原因就在于此。",
        "dont3": "案件相关对话若在律师-客户特权之外进行，则不受保护。朋友和家人可能被法律要求出庭作证，证明您对他们说过的话。您的律师可以指导您，如果有的话，分享什么是合适的。",
        "dont4": "在案件待决期间发生新的刑事事件，可能影响保释条件、增加法律风险并使辩护复杂化。",
        "supportBridge": "被捕影响的不只是法律案件。住房、福利、就业和家庭稳定往往同时受到影响——法院命令可能还要求您完成特定课程或社区服务。本网站的生活支持部分涵盖了所有这些内容。",
        "supportBridgeLink": "前往生活支持",
        "twoOneBridge": "如需获取附近的本地服务，请拨打或发短信至211——免费，全天候提供服务。",
        "c1Title": "法庭日期",
        "c1": "法庭日期是强制性的。缺席听证将导致逮捕令和没收任何保释金。为每个预定日期设置多个提醒。",
        "c2Title": "保释条件",
        "c2": "保释条件必须严格遵守。任何违反——包括意外违反——都会导致立即重新被捕。",
        "c3Title": "对话",
        "c3": "在律师-客户特权之外讨论案件不受保护。监狱电话、短信、与家人朋友的对话以及社交媒体帖子都可以被获取并用作证据。",
        "c4Title": "证人联系",
        "c4": "在活跃案件期间与指控受害者或证人联系可能引发法律问题，包括妨碍司法。律师应在任何此类接触之前给予建议。",
        "c5Title": "您的记忆",
        "c5": "您对所发生事件的记忆对您的辩护可能很重要。趁记忆犹新记录下来，便于日后与律师分享。"
      }
    }
  },
  "collateralConsequences": {
    "drivingDeadlines": {
      "GA": "佐治亚州：DDS-1205 送达后有30个日历日选择可用选项，包括申请听证。",
      "AZ": "亚利桑那州：按第28-1385条，主管部门须在通知日期后30天内收到听证或复核申请。",
      "CO": "科罗拉多州：若警员当面送达明示同意程序通知，请在七天内申请听证。若通过邮寄送达，请查看信上的答复日期。",
      "CA": "加州：从收到吊扣令起10天内申请行政听证。",
      "TX": "得州：收到 DIC-25 通知后15天内可申请 ALR 听证。",
      "FL": "佛州：自吊扣通知签发后10天内申请正式或非正式复核。",
      "NC": "北卡罗来纳州：可在首次出庭时或民事吊销生效后10天内提出异议。",
      "OH": "俄亥俄州：可在首次出庭时或其后30天内对默示同意法下的吊扣提出上诉。"
    },
    "checkSnap": "请核实州 SNAP 机构现行的毒品重罪规则",
    "scSnap": "适用于1996年8月22日后实施的特定毒品重罪；请向 DSS 查询赦免或清除记录的例外",
    "unsure": "不确定",
    "unresolved": "您不确定的事项",
    "skippedCharge": "您跳过了指控类型，因此本摘要未涵盖该指控特有的后果。",
    "badge": "逮捕阶段",
    "pageTitle": "逮捕阶段风险筛查",
    "pageDesc": "回答七个有关您情况的问题，了解可能需要关注的事项。每个问题都可以选择“不确定”。",
    "qOf": "第 {{n}} 题，共 {{total}} 题",
    "yes": "是",
    "no": "否",
    "back": "返回",
    "resultsTitle": "您的风险摘要",
    "resultsDesc": "根据您的回答，这些方面可能面临直接风险。最紧急的事项排在最前面。",
    "noRiskTitle": "您的回答没有标出需要关注的事项",
    "noRiskDesc": "仍可能有其他后果。本问卷只涵盖部分事项。",
    "whatLabel": "什么处于风险中",
    "timelineLabel": "时间表",
    "actionLabel": "最佳做法",
    "disclaimer": "这些结果仅为初步风险提示，不构成法律认定。实际后果是否适用取决于您的具体指控、司法管辖区及案件结果。",
    "generalInfo": "仅为一般信息，不构成法律建议。如需针对您具体情况的建议，请咨询合格律师。",
    "copyBtn": "复制摘要",
    "copiedBtn": "已复制",
    "printBtn": "打印",
    "restart": "重新开始",
    "backToHub": "返回倡导者中心",
    "privacyStrip": "此工具不存储您的任何回答。所有处理仅在您的设备上本地完成。",
    "printHeading": "逮捕阶段风险摘要",
    "printDate": "生成日期: {{date}}",
    "printNoRisk": "您的回答没有标出需要关注的事项",
    "printTimeline": "时间：",
    "printAction": "最佳做法：",
    "printDisclaimer": "这些结果仅为初步风险提示，不构成法律认定。实际后果是否适用取决于您的具体指控、司法管辖区及案件结果。仅为一般信息，不构成法律建议。如需针对您具体情况的建议，请咨询合格律师。",
    "questions": {
      "housing": {
        "question": "您是否在租房，或居住于补贴住房或第八章住房？",
        "sub": "包括公共住房、第八章住房券或任何政府补贴租房。"
      },
      "employment": {
        "question": "您目前有工作吗？",
        "sub": "包括全职、兼职、零工或任何有报酬的工作。"
      },
      "immigration": {
        "question": "面临指控的人是否不具有美国公民身份？",
        "sub": "如果当事人是合法永久居民（绿卡持有人）或因其他原因不具有美国公民身份，请选“是”。如果您代他人填写，请按当事人的情况回答。",
        "privacyNote": "此答案从不存储或传输，仅在您的浏览器中运行。"
      },
      "benefits": {
        "question": "您是否在领取联邦福利？",
        "sub": "包括SNAP、SSI、SSDI、Medicaid、第八章、TANF或其他联邦援助项目。"
      },
      "children": {
        "question": "您是否有未成年子女需要照顾？",
        "sub": "包括您拥有监护权或担任主要照顾者的子女。"
      },
      "supervision": {
        "question": "您目前是否处于缓刑或假释期间？",
        "sub": "包括任何有效的监督令、有条件释放或社区监督令。"
      },
      "license": {
        "question": "您是否持有职业或执业许可证？",
        "sub": "包括护理、教学、承包商、保安、房地产及其他持证职业。"
      }
    },
    "chargeType": {
      "heading": "这个案件涉及哪类指控？",
      "sub": "这有助于我们识别与您情况最相关的后果。您的回答不会被存储。",
      "skip": "跳过——我还不确定",
      "options": {
        "dui": "醉驾 / 驾驶能力受损",
        "drug_possession": "毒品持有或使用",
        "drug_trafficking": "毒品销售、分发或贩运",
        "theft_property": "盗窃、入室行窃或财产犯罪",
        "domestic_violence": "家庭暴力或人身侵害",
        "sex_offense": "性犯罪",
        "other": "其他 / 未列出"
      }
    },
    "risks": {
      "supervision": {
        "title": "缓刑或假释违规风险",
        "what": "在缓刑或假释期间再次被捕，可能会有人提交报告，指称您违反了监督条件。仅凭被捕这一事实不能认定您违规。",
        "clock": "您可能会被羁押，等待单独举行的撤销缓刑或假释听证会。即使新的刑事案件尚未审结，也可能举行这场听证会。",
        "action": "律师可以解释报告条件、听证程序和可能的结果。",
        "linkLabel": "获取案件指导"
      },
      "immigration": {
        "title": "移民和ICE羁押令风险",
        "what": "ICE可以对在本地监狱登记的任何非公民发出羁押令，要求监狱在其获释日期后最多48小时内继续关押，以便ICE接管。刑事指控或定罪还可能影响签证身份、绿卡资格并产生驱逐依据。",
        "clock": "ICE羁押令可在登记后数小时内发出，这是逮捕后发展最快的后果之一。",
        "action": "尽快联系移民律师，在任何认罪讨论之前。刑事指控和移民后果必须一起评估。",
        "linkLabel": "移民指导"
      },
      "children": {
        "title": "儿童福利和监护权风险",
        "what": "执法部门可以在逮捕时通知儿童保护服务机构，特别是当有儿童在场或您是唯一照顾者时。在任何定罪之前，开放的CPS调查就可能影响监护安排和亲权。",
        "clock": "CPS可以在逮捕时收到通知。如果儿童无人照管，当天即可进行紧急安置。",
        "action": "如果存在被关押的可能，提前安排受信任的成年人照看孩子非常重要。记录现有的监护安排，并在CPS联系时寻求律师帮助，这些都是通常建议的步骤。",
        "linkLabel": "儿童照顾支持"
      },
      "housing": {
        "title": "住房和驱逐风险",
        "what": "在联邦补助住房中，仅有逮捕记录不能证明犯罪活动。即使没有定罪，有关实际行为的证据也可能导致住房机构采取行动。私人租赁适用不同规则。",
        "clock": "终止通知期和申请听证的期限是两回事。请查看通知理由、收件日期和听证说明。",
        "action": "查看您的租约中关于逮捕或犯罪活动的条款。如果您住在公共住房或使用第八章住房券，请在住房管理机构联系您之前咨询住房律师。",
        "linkLabel": "住房支持"
      },
      "employment": {
        "title": "就业风险",
        "what": "随意雇佣关系的雇主可以在逮捕后（即使没有定罪）终止雇佣。某些工作要求员工在规定天数内向人力资源部门报告逮捕情况。需要安全许可或与弱势群体合作的职位面临最高的停职风险。",
        "clock": "没有固定的时间限制。随意雇佣的雇主可以立即采取行动。查看您的劳动合同了解逮捕报告要求。",
        "action": "查看劳动合同和员工手册了解逮捕报告义务是良好的第一步。大多数律师建议，在咨询律师之前，不要主动向雇主提供信息。",
        "linkLabel": "就业支持"
      },
      "benefits": {
        "title": "联邦福利风险",
        "what": "符合条件的毒品重罪定罪可能按州规则影响 SNAP 或 TANF。其他家庭成员可能仍有资格。联邦学生资助原有的毒品定罪限制已取消。",
        "clock": "在监禁中度过整个日历月会停止该月的 SSI 付款。定罪后连续监禁超过30天可能停止 SSDI 付款。羁押期间 Medicaid 服务可能受限。请向 SNAP 办事处查询家庭变动申报期限。",
        "action": "联系您的福利案例工作者了解报告义务。询问您的律师，您面临的指控是否会自动产生福利后果。",
        "linkLabel": "财务支持"
      },
      "license": {
        "title": "职业许可证风险",
        "what": "请查看职业和执照的具体规定。依监管机构而定，逮捕、正式重罪指控、定罪或纪律处分可能需要报告。",
        "clock": "期限从监管机构规定的事件起算。请查看申报表，确认逮捕是否会启动期限。",
        "action": "查阅您的许可委员会关于逮捕报告的规定。在向委员会报告之前，联系处理职业许可事务的律师。",
        "linkLabel": "寻找法律帮助"
      },
      "driverLicense": {
        "title": "驾驶执照吊销风险",
        "what": "酒驾被捕后，检测结果达到适用标准或拒绝检测可能引发行政吊扣驾照。刑事定罪可能另行导致吊扣，两项程序的结果可能不同。",
        "clock": "请尽快查看吊扣通知。吊扣生效日期和申请听证期限不同，两者均取决于州法律及通知。",
        "action": "请立即要求您的律师代您提交DMV听证申请——不要等待庭审日期。同时询问关于限制性或困难豁免驾照的选项，以及点火锁定装置是否可以让您在吊销期间继续驾车。",
        "linkLabel": "交通与驾照帮助"
      },
      "driverLicenseCheck": {
        "title": "驾驶执照——请核实您所在的州",
        "what": "有些州的特定毒品犯罪定罪即使与车辆无关也可能影响驾照。仅有待决指控不会触发以定罪为条件的吊扣。",
        "clock": "佛州第322.055条适用于成年人某些毒品定罪，并有例外。得州第521.372条区分特定定罪和某些法院下令的吊扣。适用州和案件结果很重要。",
        "action": "请明确向您的律师询问：您所在的州是否会因此类毒品定罪吊销驾驶执照，以及是否有限制性驾照或困难豁免驾照可供申请。在未确认所在州规定之前，请勿假设您的驾照安全，也请勿假设其处于风险之中。",
        "linkLabel": "交通与驾照帮助"
      },
      "sexOffender": {
        "title": "性犯罪者登记风险",
        "what": "某些定罪可能要求进行性犯罪者登记。是否需要登记、登记期限、公开披露及居住限制，取决于具体罪名、司法辖区和个人情况。仅被指控并不意味着这些后果必然适用。",
        "clock": "登记和更新信息的期限各不相同。请及时向律师及登记机关确认适用义务。不履行义务可能构成另一项犯罪；其分类以及是否承担联邦责任取决于法律和具体事实。",
        "action": "接受认罪协议前，请向律师询问是否需要登记、如何确定等级、最低期限、报告义务以及能否申请终止登记。完成最低期限并不一定自动终止登记义务。",
        "linkLabel": "寻找法律帮助"
      }
    },
    "stateDeadlines": {
      "selectorLabel": "查看各州具体截止日期",
      "selectorPlaceholder": "选择州以查看当地截止日期",
      "calloutHeading": "{{stateName}} — 当地规定",
      "calloutSource": "来源：{{source}}",
      "calloutNote": "仅供一般指导。在依赖此信息之前，请向持牌律师核实。",
      "entries": {
        "federal": {
          "stateName": "联邦（HUD／联邦规定）",
          "housing": {
            "headline": "分别查看终止通知及申请听证的期限",
            "detail": "联邦公共住房因欠租终止租约，书面通知期至少为30天。对于特定安全威胁、犯罪活动或重罪定罪，通知期须合理且不超过30天。申请申诉听证的期限由住房机构程序另行规定。入住审核另有规则。",
            "source": "24 C.F.R. § 966.4(l)(3); 42 U.S.C. § 1437d"
          },
          "license": {
            "headline": "没有统一的联邦报告期限——请查看您具体执照或安全许可的相关条款",
            "detail": "各联邦机构和发证机构都有各自的报告规定。安全许可和许多联邦执照通常要求在被捕后5至30天内自行报告。未能按要求报告可能被视为另一项独立违规。请立即查阅您的具体文件规定。"
          }
        },
        "AL": {
          "stateName": "阿拉巴马州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "阿拉巴马州住房管理机构遵循联邦HUD最低要求——提供写明具体理由的书面租约终止通知，并赋予申请申诉听证的权利。阿拉巴马州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构，在正式通知发出前了解该PHA的具体行政计划。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；2019年起适用关联性审查改革",
            "detail": "阿拉巴马州HB 244（2019年）要求发证委员会在因犯罪记录拒绝发证前进行个案关联性评估。大多数阿拉巴马州委员会要求在定罪或认罪后30天内自行报告。仅被捕通常不属于需要报告的事件，除非该委员会的规定另有要求。",
            "source": "Ala. Code § 41-22-1 et seq.; HB 244 (2019)"
          }
        },
        "AK": {
          "stateName": "阿拉斯加州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "阿拉斯加州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。阿拉斯加州没有针对私人房东的统一公平机会住房法。如收到与犯罪活动相关的住房通知，请尽快申请申诉听证——通常须在收到通知后10至14天内提出。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；拒绝发证须有关联性依据",
            "detail": "《阿拉斯加法规》第08.01.075条禁止发证委员会在未作关联性认定的情况下仅因既往定罪而拒绝发证。大多数阿拉斯加委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告，除非该委员会的具体规定另有要求。",
            "source": "Alaska Stat. § 08.01.075"
          }
        },
        "AZ": {
          "stateName": "亚利桑那州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "亚利桑那州住房管理机构遵循联邦HUD最低要求——提供写明具体理由的书面租约终止通知，并赋予申请申诉听证的权利。亚利桑那州没有针对私人房东的统一公平机会住房法。请在被捕后尽快联系您的住房管理机构，在正式通知发出前采取行动。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2019年关联性审查改革",
            "detail": "《亚利桑那州修订法规》第41-1093条等（2019年）要求发证委员会在因犯罪记录拒绝发证前进行个案评估并适用关联性测试。大多数亚利桑那州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Ariz. Rev. Stat. § 41-1093 et seq. (2019)"
          }
        },
        "AR": {
          "stateName": "阿肯色州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "阿肯色州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。阿肯色州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；2019年起要求关联性审查",
            "detail": "《阿肯色州法典注释》第17-1-103条（2019年）要求发证委员会在拒绝发证前考量定罪是否与职业直接相关。大多数阿肯色州委员会要求在最终定罪后30天内自行报告。仅被捕通常不属于需要报告的事件。",
            "source": "Ark. Code Ann. § 17-1-103 (2019)"
          }
        },
        "CA": {
          "stateName": "加利福尼亚州",
          "housing": {
            "headline": "分别查看终止通知及申请听证的期限",
            "detail": "联邦公共住房因欠租终止租约，书面通知期至少为30天。对于特定安全威胁、犯罪活动或重罪定罪，通知期须合理且不超过30天。申请申诉听证的期限由住房机构程序另行规定。入住审核另有规则。",
            "source": "HUD 24 C.F.R. § 966.4; Cal. Gov. Code § 12955"
          },
          "license": {
            "headline": "须报告的事件因执照监管机构而异",
            "detail": "加州医生须在被正式控以重罪或被判轻罪或重罪后30天内报告。行为科学委员会的持证人须在轻罪或重罪定罪后30天内报告。注册护士须在定罪或执照受处分后30天内报告，某些轻微违法除外。请查看所属委员会的表格。",
            "source": "Cal. Bus. & Prof. Code § 802.1"
          }
        },
        "CO": {
          "stateName": "科罗拉多州",
          "housing": {
            "headline": "PHA遵循HUD通知规定；丹佛设有公平机会住房条例",
            "detail": "科罗拉多州住房管理机构遵循联邦HUD最低要求——书面通知及申诉听证机会。丹佛《公平机会住房条例》（2022年1月起生效）禁止房东在发出有条件租房邀约前询问犯罪记录。丹佛以外，科罗拉多州尚无针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4; Denver Ord. 21-1370"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2019年关联性审查改革",
            "detail": "《科罗拉多州修订法规》第24-34-101条等（HB 19-1275，2019年）要求发证委员会在因犯罪记录拒绝发证前进行个案评估并适用关联性测试。大多数科罗拉多州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Colo. Rev. Stat. § 24-34-101 et seq. (HB 19-1275, 2019)"
          }
        },
        "CT": {
          "stateName": "康涅狄格州",
          "housing": {
            "headline": "PHA遵循HUD通知规定；该州无针对私人房东的统一公平机会住房法",
            "detail": "康涅狄格州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。康涅狄格州没有针对私人房东的统一公平机会住房法，但部分市镇可能有地方性保护措施。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4; Conn. Gen. Stat. § 46a-80"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用「合理关联」标准",
            "detail": "《康涅狄格州通用法规》第46a-80条要求发证委员会在因犯罪记录拒绝发证前适用「合理关联」标准。大多数康涅狄格州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告，除非该委员会的具体规定另有要求。",
            "source": "Conn. Gen. Stat. § 46a-80"
          }
        },
        "DE": {
          "stateName": "特拉华州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "特拉华州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。特拉华州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2019年关联性审查改革",
            "detail": "《特拉华州法典注释》第29编第8735(y)条（2019年）要求发证委员会在因犯罪记录拒绝发证前进行个案评估。大多数特拉华州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Del. Code Ann. tit. 29 § 8735(y) (2019)"
          }
        },
        "DC": {
          "stateName": "哥伦比亚特区",
          "housing": {
            "headline": "DC《公平刑事记录筛查法》禁止在有条件邀约前询问犯罪记录",
            "detail": "DC《住房公平刑事记录筛查法》（《哥伦比亚特区法典》第42-3505.08条，2016年）禁止房东在发出有条件租房邀约前询问犯罪记录。发出有条件邀约后，房东只能针对特定罪行进行个案评估。哥伦比亚特区同样遵循联邦HUD公共住房规定——驱逐前须提供书面通知及申诉听证机会。",
            "source": "D.C. Code § 42-3505.08; HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用关联性审查改革",
            "detail": "《哥伦比亚特区法典》第47-2853.17条（2019年）要求DC发证委员会在因犯罪记录拒绝发证前进行个案评估。大多数DC委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告，除非该委员会的具体规定另有要求。",
            "source": "D.C. Code § 47-2853.17 (2019)"
          }
        },
        "FL": {
          "stateName": "佛罗里达州",
          "housing": {
            "headline": "PHA遵循HUD的通知规定；部分县设有额外的地方保护措施",
            "detail": "佛罗里达州的住房管理机构遵循联邦HUD的最低要求（书面通知及申诉听证机会）。佛罗里达州没有统一的公平机会住房法。迈阿密-戴德县及其他一些县的地方法令可能提供额外的程序性权利。请在得知任何相关行动后尽快联系您的住房管理机构——拖延会使申诉更加困难。",
            "source": "HUD 24 C.F.R. § 966.4; Fla. Stat. § 760.23"
          },
          "license": {
            "headline": "大多数佛州委员会要求在定罪或认罪后30天内报告",
            "detail": "《佛罗里达州法规》第456.0635条适用于持证医疗从业人员，要求报告某些刑事行为。大多数佛罗里达州发证委员会要求在定罪、认罪或无异议抗辩（no contest）后30天内自行报告。除非该委员会的具体法规另有要求，未定罪的被捕通常不需要报告。未按要求报告本身即构成另一项独立的纪律处分理由。",
            "source": "Fla. Stat. §§ 456.0635, 456.072(1)(c)"
          }
        },
        "GA": {
          "stateName": "佐治亚州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；行政听证申请通常须在收到通知后10至14天内提出",
            "detail": "佐治亚州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。佐治亚州没有针对私人房东的统一公平机会住房法。若因犯罪活动面临租约终止，行政听证申请窗口通常为收到通知后10至14天。请立即联系您的住房管理机构，不要等待正式通知。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用直接关联标准（2021年）",
            "detail": "《佐治亚州官方法典注释》第43-1-19条（2021年修订）要求发证委员会在因犯罪记录拒绝发证前适用「直接关联」标准。大多数佐治亚州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告，除非该委员会的具体规定另有要求。",
            "source": "O.C.G.A. § 43-1-19 (amended 2021)"
          }
        },
        "HI": {
          "stateName": "夏威夷州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无针对私人房东的统一公平机会住房法",
            "detail": "夏威夷州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。夏威夷州没有专门针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；拒绝发证须有关联性依据",
            "detail": "《夏威夷修订法规》第831-3.1条要求发证委员会在因犯罪记录拒绝发证前进行个案评估。夏威夷是最早要求关联性认定的州之一。大多数夏威夷委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Haw. Rev. Stat. § 831-3.1"
          }
        },
        "ID": {
          "stateName": "爱达荷州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "爱达荷州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。爱达荷州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2020年关联性审查改革",
            "detail": "《爱达荷州法典》第67-9406条（HB 357，2020年）要求发证委员会在因犯罪记录拒绝发证前进行个案关联性评估。大多数爱达荷州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Idaho Code § 67-9406 (HB 357, 2020)"
          }
        },
        "IL": {
          "stateName": "伊利诺伊州",
          "housing": {
            "headline": "PHA遵循HUD规定；芝加哥和库克县设有公平机会住房保护措施",
            "detail": "伊利诺伊州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。芝加哥（RLTO第5-12-170条）和库克县（公平住房修正案，2020年）在未经个案评估的情况下限制房东将犯罪记录用于租房决定。该州尚无针对私人房东的统一法律。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4; Chicago RLTO § 5-12-170; Cook County Just Housing Amendment (2020)"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用《公平发证法》（2021年）",
            "detail": "伊利诺伊州《回归公民公平发证法》（SB 1814，2021年）要求发证委员会在因犯罪记录拒绝发证前进行个案评估。大多数伊利诺伊州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "IL Fair Licensure for Returned Citizens Act (SB 1814, 2021); 225 ILCS 450/2"
          }
        },
        "IN": {
          "stateName": "印第安纳州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "印第安纳州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。印第安纳州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；2020年起要求个案评估",
            "detail": "《印第安纳州法典》第25-1-1.2-5条（HEA 1059，2020年）要求发证委员会在因犯罪记录拒绝发证前进行个案评估。大多数印第安纳州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Ind. Code § 25-1-1.2-5 (HEA 1059, 2020)"
          }
        },
        "IA": {
          "stateName": "爱荷华州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "爱荷华州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。爱荷华州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；2020年起要求关联性测试",
            "detail": "《爱荷华州法典》第272C.2(2)条（2020年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数爱荷华州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Iowa Code § 272C.2(2) (2020)"
          }
        },
        "KS": {
          "stateName": "堪萨斯州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "堪萨斯州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。堪萨斯州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2020年关联性审查改革",
            "detail": "《堪萨斯州法规注释》第74-120条（SB 367，2020年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数堪萨斯州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Kan. Stat. Ann. § 74-120 (SB 367, 2020)"
          }
        },
        "KY": {
          "stateName": "肯塔基州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "肯塔基州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。肯塔基州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2020年关联性审查改革",
            "detail": "《肯塔基州修订法规注释》第335B.010条等（SB 165，2020年）要求发证委员会在因犯罪记录拒绝发证前进行个案关联性评估。大多数肯塔基州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Ky. Rev. Stat. Ann. § 335B.010 et seq. (SB 165, 2020)"
          }
        },
        "LA": {
          "stateName": "路易斯安那州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "路易斯安那州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。路易斯安那州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《路易斯安那州修订法规》第37:2950条（HB 707，2021年）要求发证委员会在因犯罪记录拒绝发证前进行个案关联性评估。大多数路易斯安那州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "La. Rev. Stat. § 37:2950 (HB 707, 2021)"
          }
        },
        "ME": {
          "stateName": "缅因州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无针对私人房东的统一公平机会住房法",
            "detail": "缅因州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。缅因州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2019年关联性审查改革",
            "detail": "《缅因州修订法规》第32编第13862-A条（2019年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数缅因州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Me. Rev. Stat. tit. 32 § 13862-A (2019)"
          }
        },
        "MD": {
          "stateName": "马里兰州",
          "housing": {
            "headline": "PHA遵循HUD通知规定；巴尔的摩市设有公平机会住房条例",
            "detail": "马里兰州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。巴尔的摩市设有公平机会住房条例，限制房东使用犯罪记录的方式。该州尚无针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2019年关联性审查改革",
            "detail": "《马里兰州法典注释·商业职业与专业》第1-304条（SB 782，2019年）要求发证委员会在因犯罪记录拒绝发证前进行个案关联性评估。大多数马里兰州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Md. Code Ann., Bus. Occ. & Prof. § 1-304 (SB 782, 2019)"
          }
        },
        "MA": {
          "stateName": "马萨诸塞州",
          "housing": {
            "headline": "PHA遵循HUD规定；CORI改革限制房东询问犯罪记录的时机",
            "detail": "马萨诸塞州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。州CORI改革（《马萨诸塞州通用法》第151B章）限制拥有6套以上房屋的房东询问犯罪记录的时机。波士顿设有公平机会住房条例。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4; M.G.L. c. 151B § 4(9)"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用《刑事司法改革法》（2018年）",
            "detail": "《马萨诸塞州通用法》第6A章第18M条（《刑事司法改革法》，2018年）要求发证委员会在因犯罪记录拒绝发证前进行个案评估。大多数马萨诸塞州委员会要求在最终定罪后30天内自行报告。根据CORI改革，未定罪的被捕通常不需要报告。",
            "source": "M.G.L. c. 6A § 18M; M.G.L. c. 151B § 4(9½) (CORI Reform Act)"
          }
        },
        "MI": {
          "stateName": "密歇根州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无针对私人房东的统一公平机会住房法",
            "detail": "密歇根州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。密歇根州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2018年关联性审查改革",
            "detail": "《密歇根州汇编法》第338.41条等（职业法典修正案，2018年）要求发证委员会在因犯罪记录拒绝发证前进行个案评估。大多数密歇根州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "MCL § 338.41 et seq. (Occupational Code amendments, 2018)"
          }
        },
        "MN": {
          "stateName": "明尼苏达州",
          "housing": {
            "headline": "PHA遵循HUD规定；明尼阿波利斯和圣保罗限制申请表上询问犯罪记录",
            "detail": "明尼苏达州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。明尼阿波利斯和圣保罗设有公平机会住房条例，禁止在有条件租房邀约前在申请表上询问犯罪记录。该州尚无针对私人房东的统一法律。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4; Minneapolis Fair Chance in Housing Ordinance (2020)"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用直接关联标准",
            "detail": "《明尼苏达州法规》第364.03条要求发证委员会在因犯罪记录拒绝发证前适用「直接关联」标准。大多数明尼苏达州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Minn. Stat. § 364.03"
          }
        },
        "MS": {
          "stateName": "密西西比州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "密西西比州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。密西西比州没有针对私人房东的统一公平机会住房法，也没有统一的职业执照关联性改革。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；委员会享有广泛自由裁量权",
            "detail": "截至2026年，密西西比州没有统一的职业执照关联性改革法。大多数密西西比州发证委员会要求在最终定罪后30天内自行报告。委员会有广泛的自由裁量权，可因犯罪记录拒绝发证。如面临委员会处分，请咨询律师。",
            "source": "Miss. Code Ann. § 73-1-1 et seq."
          }
        },
        "MO": {
          "stateName": "密苏里州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "密苏里州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。密苏里州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《密苏里州修订法规》第324.011条（SB 262，2021年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数密苏里州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Mo. Rev. Stat. § 324.011 (SB 262, 2021)"
          }
        },
        "MT": {
          "stateName": "蒙大拿州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "蒙大拿州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。蒙大拿州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《蒙大拿州法典注释》第37-1-203条（SB 212，2021年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数蒙大拿州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Mont. Code Ann. § 37-1-203 (SB 212, 2021)"
          }
        },
        "NE": {
          "stateName": "内布拉斯加州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "内布拉斯加州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。内布拉斯加州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《内布拉斯加州修订法规》第71-8401条等（LB 299，2021年）要求发证委员会在因犯罪记录拒绝发证前进行个案关联性评估。大多数内布拉斯加州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Neb. Rev. Stat. § 71-8401 et seq. (LB 299, 2021)"
          }
        },
        "NV": {
          "stateName": "内华达州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无针对私人房东的统一公平机会住房法",
            "detail": "内华达州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。内华达州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；2017年起要求关联性测试",
            "detail": "《内华达州修订法规》第622A.300条（AB 384，2017年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数内华达州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "NRS § 622A.300 (AB 384, 2017)"
          }
        },
        "NH": {
          "stateName": "新罕布什尔州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "新罕布什尔州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。新罕布什尔州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《新罕布什尔州修订法规注释》第332-G:8条（2021年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数新罕布什尔州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "N.H. Rev. Stat. Ann. § 332-G:8 (2021)"
          }
        },
        "NJ": {
          "stateName": "新泽西州",
          "housing": {
            "headline": "新泽西州《公平机会住房法》（2021年）——房东在有条件邀约前不得询问犯罪记录",
            "detail": "新泽西州统一《公平机会住房法》（《新泽西州法规注释》第46:8-52条等，2022年起生效）禁止房东在发出有条件租房邀约前询问犯罪记录。发出有条件邀约后，房东必须进行个案评估。新泽西州住房管理机构同样遵循联邦HUD规定——公共住房驱逐前须提供书面通知及申诉听证机会。",
            "source": "N.J. Stat. Ann. § 46:8-52 et seq. (Fair Chance in Housing Act, 2021); HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《新泽西州法规注释》第45:1-21.1条（2021年）要求发证委员会在因犯罪记录拒绝发证前进行个案关联性评估。大多数新泽西州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "N.J. Stat. Ann. § 45:1-21.1 (2021)"
          }
        },
        "NM": {
          "stateName": "新墨西哥州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无针对私人房东的统一公平机会住房法",
            "detail": "新墨西哥州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。新墨西哥州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2019年关联性审查改革",
            "detail": "《新墨西哥州注释法规》第61-1-34条（2019年修正）要求发证委员会在因犯罪记录拒绝发证前进行个案关联性评估。大多数新墨西哥州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "NMSA 1978 § 61-1-34 (2019)"
          }
        },
        "NY": {
          "stateName": "纽约州",
          "housing": {
            "headline": "纽约市住房管理局（NYCHA）提前30天发出通知；您有10天时间申请申诉听证",
            "detail": "纽约市住房管理局（NYCHA）必须在租约终止日期至少30天前送达书面终止通知。家庭成员在收到通知后有10天时间申请申诉听证。《纽约州惩教法》第23-A条也限制私人房东在未经个案审查的情况下因犯罪记录拒绝提供住房。",
            "source": "NYCHA Grievance Procedures; N.Y. Correction Law §§ 750–754; N.Y. Exec. Law § 296(16)"
          },
          "license": {
            "headline": "适用《纽约州惩教法》第23-A条；大多数委员会要求在定罪后30天内报告",
            "detail": "《纽约州惩教法》第23-A条禁止仅因既往定罪而自动拒绝发放职业执照。相关委员会必须适用八项因素的综合评估标准。大多数纽约州发证委员会要求在定罪或最终裁决后30天内自行报告。除非该委员会的具体规定另有要求，未定罪的被捕通常不需要报告。",
            "source": "N.Y. Correction Law §§ 750–754"
          }
        },
        "NC": {
          "stateName": "北卡罗来纳州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "北卡罗来纳州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。北卡罗来纳州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《北卡罗来纳州通用法规》第93B-8.1条（HB 661，2021年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数北卡罗来纳州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "N.C. Gen. Stat. § 93B-8.1 (HB 661, 2021)"
          }
        },
        "ND": {
          "stateName": "北达科他州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "北达科他州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。北达科他州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《北达科他州中央法典》第43-51-01条等（SB 2344，2021年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数北达科他州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "N.D. Cent. Code § 43-51-01 et seq. (SB 2344, 2021)"
          }
        },
        "OH": {
          "stateName": "俄亥俄州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无针对私人房东的统一公平机会住房法",
            "detail": "俄亥俄州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。俄亥俄州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用直接关联标准",
            "detail": "《俄亥俄州修订法典注释》第9.79条（SB 255，2012年；HB 263，2021年扩展）要求发证委员会在因犯罪记录拒绝发证前适用「直接关联」标准。大多数俄亥俄州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Ohio Rev. Code Ann. § 9.79 (SB 255, 2012; HB 263, 2021)"
          }
        },
        "OK": {
          "stateName": "俄克拉何马州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "俄克拉何马州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。俄克拉何马州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2019年关联性审查改革",
            "detail": "《俄克拉何马州法规》第59编第4100条等（SB 1106，2019年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数俄克拉何马州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Okla. Stat. tit. 59 § 4100 et seq. (SB 1106, 2019)"
          }
        },
        "OR": {
          "stateName": "俄勒冈州",
          "housing": {
            "headline": "《俄勒冈州公平机会住房法》（2021年）在全州范围内限制房东使用犯罪记录",
            "detail": "俄勒冈州统一《公平机会住房法》（《俄勒冈州修订法规》第90.303条，2022年起生效）限制房东在租房决定中使用犯罪记录的方式。房东在接受租房申请前不得询问犯罪记录。俄勒冈州住房管理机构同样遵循联邦HUD规定——公共住房驱逐前须提供书面通知及申诉听证机会。",
            "source": "Or. Rev. Stat. § 90.303 (Fair Chance Housing Act, 2021); HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2019年关联性审查改革",
            "detail": "《俄勒冈州修订法规》第676.612条（HB 2009，2019年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数俄勒冈州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Or. Rev. Stat. § 676.612 (HB 2009, 2019)"
          }
        },
        "PA": {
          "stateName": "宾夕法尼亚州",
          "housing": {
            "headline": "PHA遵循HUD通知规定；费城设有公平机会住房条例",
            "detail": "宾夕法尼亚州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。费城设有公平机会住房条例，限制房东使用犯罪记录的时机。该州尚无针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4; 18 Pa. C.S. § 9125"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；2020年起要求关联性测试",
            "detail": "《宾夕法尼亚州合并法规》第63编第3113条（SB 637，2020年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数宾夕法尼亚州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "63 Pa. C.S. § 3113 (SB 637, 2020)"
          }
        },
        "RI": {
          "stateName": "罗得岛州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无针对私人房东的统一公平机会住房法",
            "detail": "罗得岛州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。罗得岛州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2022年关联性审查改革",
            "detail": "《罗得岛州通用法》第5-76-2条（2022年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数罗得岛州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "R.I. Gen. Laws § 5-76-2 (2022)"
          }
        },
        "SC": {
          "stateName": "南卡罗来纳州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "南卡罗来纳州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。南卡罗来纳州没有针对私人房东的统一公平机会住房法，也没有统一的职业执照关联性改革。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；委员会享有广泛自由裁量权",
            "detail": "截至2026年，南卡罗来纳州没有统一的职业执照关联性改革法。大多数南卡罗来纳州发证委员会要求在最终定罪后30天内自行报告。委员会有广泛的自由裁量权，可因犯罪记录拒绝发证。如面临委员会处分，请咨询律师。",
            "source": "S.C. Code Ann. § 40-1-110 et seq."
          }
        },
        "SD": {
          "stateName": "南达科他州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "南达科他州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。南达科他州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《南达科他州汇编法》第36-2A-9条（SB 72，2021年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数南达科他州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "SDCL § 36-2A-9 (SB 72, 2021)"
          }
        },
        "TN": {
          "stateName": "田纳西州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "田纳西州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。田纳西州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2019年关联性审查改革",
            "detail": "《田纳西州法典注释》第62-76-101条等（HB 261，2019年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数田纳西州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Tenn. Code Ann. § 62-76-101 et seq. (HB 261, 2019)"
          }
        },
        "TX": {
          "stateName": "德克萨斯州",
          "housing": {
            "headline": "PHA通常根据HUD规定提前14天发出书面通知；该州没有统一的公平机会住房法",
            "detail": "德克萨斯州的住房管理机构遵循联邦HUD的最低通知要求。大多数机构在因犯罪活动终止租约前会提前14天发出书面通知。德克萨斯州没有统一的公平机会住房法，因此各PHA的行政计划决定其自由裁量案件的处理方式。请在被捕后尽快联系您的住房管理机构——最好在发出任何正式通知之前。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在最终定罪后30天内报告",
            "detail": "《德克萨斯州职业法典》第53章禁止因既往定罪而自动拒绝发放执照。相关委员会必须适用七项因素的综合评估标准。大多数德州发证委员会（医疗、护理、教育）要求在定罪生效后30天内自行报告。仅被捕通常不属于需要报告的事件，除非该委员会的具体法规另有规定。",
            "source": "Tex. Occ. Code §§ 53.021–53.025"
          }
        },
        "UT": {
          "stateName": "犹他州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "犹他州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。犹他州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2020年关联性审查改革",
            "detail": "《犹他州法典注释》第58-1-304条（SB 34，2020年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数犹他州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Utah Code Ann. § 58-1-304 (SB 34, 2020)"
          }
        },
        "VT": {
          "stateName": "佛蒙特州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无针对私人房东的统一公平机会住房法",
            "detail": "佛蒙特州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。佛蒙特州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2019年关联性审查改革",
            "detail": "《佛蒙特州注释法规》第26编第3105条（2019年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数佛蒙特州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "26 V.S.A. § 3105 (2019)"
          }
        },
        "VA": {
          "stateName": "弗吉尼亚州",
          "housing": {
            "headline": "PHA遵循HUD规定；部分地方设有公平机会住房保护措施",
            "detail": "弗吉尼亚州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。弗吉尼亚州部分地方（包括亚历山大市）对私人房东设有公平机会住房保护措施。该州尚无统一的私人房东公平机会住房法。请在被捕后立即联系您的住房管理机构。",
            "source": "HUD 24 C.F.R. § 966.4; Va. Code Ann. § 36-96.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《弗吉尼亚州法典注释》第54.1-204条（SB 1127，2021年）要求发证委员会在因犯罪记录拒绝发证前进行个案关联性评估。大多数弗吉尼亚州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Va. Code Ann. § 54.1-204 (SB 1127, 2021)"
          }
        },
        "WA": {
          "stateName": "华盛顿州",
          "housing": {
            "headline": "《华盛顿州公平机会住房法》（2018年）在全州范围内限制房东使用犯罪记录",
            "detail": "华盛顿州统一《公平机会住房法》（《修订版华盛顿州法典》第59.18.580条，2018年起生效）限制房东在租房决定中使用犯罪记录的方式，适用于特定司法管辖区拥有3套及以上房屋的房东；西雅图的保护范围更广。华盛顿州住房管理机构同样遵循联邦HUD规定——公共住房驱逐前须提供书面通知及申诉听证机会。",
            "source": "RCW 59.18.580 (Fair Chance Housing Act, 2018); HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《修订版华盛顿州法典》第18.185.020条（SB 5046，2021年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数华盛顿州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "RCW 18.185.020 (SB 5046, 2021)"
          }
        },
        "WV": {
          "stateName": "西弗吉尼亚州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "西弗吉尼亚州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。西弗吉尼亚州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《西弗吉尼亚州法典》第30-1-7a条（SB 97，2021年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数西弗吉尼亚州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "W. Va. Code § 30-1-7a (SB 97, 2021)"
          }
        },
        "WI": {
          "stateName": "威斯康星州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无针对私人房东的统一公平机会住房法",
            "detail": "威斯康星州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。威斯康星州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用实质性关联标准",
            "detail": "《威斯康星州法规》第111.335条（2016年修订）要求发证委员会在因犯罪记录拒绝发证前适用「实质性关联」标准。大多数威斯康星州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Wis. Stat. § 111.335 (amended 2016)"
          }
        },
        "WY": {
          "stateName": "怀俄明州",
          "housing": {
            "headline": "PHA遵循联邦HUD通知规定；该州无统一公平机会住房法",
            "detail": "怀俄明州住房管理机构遵循联邦HUD最低要求——书面通知及驱逐前的申诉听证机会。怀俄明州没有针对私人房东的统一公平机会住房法。请在被捕后立即联系您的住房管理机构；各PHA的行政计划决定自由裁量案件的处理方式。",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "大多数委员会要求在定罪后30天内报告；适用2021年关联性审查改革",
            "detail": "《怀俄明州法规注释》第33-1-120条（SF 84，2021年）要求发证委员会在因犯罪记录拒绝发证前适用关联性测试。大多数怀俄明州委员会要求在最终定罪后30天内自行报告。未定罪的被捕通常不需要报告。",
            "source": "Wyo. Stat. Ann. § 33-1-120 (SF 84, 2021)"
          }
        }
      }
    },
    "stateRules": {
      "heading": "{{stateName}}州法律",
      "subheading": "这些规则适用于定罪后，而非仅因被捕。已经初级来源核实。",
      "voting": "投票权",
      "btb": "招聘（禁止勾选犯罪记录）",
      "benefits": "SNAP/TANF毒品犯罪禁令",
      "housing": "公平机会住房",
      "verifiedOn": "核实于 {{date}}",
      "mediumConfidenceNote": "基于二级来源 — 在依赖此信息前，请核对现行法规。",
      "noStateData": "我们的数据库中尚无您所在州的具体数据。请访问 ccresourcecenter.org 查询最新规定。",
      "votingStatus": {
        "incarcerated": "服刑期间可投票",
        "on_release": "释放后自动恢复",
        "parole_complete": "假释结束后恢复",
        "supervision_complete": "须完成全部监督才能恢复",
        "waiting_period": "监督结束后须等待期满",
        "application_required": "须提交申请",
        "permanent_bar": "永久禁止（部分罪行）"
      },
      "btbStatus": {
        "private_also": "适用于所有雇主",
        "public_only": "仅适用于公共雇主",
        "none": "无全州性法律"
      },
      "snapStatus": {
        "no_ban": "无毒品定罪禁令",
        "modified": "适用部分限制",
        "full_ban": "毒品重罪终身禁止"
      },
      "housingStatus": {
        "yes": "全州公平机会住房法律",
        "no": "无全州法律（适用联邦规定）"
      }
    }
  },
  "howTo": {
    "design": {"title": "从您现在最需要的帮助开始。", "screenshot": "打开完整截图（新标签页）"},
    "pageTitle": "使用指南",
    "pageSubtitle": "查找法律资源，了解您的权利，获取所需的支持",
    "hero": {
      "title": "您想从哪里开始？",
      "subtitle": "OpenDefender有五条主要路径。大多数人会使用不止一条。根据您现在所处的情况来选择。",
      "pills": {
        "first24": "被捕后24小时",
        "caseGuidance": "案件指导",
        "lifeSupport": "生活与家庭",
        "immigration": "移民",
        "familySupport": "朋友与家人"
      }
    },
    "paths": {
      "path1": {
        "badge": "刚刚被捕或刚刚获释",
        "headline": "被捕后的24小时",
        "subhead": "第一天做出的决定将决定整个案件的走向。本指南带您了解从被捕到第一次出庭的每个步骤。",
        "bullet1": "7步指南：逮捕、登记、电话、保释、律师、出庭",
        "bullet2": "按州查找被拘留者——所有50个州及联邦设施",
        "bullet3": "监所通话示例",
        "bullet4": "按州了解您的律师权何时真正开始",
        "cta": "打开24小时指南"
      },
      "path2": {
        "badge": "了解您案件指控的相关程序",
        "headline": "案件路线图",
        "subhead": "选择您所在的州、指控类型以及您所处的诉讼阶段。获取用通俗语言说明每个阶段通常会发生什么、指控意味着什么以及通常最重要事项的概述。",
        "bullet1": "选择您的州、指控类型和案件阶段",
        "bullet2": "用通俗语言解释指控及典型刑罚",
        "bullet3": "描述法院在您所处阶段通常关注的内容",
        "bullet4": "信息经过经验证的法律数据库核实",
        "cta": "查看案件路线图"
      },
      "path3": {
        "badge": "您的案件待决期间，生活不会停止",
        "headline": "生活支持资源",
        "subhead": "法律案件影响您生活的方方面面。这些资源帮助您应对就业、财务、住房、心理健康等问题——让您在案件进行中保持稳定。",
        "bullet1": "面临指控或定罪后的就业权利",
        "bullet2": "紧急财务援助和保释资金",
        "bullet3": "免费心理健康支持资源",
        "bullet4": "住房稳定、儿童看护和交通帮助",
        "cta": "浏览生活支持"
      },
      "path4": {
        "badge": "移民或混合身份家庭问题",
        "headline": "移民权利",
        "subhead": "移民法律与刑事法律在完全不同的时间表和法律体系下运作。无论您面临ICE执法、驱逐，还是有家庭成员处于风险中——这些权利适用于美国境内的每一个人。",
        "bullet1": "ICE执法和突击检查期间的权利——公民和非公民均适用",
        "bullet2": "驱逐辩护及您的听证权利",
        "bullet3": "混合身份家庭指导",
        "bullet4": "AI驱动的移民指导，提供英语、西班牙语和中文",
        "cta": "移民指导"
      },
      "path5": {
        "badge": "帮助被逮捕的人",
        "headline": "朋友与家庭支持",
        "subhead": "当您关心的人被逮捕时，您可能是他们在最初几小时内最重要的资源。本指南介绍如何找到他们、您可以合法做什么，以及如何在不使情况变差的情况下支持他们。",
        "bullet1": "按州查找囚犯——在地方、州或联邦拘留设施中找到任何人",
        "bullet2": "在录音监狱电话中该说什么（以及不该说什么）",
        "bullet3": "如何在保释听证前为他们获得法律代理",
        "bullet4": "了解保释条件以及如何支付保释金",
        "cta": "打开家庭指南"
      }
    },
    "flow": {
      "label": "案例经历",
      "title": "了解路径如何协同工作",
      "subtitle": "大多数人会使用不止一条路径。以下是玛丽亚如何通过OpenDefender处理一起DUI案件的经历。",
      "step1": {
        "time": "第0天",
        "path": "被捕后24小时",
        "action": "玛丽亚被逮捕。她在丈夫的手机上打开了被捕后24小时。",
        "detail": "阅读第1步：保持沉默，要求请律师。了解登记手续需要2至4小时，以及保释听证会的预期。"
      },
      "step2": {
        "time": "第1天",
        "path": "个性化指导",
        "action": "保释获释。玛丽亚使用案件指导了解DUI指控。",
        "detail": "AI解释了指控、可能的处罚，以及她所在州可能有初犯转处计划。"
      },
      "step3": {
        "time": "第1周",
        "path": "生活支持",
        "action": "玛丽亚担心在案件待决期间失去工作和无法支付房租。",
        "detail": "支持中心将她与就业权益法律诊所和她所在县的紧急租房援助联系起来。"
      },
      "step4": {
        "time": "第2个月",
        "path": "个性化指导",
        "action": "开庭日期临近。她询问出庭时的预期情况。",
        "detail": "指导解释了时间安排、认罪选项以及如何与公设辩护人沟通。"
      }
    },
    "familyNote": {
      "label": "朋友与家人",
      "title": "她的家人同时采取的行动",
      "subtitle": "与玛丽亚同时，她的丈夫使用OpenDefender从外部提供帮助。",
      "step1": {
        "time": "第0天",
        "path": "朋友与家人",
        "action": "接到电话。打开朋友与家人指南。",
        "detail": "使用囚犯查询系统找到她在哪个拘留所。获取她的登记号码，并了解录音电话不应讨论案件。"
      },
      "step2": {
        "time": "第1天",
        "path": "朋友与家人",
        "action": "支付保释金并联系公设辩护人办公室。",
        "detail": "了解保释债券和现金支付的区别。询问公设辩护人关于出庭日期和需要带什么的问题。"
      }
    },
    "inventory": {
      "title": "完整网站目录",
      "subtitle": "OpenDefender上的每个页面，按您的需求整理"
    },
    "collateralConsequences": "附带后果",
    "collateralConsequencesDesc": "判决之外的定罪隐性后果",
    "reputation": "声誉与背景调查",
    "reputationDesc": "被捕或定罪后背景调查影响的管理",
    "reentry": "重返社会资源",
    "reentryDesc": "服刑后的身份证恢复、住房、就业和投票权",
    "rightToCounsel": "获得律师的权利",
    "rightToCounselDesc": "您的律师权利何时开始、如何援引，以及起诉前的关键空白期。",
    "warrants": "搜查令与您的权利",
    "warrantsDesc": "搜查令、逮捕令，以及如何识别ICE行政文件。",
    "housing": "住房支持",
    "housingDesc": "为租户、面临抵押贷款困难的房主以及住房不稳定人群提供的住房援助。",
    "familyCare": "家庭照护支持",
    "familyCareDesc": "在应对法律诉讼期间照顾子女和家属的资源。",
    "personalHealth": "个人健康支持",
    "personalHealthDesc": "在案件期间管理健康需求，包括药物、保险和医疗预约。",
    "immigrationGuidance": "移民指导",
    "immigrationGuidanceDesc": "ICE执法、工作场所突击检查、保释听证和移民执法期间的权利。",
    "privacyLabel": "隐私优先：",
    "privacyText": "我们使用6小时会话 Cookie 和临时内存案件记录。详情请参阅隐私政策。",
    "sections": {
      "getHelp": {
        "title": "获取帮助",
        "description": "如果您需要关于自身情况的指导，请从这里开始",
        "caseGuidance": {
          "title": "个性化案件指导",
          "description": "根据您的指控和管辖区获取量身定制的法律指导。"
        },
        "aiChat": {
          "title": "AI法律聊天",
          "description": "向我们的AI助手提问法律问题，获取通俗易懂的回答。"
        },
        "immigrationRights": {
          "title": "移民权利",
          "description": "了解您在ICE执法和驱逐程序中的权利。"
        },
        "documentSummarizer": {
          "title": "文件摘要",
          "description": "上传法律文件，获取通俗易懂的摘要。"
        },
        "letterGenerator": {
          "title": "信函生成器",
          "description": "根据您的具体情况，为您的雇主、房东或公用事业公司生成个性化信函。"
        },
        "first24Hours": {
          "title": "被捕后的首个24小时",
          "description": "从逮捕到首次出庭的逐步指南。"
        }
      },
      "knowYourRights": {
        "title": "了解您的权利",
        "description": "了解您的法律保护",
        "constitutionalRights": {
          "title": "宪法权利",
          "description": "米兰达权利、逮捕期间的权利以及在法庭上的权利。"
        },
        "caseTimeline": {
          "title": "互动案件时间线",
          "description": "逐步了解刑事案件从逮捕到上诉的7个阶段。"
        },
        "quickReference": {
          "title": "快速参考卡片",
          "description": "可打印的权利卡片，用于警察接触和出庭。"
        },
        "criminalJusticeProcess": {
          "title": "刑事司法流程",
          "description": "从逮捕到判决的时间线。"
        },
        "searchSeizure": {
          "title": "搜查与扣押权利",
          "description": "警察拦停时的第四修正案权利。"
        },
        "friendsFamily": {
          "title": "帮助亲友",
          "description": "帮助被逮捕的人。"
        },
        "mockQA": {
          "title": "模拟问答练习",
          "description": "练习回答您在法庭程序中可能面对的问题。"
        },
        "familyToolkit": {
          "title": "家人与朋友工具包",
          "description": "为支持亲人经历法律程序的家庭提供的实用工具和话术。"
        }
      },
      "findResources": {
        "title": "查找资源",
        "description": "连接法律支持服务",
        "resourcesHub": {
          "title": "资源中心",
          "description": "浏览所有法律资源、指南和支持服务。"
        },
        "publicDefenders": {
          "title": "查找公设辩护人",
          "description": "按邮政编码搜索免费法律代理。"
        },
        "legalAid": {
          "title": "法律援助组织",
          "description": "您所在地区的免费或低成本法律服务。"
        },
        "diversionPrograms": {
          "title": "转处计划",
          "description": "如毒品法庭等替代量刑选择。"
        },
        "recordExpungement": {
          "title": "记录清除",
          "description": "了解如何封存犯罪记录。"
        },
        "recordClearanceScreener": {
          "title": "犯罪记录清除资格评估",
          "description": "检查您是否有资格封存或清除犯罪记录。"
        }
      },
      "lifeSupport": {
        "title": "生活支持资源",
        "description": "应对刑事案件带来的生活挑战的实用帮助",
        "supportHub": {
          "title": "支持资源中心",
          "description": "在一个地方浏览所有生活支持类别。"
        },
        "employment": {
          "title": "就业帮助",
          "description": "求职支持、简历帮助和工作场所权利。"
        },
        "finances": {
          "title": "财务援助",
          "description": "紧急资金、预算帮助和福利计划。"
        },
        "courtLogistics": {
          "title": "法庭后勤",
          "description": "预期情况、需要携带的物品以及如何准备出庭。"
        },
        "mentalHealth": {
          "title": "心理健康支持",
          "description": "危机热线、咨询资源和压力管理。"
        },
        "transportation": {
          "title": "交通帮助",
          "description": "如何到达法院、公共交通信息和出行计划。"
        },
        "childcare": {
          "title": "儿童看护资源",
          "description": "在出庭日期和法律预约期间寻找儿童看护。"
        },
        "pdIntakeForm": {
          "title": "公共辩护人入案表格",
          "description": "在第一次与公共辩护人会面前，准备好您的个人、就业和案件信息。"
        },
        "courtDateGuide": {
          "title": "出庭日期指南",
          "description": "确认您的听证会，设置提醒，并确切了解需要携带什么。"
        },
        "bailPreparation": {
          "title": "保释准备清单",
          "description": "为保释听证会准备的文件和步骤。"
        }
      },
      "reference": {
        "title": "参考资料",
        "description": "查找法律术语和位置",
        "legalGlossary": {
          "title": "法律词汇表",
          "description": "法律术语的通俗定义。"
        },
        "courtLocator": {
          "title": "法院定位",
          "description": "查找法院地址和联系信息。"
        },
        "statuteLookup": {
          "title": "法规查询",
          "description": "搜索州和联邦法律。"
        },
        "documentLibrary": {
          "title": "文件库",
          "description": "法律表格、模板和指南。"
        },
        "howItWorks": {
          "title": "使用说明",
          "description": "了解OpenDefender的五条路径如何配合以及从哪里开始。"
        },
        "dataSources": {
          "title": "数据来源",
          "description": "我们法律指导的来源以及如何验证。"
        }
      },
      "attorneyTools": {
        "title": "律师工具",
        "description": "持证律师代理客户的资源",
        "attorneyPortal": {
          "title": "律师门户",
          "description": "经验证律师可访问28个刑事和移民案件文件模板。"
        },
        "courtRecords": {
          "title": "法院记录搜索",
          "description": "通过PACER/RECAP搜索联邦法院文件。"
        },
        "forAdvocates": {
          "title": "倡导者资源",
          "description": "为案件工作者、社工和法律倡导者提供的工具。"
        },
        "mitigationBuilder": {
          "title": "减刑陈述构建器",
          "description": "AI辅助工具，帮助构建有说服力的减刑陈述。"
        },
        "intakeChecklist": {
          "title": "入案清单",
          "description": "为倡导者和案件工作者设计的结构化入案问卷。"
        }
      },
      "immigration": {
        "title": "移民",
        "description": "为移民和混合身份家庭提供的权利和资源",
        "overview":         { "title": "移民指南",               "description": "在ICE执法、强制执行和驱逐程序中的权利。" },
        "knowYourRights":   { "title": "了解您的权利（移民）",   "description": "无论公民身份或移民身份如何，您都享有这些权利。" },
        "findAttorney":     { "title": "寻找移民律师",           "description": "在您附近找到移民法律代理。" },
        "findDetained":     { "title": "寻找被拘留人员",         "description": "找到被ICE或联邦移民机构拘留的人。" },
        "afterDeportation": { "title": "驱逐后",                 "description": "为被驱逐令分离的两岸家庭提供帮助。" },
        "workplaceRaids":   { "title": "工作场所突袭",           "description": "如果ICE进入您的工作场所，您的权利。" },
        "raidsToolkit":     { "title": "突袭应对工具包",         "description": "ICE突袭的权利卡和应对指南。" },
        "bondHearings":     { "title": "保释听证会",             "description": "移民保释听证会的运作方式及如何准备。" },
        "dacaTps":          { "title": "DACA与TPS",              "description": "关于童年抵美者暂缓遣返和临时保护身份的信息。" },
        "familyPlanning":   { "title": "家庭规划",               "description": "为混合移民身份家庭应对移民执法提供指导。" }
      },
      "developersPartners": {
        "title": "开发者与合作伙伴",
        "description": "面向组织和开发者的集成工具",
        "apiDocs": {
          "title": "API文档",
          "description": "用于访问法律数据、指控和项目的公共REST API v1。"
        },
        "widgets": {
          "title": "可嵌入组件",
          "description": "将法律搜索和指控查询添加到您自己的网站。"
        }
      }
    }
  },
  "resources": {
    "design": {
      "heading": "寻找法律帮助，从您附近开始。",
      "kind": "您需要哪一类帮助？",
      "zip": "邮政编码",
      "beforeTitle": "找到适合您的支持。",
      "beforeText": "每个机构都有自己的服务区域和受理流程。请联系机构，确认资格要求、受理的事项和服务是否可用。",
      "immigration": "有移民方面的问题？",
      "tools": "实用工具",
      "court": "法院查找器",
      "glossary": "法律术语表",
      "records": "法院记录",
      "diversion": "分流项目",
      "recordRelief": "犯罪记录消除",
      "summarizer": "文件摘要"
    },
    "hero": {
      "title": "法律资源",
      "subtitle": "帮助您了解法律体系的工具和信息",
      "nextStep": "按邮政编码查找帮助"
    },
    "legalAid": {
      "title": "法律援助组织",
      "description": "查找在您社区提供免费或低成本法律援助的非营利性法律机构。"
    },
    "publicDefender": {
      "title": "查找公设辩护人",
      "description": "通过邮政编码搜索您所在地区的公设辩护人办公室，获取联系方式并了解法院指派律师的流程。"
    },
    "courtLocator": {
      "title": "查找当地法院",
      "description": "找到您所在地区的法院，查看地址、电话号码以及前往法院的路线。"
    },
    "courtRecords": {
      "title": "查找法院记录",
      "description": "访问联邦和州法院的公共法庭记录、案件信息及PACER资源。"
    },
    "glossary": {
      "title": "法律词汇表",
      "description": "通过我们全面的法律词汇表了解刑事诉讼中常用的法律术语。"
    },
    "diversionPrograms": {
      "title": "转处计划",
      "description": "了解可能帮助您避免传统起诉和犯罪记录的替代量刑计划。"
    },
    "expungement": {
      "title": "犯罪记录消除",
      "description": "了解您所在州的犯罪记录清除资格要求和申请流程。"
    },
    "documentSummarizer": {
      "title": "文件摘要工具",
      "description": "上传法律文件进行临时处理并获取 AI 摘要。文件文字会按披露发送至 Anthropic。"
    },
    "sections": {
      "legalHelp": {
        "title": "寻找法律帮助",
        "description": "您附近的免费和低成本法律代理"
      },
      "courts": {
        "title": "法院与记录",
        "description": "查找法院位置并搜索公共法庭记录"
      },
      "info": {
        "title": "法律信息",
        "description": "参考指南、词汇表和程序说明"
      },
      "tools": {
        "title": "工具",
        "description": "AI驱动的工具，帮助您理解法律文件"
      }
    },
    "needHelp": {
      "title": "需要个性化指导？",
      "description": "我们的案件指导工具可以帮助您了解您的具体情况，并根据您的指控和管辖区提供量身定制的信息。",
      "cta": "获取案件指导"
    }
  },
  "afterDeportation": {
    "breadcrumb": "被驱逐后",
    "heroTitle": "被驱逐后：家庭帮助",
    "heroTagline": "两方人员的实用步骤",
    "heroSubtitle": "当驱逐令执行时，通常会同时将一个家庭分隔成两种不同的处境。本页面为被驱逐者和留在美国的家庭提供实用信息。",
    "sidebar": {
      "onThisPage": "本页内容",
      "overview": "概述",
      "ifDeported": "如果您被驱逐",
      "first72": "前72小时",
      "grewUpInUs": "如果您在美国长大",
      "documents": "获取文件",
      "money": "接收汇款",
      "familyInUs": "如果家人在美国",
      "contact": "保持联系",
      "financial": "紧急财务援助",
      "children": "子女与学校",
      "legalNext": "后续法律步骤",
      "organizations": "相关机构",
      "faq": "常见问题",
      "quickLinks": "快速链接",
      "immigrationGuidance": "移民指导",
      "lifeFamily": "生活与家庭",
      "findLawyer": "寻找律师"
    },
    "overview": {
      "title": "概述",
      "body": "本页面涵盖驱逐后的实际情况，而非法律程序本身。无论驱逐以何种方式发生，均适用于此页面。面临这种情况的人通常同时面临两个挑战：被驱逐者需要在新地点安置，而留守家庭则面临财务和后勤方面的困扰。"
    },
    "ifDeported": {
      "sectionTitle": "如果您被驱逐",
      "first72": {
        "title": "前72小时",
        "step1Title": "寻找通讯方式",
        "step1Body": "图书馆、教堂、庇护所和移民庇护所（casas del migrante）通常提供免费WiFi。WhatsApp、Signal和Google Voice可通过WiFi进行免费国际通话。",
        "step2Title": "联系最近的美国大使馆或领事馆",
        "step2Body": "他们可以帮助美国公民家庭成员联系到您，如有需要还可为您提供遣返资源。",
        "step3Title": "联系移民庇护所",
        "step3Body": "Casas del Migrante及类似庇护所遍布墨西哥和中美洲大多数主要城市。通常提供紧急住所、食物、定向指导和帮助寻找服务。无需任何移民身份即可使用。",
        "step4Title": "联系Al Otro Lado",
        "step4Body": "如果您被驱逐到墨西哥或中美洲，Al Otro Lado在边境两侧均有工作人员和法律支持。他们专门服务于被驱逐的长期美国居民。"
      },
      "grewUpInUs": {
        "title": "如果您在美国长大",
        "body": "有些人被驱逐到他们成年后只短暂居住或从未居住过的国家。这种情况下，人们通常面临语言障碍、缺乏社会网络以及不熟悉当地体系等挑战。Al Otro Lado等机构专门与被驱逐的长期美国居民合作，可帮助定向指导、语言获取和联系当地服务。美国大使馆有时可以转介口译服务。"
      },
      "documents": {
        "title": "获取文件",
        "item1": "您出生国的出生证明是在该国建立身份的基本文件。民政登记处（西班牙语国家称为registro civil）负责出具经认证的副本。",
        "item2": "如果您有在美国出生的子女，他们的美国出生证明或护照可证明该关系，可能与未来的程序相关。",
        "item3": "对于墨西哥：外交关系部（SRE）可以帮助墨西哥公民获得领事文件，即使他们没有出生证明。",
        "note": "所需文件因国家而异。当地民政登记处或移民庇护所可就具体流程提供建议。"
      },
      "money": {
        "title": "从美国家人处接收汇款",
        "item1": "Western Union、MoneyGram和Remitly都提供国际汇款服务，可在大多数国家的药店、便利店和银行取现。",
        "item2": "Wise（前身为TransferWise）对定期汇款通常收费更低，可直接存入银行账户。",
        "item3": "取现需要政府颁发的身份证件。您的出生证明或任何带有照片和姓名的文件通常可作为开始使用的凭证。",
        "item4": "加密货币和稳定币（如USDC或USDT）被一些处于这种情况的人用于跨境转账，特别是在传统服务覆盖有限的地方。考虑此选项的人通常会审查所使用平台的服务条款。美国和目的地国家对加密货币交易的法律各不相同，这些差异可能会影响转账的处理方式。"
      }
    },
    "familyInUs": {
      "sectionTitle": "如果您的家人在美国",
      "contact": {
        "title": "保持联系",
        "item1": "WhatsApp和Signal都是可通过WiFi使用的免费国际通讯和通话应用。Signal采用端对端加密，意味着消息和通话只有发送方和接收方才能读取。如果您还没有被驱逐者的联系方式，可以请他们一到庇护所或图书馆就通过WiFi联系您。",
        "item2": "Al Otro Lado专门设有驱逐后跨境联系的家庭团聚热线。",
        "item3": "您家人所在目的地国在美国的领事馆有时可以在驱逐后的紧急情况下协助寻找家庭成员。",
        "item4": "Google Voice提供一个免费的美国电话号码，可通过WiFi接听国际电话。如果被驱逐者尚未有当地SIM卡，这非常实用。"
      },
      "financial": {
        "title": "紧急财务援助",
        "item1": "211（拨打电话或发短信）：连接当地紧急财务援助、食物银行、租金帮助和公用事业援助。全美各地均可使用。",
        "item2": "SNAP（食品援助）：混合移民身份家庭中的美国公民子女，即使父母被驱逐后通常仍有资格获得SNAP福利。资格认定基于子女的身份，而非父母的身份。",
        "item3": "大多数县都有紧急租房援助计划。可通过全国低收入住房联盟（nlihc.org）搜索或拨打211。",
        "item4": "当地互助网络和社区基金会通常为危机中的家庭维持快速响应基金。搜索您所在城市名称加上'mutual aid'或'immigrant community fund'通常可找到当地选项。"
      },
      "children": {
        "title": "子女与学校",
        "item1": "在美国出生的子女有权留在美国并继续就读公立学校。学校通常不得询问学生或家长的移民身份。",
        "item2": "如果父母被驱逐后美国出生的子女在美国没有监护人，学校辅导员可以将家庭联系到儿童福利和支持资源。",
        "item3": "选择随被驱逐父母出国的子女通常保留其美国国籍。他们可以随时作为美国公民返回美国。",
        "item4": "如果驱逐后由非父母的人照看美国出生的子女，父母出具的监护书或授权委托书通常对学校入学和医疗决策有帮助。当地法律援助机构可以协助准备这些文件。"
      },
      "legalNext": {
        "title": "可能的后续法律步骤",
        "item1": "一些家庭在驱逐后探索法律选项，这些可能包括重新申请动议、上诉或困难豁免。这些程序通常有严格的时间期限。",
        "item2": "本页面不涵盖这些程序。本网站的案件指南和移民指导页面可以帮助了解这些程序通常涉及的内容。移民律师可以就是否适用于特定情况提供建议。",
        "item3": "移民法律援助：使用immigrationadvocates.org按地点查找免费或低收费的移民律师。"
      }
    },
    "organizations": {
      "title": "相关机构",
      "note": "这不是一份完整的列表。当地资源因城市和目的地国家差异显著。211和当地法律援助机构通常是最快的起点。",
      "alOtroLado": {
        "name": "Al Otro Lado",
        "description": "为墨西哥和中美洲的被驱逐者提供法律服务和支持；跨境家庭团聚"
      },
      "raices": {
        "name": "RAICES",
        "description": "法律代理和家庭团聚服务"
      },
      "nilc": {
        "name": "全国移民法律中心（NILC）",
        "description": "权利须知资源和政策指导"
      },
      "clinic": {
        "name": "CLINIC（天主教合法移民网络）",
        "description": "转介至全美370多家附属移民法律服务提供商"
      },
      "ian": {
        "name": "移民倡导者网络",
        "description": "按地点免费搜索移民法律援助"
      },
      "twoEleven": {
        "name": "211",
        "description": "当地紧急财务援助、食物银行、住房帮助。拨打211或将邮政编码发短信至898-211"
      },
      "nlihc": {
        "name": "NLIHC（全国低收入住房联盟）",
        "description": "按县查找紧急租房援助"
      },
      "vera": {
        "name": "维拉司法研究所",
        "description": "移民拘留和驱逐方面的研究和资源"
      }
    },
    "faq": {
      "title": "常见问题",
      "q1": {
        "question": "我被驱逐后，我在美国出生的子女可以留在美国吗？",
        "answer": "在美国出生的子女无论其父母的移民身份如何，都是美国公民。他们通常有权留在美国、上学并获得他们有资格享有的福利。子女也可以选择随被驱逐的父母去另一个国家。他们保留美国国籍，可以随时作为美国公民返回美国。在美国没有其他监护人的情况下，社会服务机构可以帮助确定选项。"
      },
      "q2": {
        "question": "被驱逐的人在合法返回美国之前是否有等待期？",
        "answer": "被正式驱逐的人通常面临未经政府许可不得返回美国的禁令。该禁令的期限因具体驱逐情况、先前移民历史和其他因素而有所不同。标准驱逐通常为10年，但可能更短或更长。驱逐后未经授权进入美国通常会带来额外后果。移民律师可以解释适用于特定情况的规定。"
      },
      "q3": {
        "question": "被驱逐后，美国的银行账户或财产会怎样？",
        "answer": "驱逐本身不会自动关闭美国银行账户或转移财产所有权。这种情况下的人通常可以继续远程访问其账户。许多美国银行支持国际网上银行和国际汇款。财产（汽车、物品、租约）通常需要在美国的人代为管理。经律师或法律援助机构协助准备的授权委托书通常用于授权受信任的人处理这些事务。"
      },
      "q4": {
        "question": "被驱逐者是否仍能获得他们缴纳的社会保障福利？",
        "answer": "在美国工作期间缴纳过社会保障金的人，根据其具体情况可能有途径获取这些缴款。美国社会保障局与一些国家签有影响福利处理方式的协议。SSA网站（ssa.gov）有国际福利协议信息，法律援助机构可以帮助了解适用于特定案例的内容。"
      },
      "q5": {
        "question": "如果我被驱逐到一个我不会说语言或不认识任何人的国家怎么办？",
        "answer": "这种情况比许多人预期的更为常见，尤其是对于年幼时来到美国的人。Al Otro Lado等机构专门与被驱逐到与其联系有限的国家的长期美国居民合作。墨西哥和中美洲的移民庇护所（Casas del Migrante及类似机构）定期为这种情况下的人提供服务，可提供定向指导、语言支持转介和当地服务联系。目的地国的美国大使馆或领事馆有时也可提供口译服务的转介。"
      },
      "q6": {
        "question": "如何获取我的驱逐令副本？",
        "answer": "驱逐令通常由移民法官签发，有时也直接由移民执法机构签发。经历过移民法庭程序的人通常在当时收到了文件。可以通过移民法庭或律师申请副本。移民审查执行办公室（EOIR）管理移民法庭记录。移民律师或法律援助机构可以协助获取文件。"
      },
      "q7": {
        "question": "美国公民配偶或子女能否为被驱逐者申请合法返回美国？",
        "answer": "美国公民可以为配偶提交亲属申请；为父母申请时，该公民须年满21岁。亲属申请获批本身并不授予签证、返回美国的许可或免除不准入境事由。身在美国境外的人一般通过领事程序申请；身份调整则是符合条件且身在美国境内的人使用的另一种程序。先前遣返、非法居留及其他情况可能构成各自独立的障碍。遣返后重新申请入境的许可和任何所需豁免有不同的资格要求；两者都不是自动获准，也并非适用于所有情况。可用程序及所需时间取决于个人记录。"
      }
    }
  },
  "screener": {
    "review": {
      "sealing": "此案可能适用自动封存",
      "acquittalResult": "根据纽约州 CPL 160.50，所有指控均获无罪判决属于有利结案结果。请向法院书记员确认最终记录和封存状态。",
      "waitTitle": "CPL 160.59 申请的等待期尚未届满",
      "offense": "记录上列明的大麻相关罪名是什么？",
      "possession": "持有",
      "sale": "出售或分销",
      "other": "其他罪名",
      "pendingCheck": "案件仍在审理中。考虑要求撤诉或无罪判决的途径前，请核实最终结果。",
      "closedCheck": "案件结果有助于判断未定罪记录的救济途径。适用程序取决于法院命令、具体指控和州规则。",
      "unknownResult": "本次筛查无法确定您的记录是否符合条件。",
      "nyWait": "根据您的回答，CPL 160.59 规定的十年期限尚未届满。其他途径的规则不同。",
      "nyCheck": "仅经过十年无法确定资格。请查阅法院指南中的犯罪记录、排除的罪名和其他条件。",
      "check": "需要结合州规则和法院记录核对适用的程序、等待期及监管情况。",
      "dispositionCheck": "请核对法院记录中的具体罪名和最终结果。仅有逮捕或大麻相关指控无法确定资格。",
      "stateSource": "{{state}} 法院资源",
      "automaticSource": "州政府关于自动清除记录的信息",
      "outcome": "案件结果如何？",
      "nyTiming": "对于纽约州 CPL 160.59 申请，自最近一次定罪或获释（以较晚者为准）是否已过十年？",
      "noTiming": "起算事件取决于救济途径。本筛查没有经核实的适用等待期。",
      "unknown": "我不确定",
      "short": "不足十年",
      "long": "十年或以上",
      "dismissed": "案件被撤销或未提出指控",
      "acquitted": "本案所有指控均获无罪判决",
      "pending": "案件仍在审理中",
      "convicted": "定罪"
    },
    "title": "记录清除资格评估",
    "subtitle": "回答四个问题，了解您的记录是否符合清除、封存或自动清除的条件。此工具仅提供一般信息，不是法律建议。",
    "backToReputation": "返回声誉和记录支持",
    "stepIndicator": "第 {{current}} 步，共 {{total}} 步",
    "back": "返回",
    "next": "下一步",
    "seeResult": "查看结果",
    "startOver": "重新开始",
    "step1": {
      "question": "您在哪个州？",
      "hint": "资格规则因州而异。选择创建记录的州。",
      "placeholder": "请选择一个州..."
    },
    "step2": {
      "question": "您想清除哪种类型的记录？",
      "options": {
        "arrest": "未导致定罪的逮捕（指控撤销、驳回或无罪释放）",
        "misdemeanor": "轻罪定罪",
        "felony": "重罪定罪",
        "marijuana": "毒品犯罪（特指大麻或大麻素）"
      }
    },
    "step3": {
      "question": "这件事发生在多久以前？",
      "hint": "大多数州在您申请之前需要等待一段时间。",
      "options": {
        "lt1": "不到1年前",
        "1to3": "1到3年前",
        "3to7": "3到7年前",
        "gt7": "7年以上前"
      }
    },
    "step4": {
      "question": "您是否完成了判决的所有部分？",
      "hint": "这包括缓刑、假释、罚款和赔偿。",
      "options": {
        "complete": "是的，一切都已完成",
        "fines": "基本完成，但仍有一些罚款或费用未缴清",
        "probation": "没有，我仍在缓刑或假释中"
      }
    },
    "results": {
      "A": {
        "title": "可能适用自动清除",
        "message": "根据您的回答，您的州可能会自动清除此记录，无需您提交任何文件。这意味着政府启动了这一程序。请查看下方链接，确认您是否符合条件，以及该程序是否已经为您的记录启动。"
      },
      "B": {
        "title": "可能可以申请清除记录",
        "message": "根据您的回答，您可能有资格申请清除记录或封存记录。申请意味着您向法院提交文件。许多法律援助机构为这一过程提供免费帮助。"
      },
      "C": {
        "title": "您可能需要等待更长时间",
        "message": "根据您的回答，您目前可能还不符合条件。资格通常取决于完成判决并等待所需时间。记录您的资格日期。当您准备好时，免费法律援助机构可以提供帮助。"
      },
      "D": {
        "title": "途径有限或不存在",
        "message": "在许多州，此类犯罪的清除记录途径有限。一些州根本不允许清除暴力重罪记录。法律援助机构可以审查您的具体情况。"
      }
    },
    "resources": {
      "title": "有用链接",
      "clearMyRecord": "Code for America：清除我的记录",
      "cleanSlate": "清白记录倡议：州级追踪",
      "lawHelp": "LawHelp.org：按州免费法律援助"
    },
    "autoClearance": {
      "heading": "{{state}}的自动清除",
      "legislationLabel": "立法依据：",
      "offenseTypesLabel": "适用范围：",
      "waitingPeriodLabel": "等待期：",
      "linkLabel": "了解更多"
    },
    "stateInfo": {
      "heading": "关于{{state}}的记录清除",
      "exclusionsLabel": "通常被排除的罪行",
      "moreExclusions": "还有{{count}}项",
      "sourcesLabel": "法律依据",
      "noDataNote": "我们的数据库中尚无{{state}}的详细州级规则。以上一般指导仍然适用——当地法律援助机构可以为您确认具体细节。"
    },
    "disclaimer": "此评估工具仅提供一般信息，不是法律建议。结果取决于您的具体记录和州法律。请联系法律援助机构进行全面审查。"
  },
  "pdIntakeForm": {
    "sectionIndex": "表格内容 · 共七节",
    "badge": "可打印表格",
    "title": "公设辩护人入档表格",
    "formTitle": "公设辩护人入档表格",
    "intro": "打印此表格并带到与公设辩护人的第一次会面。它帮助您的律师快速了解您的情况。手写填写。除您的律师外，不要与任何人分享。",
    "privacyNote": "不要在共享或公共电脑上填写此表格。打印后在纸上填写。",
    "printButton": "打印此表格",
    "backToCourtLogistics": "返回法院后勤支持",
    "printIntro": "手写填写。带到与公设辩护人的第一次会面。除您的律师外，不要与任何人分享。",
    "formFooter": "除非与您的律师共同审查，否则此表格不受律师-当事人特权保护。不要与您的公设辩护人以外的任何人分享。",
    "options": {
      "yes": "是",
      "no": "否",
      "preferNotSay": "不愿透露",
      "rent": "租房",
      "own": "自有",
      "stayingWith": "与家人或朋友同住",
      "shelter": "庇护所",
      "other": "其他",
      "stable": "稳定",
      "atRisk": "有风险",
      "noHousing": "目前无住所",
      "completed": "已完成",
      "currentlyOn": "目前仍在"
    },
    "sections": {
      "personal": {
        "title": "个人信息",
        "fullName": "完整法定姓名",
        "preferredName": "首选姓名（如不同）",
        "dob": "出生日期",
        "address": "当前地址",
        "phone": "电话号码（最佳联系方式）",
        "email": "电子邮件地址",
        "language": "首选语言"
      },
      "support": {
        "title": "您的支持系统",
        "emergencyContact": "紧急联系人姓名",
        "emergencyPhone": "紧急联系人电话",
        "hasDependents": "您有子女或受抚养人吗？",
        "howManyDependents": "如果有，有多少？",
        "employed": "您目前有工作吗？",
        "employerName": "雇主名称和地址（可选）",
        "employerAddress": "雇主城市/州",
        "student": "您是学生吗？",
        "veteran": "您是军人老兵吗？"
      },
      "housing": {
        "title": "住房",
        "situation": "当前住房情况",
        "stability": "您目前的住房有多稳定？"
      },
      "financial": {
        "title": "财务信息",
        "monthlyIncome": "大约月收入",
        "outstandingDebts": "您有以前案件未清偿的债务或罚款吗？",
        "healthInsurance": "您有医疗保险吗？",
        "insuranceType": "如果有，是什么类型的保险？"
      },
      "legalHistory": {
        "title": "以往法律历史（一般情况，非当前案件）",
        "note": "本节询问您的一般背景，而不是当前案件的事实。",
        "everArrested": "您以前曾被逮捕过吗？",
        "everConvicted": "您曾被定罪吗？",
        "probationParole": "您曾处于缓刑或假释状态吗？",
        "expunged": "您曾有记录被清除或封存吗？"
      },
      "immigration": {
        "title": "移民（可选，如相关请勾选）",
        "note": "您不必回答这些问题。这些信息可能与您的案件处理方式有关。",
        "usCitizen": "您是美国公民吗？",
        "concerns": "您是否有与案件相关的移民方面的担忧？"
      },
      "additional": {
        "title": "附加信息",
        "anythingElse": "您的律师是否需要了解有关您的背景或情况的其他任何信息？",
        "medications": "列出您目前正在服用的、律师应了解的任何药物（用于出庭、羁押等）："
      }
    }
  },
  "bailPrep": {
    "design": {
      "start": "从清单开始",
      "choose": "选择一封信",
      "copyManually": "已选中文本。请使用设备的复制功能。",
      "checklist": "保释听证准备清单"
    },
    "breadcrumb": "保释准备",
    "heroTagline": "审前释放倡导工具包",
    "heroTitle": "为您的保释听证做准备",
    "heroSubtitle": "您在保释听证前数小时内整理的信息可能会影响某人是否获释。本指南介绍需要收集什么以及如何呈现。",
    "sidebar": {
      "onThisPage": "本页内容",
      "quickLinks": "快速链接",
      "overview": "为什么重要",
      "whatJudgesConsider": "法官权衡的因素",
      "documentation": "需要收集的材料",
      "templates": "信函模板",
      "releaseTypes": "释放类型",
      "bailHelp": "保释援助",
      "printChecklist": "打印清单",
      "first24Hours": "逮捕后24小时指南",
      "courtLogistics": "法院后勤",
      "friendsFamily": "朋友和家人指南"
    },
    "overview": {
      "title": "为什么重要",
      "body1": "在审判前被羁押会产生真实的后果，即使在任何判决之前也是如此。审判前无法出狱的人更有可能失去工作、失去住房，并面临子女监护权的中断。这被称为审前羁押，每年影响数以万计的人。",
      "body2": "保释听证通常在逮捕后24至48小时内举行。法官在决定是否释放某人以及释放条件时会考虑几个因素。准备好有组织的信息可以影响这些因素的呈现方式。",
      "attorneyNote": "律师或公设辩护人可以在保释听证中进行辩论。如果有律师可用，应由他们主导。本指南帮助您以有组织的信息支持这一过程。"
    },
    "whatJudgesConsider": {
      "title": "法官通常考虑的因素",
      "factors": {
        "communityTies": {
          "title": "社区联系",
          "body": "当事人在该地区居住的时间。家庭成员、子女和在此的稳定地址都表明当事人有留下来的理由和返回法庭的理由。"
        },
        "employment": {
          "title": "就业状况",
          "body": "当事人是否有工作、工作多长时间以及是否预期回去工作。法院通常将稳定就业视为稳定性和社区联系的标志。"
        },
        "housing": {
          "title": "住房稳定性",
          "body": "在社区中拥有稳定、固定的地址。拥有房屋或持有长期租约被视为正面因素。"
        },
        "supportNetwork": {
          "title": "支持网络",
          "body": "愿意出席听证会或为当事人作证的家庭成员、朋友、雇主或社区成员。他们在法庭上的出现通常具有重要分量。"
        },
        "courtAppearances": {
          "title": "过往出庭记录",
          "body": "当事人过去是否缺席法庭日期。良好的出庭记录是法官决定中最重要的因素之一。"
        },
        "chargesNature": {
          "title": "指控性质",
          "body": "指控的类型和严重程度是法官评估的一部分。这是律师处理的事情。上述因素是被告和家属的准备工作最能发挥作用的地方。"
        }
      }
    },
    "documentation": {
      "title": "需要收集的材料",
      "intro": "以下清单涵盖法院通常审查的信息。在听证会前尽可能多地收集这些信息，有助于律师为释放提出最有力的案件。",
      "employment": {
        "title": "就业",
        "items": [
          "雇主名称和主要电话号码",
          "主管姓名和直接联系电话",
          "职位名称和入职日期（受雇时长）",
          "雇主是否可以在被要求时通过电话确认就业情况",
          "一封雇主信函（见下方模板）"
        ]
      },
      "housing": {
        "title": "住房",
        "items": [
          "当前地址及居住时间",
          "显示地址的租约、按揭账单或水电账单",
          "房东姓名和电话号码",
          "居住在同一地址的家庭成员姓名"
        ]
      },
      "communityTies": {
        "title": "社区联系",
        "items": [
          "当事人在本市或本县居住的时间",
          "该地区直系亲属的姓名和关系",
          "子女的姓名、年龄和就读学校（如适用）",
          "在该地区的任何社区组织、宗教社区或定期活动"
        ]
      },
      "supportNetwork": {
        "title": "支持网络",
        "items": [
          "可以出席保释听证会的人员姓名（出席很重要）",
          "愿意撰写品格证明信的人员姓名",
          "愿意在设定保释金时担任共同签署人或担保人的人"
        ]
      }
    },
    "templates": {
      "title": "信函模板",
      "personalizeNote": "这些是起点。请个性化细节。来自熟悉当事人的人、用自己的话写的信，比通用模板更有效。",
      "copyButton": "复制",
      "copied": "已复制",
      "printButton": "打印",
      "printNote": "这是一个起点。在提交法院之前请个性化细节。",
      "employer": {
        "label": "雇主支持信",
        "body": "[日期]\n\n致：法院\n关于：[员工全名]\n\n我写信确认[员工全名]自[入职日期]起以[职位名称]身份在[公司名称]任职。[他/她/他们][全职/兼职]工作，预期将返回工作岗位。\n\n[他/她/他们]是我们团队的可靠成员。我们准备继续[他/她/他们]的工作并支持[他/她/他们]回归工作。\n\n如有任何问题，请随时通过以下电话联系我。\n\n此致，\n[您的姓名]\n[职称]\n[公司名称]\n[电话号码]\n[电子邮件地址]"
      },
      "character": {
        "label": "品格证明信",
        "body": "[日期]\n\n致：法院\n关于：[被告全名]\n\n我叫[您的姓名]。我认识[全名][年数]年，以[关系：邻居、同会众、家庭朋友等]身份。\n\n[全名]在这个社区生活了[X年]。[他/她/他们][描述联系：孩子在X学校就读/是X组织的成员/是这个社区的稳定一员]。\n\n我相信[他/她/他们]将出席所有预定的法庭日期。[他/她/他们]在这里有深深在意的家人和责任。\n\n如果法院有任何问题，可以通过[电话号码]联系我。\n\n谨上，\n[您的姓名]\n[地址]\n[电话号码]"
      },
      "family": {
        "label": "家庭支持声明（供家庭成员提交）",
        "body": "[日期]\n\n致：法院\n关于：[被告全名]\n\n我叫[您的姓名]。我是[全名]的[关系：配偶、父母、兄弟姐妹、伴侣]。\n\n[全名]在这个地区生活了[X年]，与[我/我们的家人]住在[地址]。[他/她/他们]负责[描述家庭职责：照顾我们的孩子/支持家庭]。\n\n我们的家人将确保[他/她/他们]出席每一次法庭日期。我今天出席法庭，可以回答任何问题。\n\n谨上，\n[您的姓名]\n[与被告的关系]\n[地址]\n[电话号码]"
      }
    },
    "releaseTypes": {
      "title": "释放类型",
      "types": {
        "ror": {
          "title": "自认释放（ROR）",
          "body": "当事人无需支付任何费用即可获释。他们签署承诺出席所有法庭日期的保证书。当法官确信当事人与社区有强烈联系且有出庭记录时，会批准自认释放。"
        },
        "unsecured": {
          "title": "无担保保释金",
          "body": "不需要预先支付费用。如果当事人缺席法庭日期，则需支付全额保释金。这类似于由财务义务支持的签名承诺。"
        },
        "cash": {
          "title": "现金保释",
          "body": "向法院缴纳特定金额。该款项保留至案件结束，如果当事人出席所有听证会，则退还款项。"
        },
        "bond": {
          "title": "保释保证金（担保保证金）",
          "body": "持牌保释代理人向法院支付全额保释金。当事人向代理人支付不可退还的费用，通常为总保释金额的10%。代理人负责确保当事人出庭。"
        },
        "conditional": {
          "title": "附条件释放",
          "body": "在特定要求下获释，例如定期向审前服务官员报到、电子监控、出行限制或避免与特定人员接触。"
        }
      }
    },
    "bailHelp": {
      "title": "保释援助",
      "resources": {
        "bailProject": {
          "name": "保释项目",
          "description": "在18个或更多城市运营。提供免费保释资金和法庭提醒。请访问bailproject.org查找当地分支机构。"
        },
        "nationalBailFund": {
          "name": "全国保释基金网络",
          "description": "全美本地保释基金目录。通过社区正义交流所的保释基金目录按地点搜索。"
        },
        "legalAid": {
          "name": "法律援助",
          "description": "许多法律援助机构为无力支付律师费用的人处理保释听证。使用查找法律援助页面查找您附近的机构。"
        },
        "publicDefender": {
          "name": "公设辩护人",
          "description": "公设辩护人可以在正式起诉时进行保释辩论。如果您没有律师，请立即申请一位。"
        }
      }
    },
    "printChecklist": {
      "title": "打印清单",
      "intro": "使用此按钮打印文档清单。将打印的副本带到保释听证会，确保不遗漏任何内容。",
      "button": "打印清单",
      "disclaimer": "此清单仅提供一般教育信息，不构成法律建议，也不受保密特权保护。内容可能不完整或已过时；请向律师核实重要细节并查阅现行官方来源。opendefender.ai/disclaimers"
    }
  },
  "disclaimers": {
    "reader": {"contents": "本页内容 · {{count}} 个类别", "index": "法律声明目录", "sources": "数据来源"},
    "hero": {
      "title": "法律声明与免责条款",
      "subtitle": "关于使用 OpenDefender 的重要信息",
      "lastUpdated": "最后更新：2026年8月"
    },
    "notLegalAdvice": {
      "title": "非法律建议",
      "body": "OpenDefender 提供一般性信息和实用资源——这不是法律建议，也不建立律师-当事人关系。本平台的大部分内容涵盖实用支持：了解正在发生的事情、知晓您的权利、寻找资源，以及处理法律案件带来的生活影响。如需针对您具体法律情况的建议，请咨询有资质的律师。"
    },
    "aiDisclosure": {
      "title": "人工智能技术披露",
      "p1": "明确标注为 AI 辅助的功能使用 Anthropic Claude Sonnet 4.6，包括案件路线图与聊天指导、减轻情节叙述润色、文件摘要，以及律师文件生成与摘要。",
      "p2": "案件路线图包含规则模式，并可在 AI 不可用时使用该模式。规则模式不会向 Anthropic 发送路线图输入。大多数其他 AI 辅助功能在 Anthropic 不可用时会显示错误。",
      "p3": "静态权利、支持、筛查和资源页面不会在请求时用 AI 生成文字。其内容来自公共法律来源以及精选或有时经过综合的数据集，仍可能不完整、属于估算、已过时、翻译有误或不正确。",
      "p4": "案件、反馈及相关同意记录通常会在约六小时后从服务器内存中过期，服务重启时可能会更早清除。我们在共享数据库中使用临时编码标识符，协调各服务器删除记录。这些标识符不含案情。部分同意记录、审计和安全相关的元数据可能保留在内存中，直到服务重启。运行日志和服务提供商的记录适用各自的保留期限。",
      "p5": "AI 生成文字不能替代持牌律师建议，也无法针对每项事实定制。AI 可能遗漏信息、出错或给出过时引证。请向律师和最新官方来源核实重要细节、截止日期和引证。",
      "p6_pre": "在进行 AI 处理前，我们会尝试遮盖常见身份信息。姓名、案号和其他可识别个人身份的细节仍可能保留。请避免提供不必要的个人信息。请参阅我们的",
      "p6_post": "。"
    },
    "screeningTools": {
      "title": "筛查与资格评估工具",
      "p1": "记录清除资格评估通过决策树在您的浏览器中处理回答，无需使用人工智能。",
      "p2": "附带后果筛查工具也在您的浏览器中处理回答，无需使用人工智能。它会提示住房、就业、移民、子女监护等方面可能受到的影响。",
      "p3": "入案清单可供律师和援助人员在浏览器中填写并生成 .docx 文件。下载的文件会保留在设备上。",
      "browserRequests": "这三项工具不会将您的回答发送到我们的服务器。加载页面时，浏览器仍会发送常规网站请求。",
      "p4": "减轻情节备忘录生成器的核心表单和本地 .docx 导出在浏览器中运行。可选 AI 润色会通过我们的服务器将已填写字段发送至 Anthropic Claude。OpenDefender 不会将请求写入永久备忘录数据库，但会进行标准运营处理，Anthropic 通常会在 30 天内删除 API 数据，但出于安全或法律要求可能会保留更久。",
      "p5": "案底错误识别指南和 FCRA 权利信息仅供参考。它们描述一般流程和权利。请直接向相关机构——联邦调查局、您所在州的刑事记录库或背景调查公司——核实所有争议程序和截止日期。"
    },
    "publicApi": {
      "title": "公共 API",
      "intro": "OpenDefender 在 /api/v1/ 提供免费的只读公共 API，允许第三方开发者和法律援助组织将我们的法律参考数据——指控、法规、转处计划和术语表——嵌入到他们自己的工具和网站中。",
      "item1": "公共 API 提供对参考数据的只读访问。请求中可能包含搜索词和 IP 地址等技术信息。",
      "item2": "AI 驱动的指导不通过公共 API 提供——需要直接使用本网站",
      "item3": "通过 API 返回的数据是一般性法律参考信息——不是法律建议，也不建立律师-当事人关系",
      "item4": "嵌入我们数据或组件的第三方有责任在其自己的应用程序中包含适当的免责声明",
      "item5": "适用速率限制（每个 IP 每分钟 60 次请求）以确保公平访问",
      "footer": "适用于本网站的\"仅供一般信息参考\"限制同样适用于通过 API 访问的任何数据。OpenDefender 对第三方如何呈现或使用通过公共 API 获取的数据不承担责任。"
    },
    "attorneyTools": {
      "title": "律师工具",
      "intro": "我们的文件生成工具为持牌律师提供法律文件草稿。",
      "item1": "所有生成的文件仅为草稿——律师在提交前须自行负责审查和核实准确性",
      "item2": "我们不收集或存储律师资格证书，也不核实律师会员资格",
      "item3": "生成的文件依赖于特定司法管辖区的模板和可能包含错误或已过时的第三方法律数据"
    },
    "aboutProject": {
      "title": "关于本项目",
      "p1": "OpenDefender 是一个免费资源，面向在美国刑事司法和移民系统中寻求帮助的人，以及应对这些系统所带来的实际生活困扰的人。它提供一般性权利信息、早期倡导指导，以及涵盖住房、就业、财务、家庭、心理健康、移民和犯罪记录清除的实用支持资源。这不是法律服务，也不提供法律建议。",
      "p2": "您可以按照下方许可条款的说明分享、改编这些资源或在此基础上继续创作。"
    },
    "noGuarantees": {
      "title": "无保证",
      "body": "我们尽力提供准确和有用的信息，但有时可能存在错误或过时的信息。我们无法保证此处的所有内容都是完美或最新的。"
    },
    "updatesAvailability": {
      "title": "更新与可用性",
      "body": "我们努力保持 OpenDefender 正常运行，但它可能并不总是保持更新或可用。情况可能会在不另行通知的情况下发生变化。"
    },
    "limitationOfLiability": {
      "title": "责任限制",
      "body": "您使用 OpenDefender 需自担风险。如果出现任何意外情况，或您因使用本网站而遭受任何其他问题或损失，我们概不负责。"
    },
    "immigrationGuidance": {
      "title": "移民指导",
      "intro": "我们的移民资源——包括了解您的权利材料、红卡和项目信息——仅供一般信息参考，不构成任何形式的法律意见。",
      "item1": "移民法律频繁变化，我们的信息可能无法反映最新政策",
      "item2": "这些材料不是法律建议，也不能替代向有资质的移民律师进行咨询"
    },
    "multilingualContent": {
      "title": "翻译与多语言内容",
      "intro": "我们提供英语、西班牙语和简体中文内容，以使信息和资源更易获取。",
      "item1": "翻译可能无法完全传达每个术语的精确法律含义——英文版本具有权威性",
      "item2": "如果您需要使用英语以外的语言获得法律指导，我们建议您咨询双语律师"
    },
    "documentSummarizer": {
      "title": "文件摘要工具",
      "intro": "我们的文件摘要工具使用 AI 为您上传的法律文件创建简洁摘要。",
      "item1": "摘要由 AI 生成，可能会遗漏重要细节——它们不能替代阅读完整文件",
      "item2": "在根据摘要做出任何决定之前，请务必与律师一起审查原始文件"
    },
    "courtRecords": {
      "title": "法院记录与判例法",
      "intro": "我们从 CourtListener、RECAP Archive 和 PACER 等第三方来源获取法院记录和判例法。",
      "item1": "这些来源的记录可能不完整、有延迟或包含错误",
      "item2": "如需官方信息，请始终直接向相关法院书记处核实法院记录"
    },
    "legalDataSources": {
      "title": "法律数据来源",
      "intro": "本平台上的法规引用、判例法和条例参考均来自多个经过认可的权威数据来源。",
      "openlaws": "覆盖全美50个州、哥伦比亚特区、波多黎各及联邦法律的实时法规文本。",
      "govinfo": "来自美国政府出版局的联邦刑事法规（美国法典第18编）。",
      "courtlistener": "来自自由法律项目的联邦和州判例法及法院文件。",
      "locusDesc": "用于本地条例指控（游荡、非法侵入、扰乱秩序及类似在市或县法典下通常起诉的罪行）的市和县条例文本。引用：",
      "locusDataset": "数据集",
      "locusLicensed": "许可证：",
      "bjs": "用于结果数据的全国犯罪统计数据。",
      "legiscan": "用于监控法规变化的法案追踪。",
      "footer": "法规和条例文本可能已过时。在将其用于法律决策之前，请务必直接向官方来源核实引用。"
    },
    "thirdPartyTools": {
      "title": "关于第三方工具",
      "bodyPre": "平台的某些部分需要借助其他公司的服务才能正常运行，相关服务详情及其隐私政策请查阅我们的",
      "bodyLink": "隐私政策",
      "bodyPost": "页面了解这些服务及其隐私政策。"
    },
    "openSourceLicensing": {
      "title": "开源许可",
      "intro": "OpenDefender 采用双重许可结构，以最大化代码复用和司法公正的覆盖：",
      "codeLicenseLabel": "代码（MIT 许可证）：",
      "codeLicenseBody": "您可以使用、修改和分发 OpenDefender 自有的代码。所有软件副本或软件的实质性部分均须保留版权声明和许可声明。",
      "contentLicenseLabel": "内容（CC0 公共领域）：",
      "contentLicenseBody": "对于非代码内容，我们通过 CC0 将我们有权放弃的所有权利贡献给公共领域。第三方的权利和许可条款仍然适用，包括我们引用、翻译或改编的材料。LOCUS-v1 条例数据采用 CC BY-NC 4.0 许可，仅限署名后用于非商业用途。来源和署名详见",
      "creditEnd": "。",
      "githubPre": "公共代码库可在",
      "githubLink": "GitHub 上查看",
      "githubPost": "。"
    },
    "trademark": {
      "title": "商标声明",
      "body": "CC0 不涵盖 OpenDefender 的名称和标志。请勿以暗示存在官方关联或认可的方式使用这些商标。"
    },
    "noEndorsement": {
      "title": "无背书声明",
      "body": "使用或分享 OpenDefender 的内容或代码并不意味着我们认可您的项目、组织或法律立场。请不要暗示或声称 OpenDefender 支持您正在从事的任何事情。"
    },
    "acknowledgement": {
      "label": "确认知晓声明：",
      "body": "使用本网站即表示您确认了解这些免责声明，并理解本平台的开源性质及其局限性。"
    }
  },
  "courtDateGuide": {
    "design": {
      "heading": "记住",
      "accent": "您的开庭日期。",
      "navigation": "指南章节",
      "confirm": "确认开庭信息",
      "reminders": "设置提醒",
      "transport": "安排交通",
      "day": "查看出庭清单",
      "missed": "已经错过开庭日期？",
      "week": "提前一周",
      "days": "提前两天",
      "morning": "开庭当天早上"
    },
    "badge": "实用指南",
    "title": "法庭日期指南：如何追踪并不错过您的法庭日期",
    "subtitle": "错过法庭日期通常会导致签发逮捕令。本指南介绍如何确认您的日期、设置提醒、寻找交通工具，以及如果您已经错过日期该怎么做。",
    "backToCourtLogistics": "返回法院后勤支持",
    "relatedTitle": "相关资源",
    "relatedLinks": {
      "courtLogistics": "法院后勤支持",
      "transportation": "交通帮助",
      "intakeForm": "公设辩护人入档表格"
    },
    "sections": {
      "whyMatters": {
        "title": "为什么这很重要",
        "body": "研究表明，错过法庭日期通常是一个后勤问题，而不是故意的选择。交通障碍、工作时间表、托儿和简单的遗忘是人们错过法庭的常见原因。简单、重复的提醒可以产生很大的不同。法院通常不区分故意错过的日期和意外错过的日期。",
        "warrantNote": "错过法庭日期通常会导致签发逮捕令。与律师一起迅速采取行动，几乎总是比等待更好。"
      },
      "confirmWriting": {
        "title": "以书面形式确认您的法庭日期",
        "intro": "不要仅仅依靠记忆。通过尽可能多的这些步骤以书面形式确认您的法庭日期。",
        "step1": "要求您的律师或公设辩护人提供所有预定日期的书面副本。",
        "step2": "向法院书记处索取法院案件日历副本。",
        "step3": "查看您所在州的在线法院门户。大多数州都有公开案件查询系统。搜索您的州名加上'court case lookup'来找到它。",
        "step4": "将日期、时间、法庭号和法官姓名写在纸上，保存在安全的地方。",
        "saveTitle": "保存这些详细信息",
        "saveItems": {
          "caseNumber": "您的完整案件编号",
          "courtroom": "法庭编号或位置",
          "judgeName": "法官姓名",
          "time": "日期和确切时间"
        }
      },
      "reminders": {
        "title": "设置多重提醒",
        "intro": "一个提醒是不够的。使用多个系统，这样如果一个失败，其他的会捕捉到。",
        "tip1": "在法庭日期前一周、前两天和当天早上设置手机日历提醒。",
        "tip2": "请生活中的可信赖的人在日期临近时提醒您。",
        "tip3": "将日期写在您每天都能看到的实体日历或纸张上。",
        "tip4": "如果您有缓刑或假释官员，他们也可能发送提醒。直接询问他们。"
      },
      "thirdParty": {
        "title": "第三方提醒服务",
        "bailProject": {
          "name": "保释项目（bailproject.org）",
          "description": "保释项目在18个或更多城市运营，为客户提供法庭日期提醒和交通援助。查看他们的网站，了解您附近的本地分支机构。"
        },
        "courtPortals": {
          "name": "州法院提醒计划",
          "description": "许多州法院系统通过其案件管理门户提供自愿加入的短信提醒计划。搜索您的州名加上'court case lookup'，找到您所在州的门户，并检查是否有提醒注册选项。"
        },
        "pdOffice": {
          "name": "您的公设辩护人办公室",
          "description": "在第一次会面时询问办公室是否发送预约提醒。许多公设辩护人办公室确实通过电话、短信或信件发送提醒。"
        }
      },
      "transportation": {
        "title": "如果您需要交通",
        "bailProject": "保释项目还为其运营城市的客户提供免费法庭接送服务。",
        "twoEleven": "拨打2-1-1或将您的邮政编码发送到898-211，以查找当地交通援助计划。",
        "pdOffice": "询问您的公设辩护人是否有法院班车计划。某些县在听证日免费提供前往法院的交通服务。"
      },
      "missed": {
        "title": "如果您已经错过了一个日期该怎么办",
        "warning": "当有人错过法庭日期时，通常会签发逮捕令。不要忽视它。立即联系您的律师。",
        "step1": "立即联系您的律师。不要等待看看会发生什么。",
        "step2": "在许多情况下，律师可以提出动议撤销逮捕令并重新安排法庭日期。",
        "step3": "与律师一起自愿投案通常比以后被逮捕令逮捕有更好的结果。",
        "step4": "收集任何可以解释您为什么错过日期的文件，例如医疗记录或工作时间表。您的律师可能可以使用这些文件。",
        "disclaimer": "结果因司法管辖区和法官而异。这是一般信息。请联系法律援助机构或您的律师，就您的具体情况获取指导。"
      },
      "dayOf": {
        "title": "法庭当天",
        "intro": "准备很重要。以下是出庭当天的清单。",
        "item1": "至少提前30分钟到达。法院安检队伍可能很慢。",
        "item2": "带上您的照片身份证明。",
        "item3": "带上您收到的任何有关案件的文件。",
        "item4": "着装适当。建议商务休闲或更正式的着装。",
        "item5": "进入法庭前将手机调为静音。",
        "item6": "告诉您的律师自上次会面以来您的情况发生了哪些变化。"
      }
    }
  },
  "warrants": {
    "hero": {
      "title": "搜查令、逮捕令与您的权利",
      "subtitle": "警方需要什么才能进入您的住所、搜查您的财物或逮捕您——无论他们是否持有搜查令或逮捕令，您都可以采取哪些行动"
    },
    "breadcrumb": {
      "home": "首页",
      "knowYourRights": "了解您的权利",
      "current": "搜查令、逮捕令与您的权利"
    },
    "sidebar": {
      "onThisPage": "本页内容",
      "related": "相关内容"
    },
    "ifNowBadge": "如果此刻正在发生",
    "sections": {
      "atTheDoor": { "label": "警员在您门口", "shortLabel": "警员在门口" },
      "whatIsWarrant": { "label": "什么是搜查令/逮捕令？", "shortLabel": "什么是令状？" },
      "searchWarrants": { "label": "搜查令", "shortLabel": "搜查令" },
      "arrestWarrants": { "label": "逮捕令", "shortLabel": "逮捕令" },
      "noWarrantNeeded": { "label": "何时不需要令状", "shortLabel": "无需令状的情况" },
      "iceWarrants": { "label": "ICE令状 vs. 法院令状", "shortLabel": "ICE令状" },
      "documentedConcerns": { "label": "已记录的问题", "shortLabel": "已记录的问题" },
      "whatToDo": { "label": "该怎么做", "shortLabel": "该怎么做" }
    },
    "quickLinks": {
      "iceEncounter": "ICE遭遇时的权利",
      "raidsToolkit": "突击检查应对工具包",
      "first24Hours": "被捕后的最初24小时",
      "rightToCounsel": "获得律师的权利",
      "searchSeizure": "搜查与扣押权利"
    },
    "atTheDoor": {
      "alertBold": "您不必开门。",
      "alertRest": "可以隔着门说话，并在做任何事之前要求查看任何令状。",
      "steps": [
        "开门可能被视为同意警方进入。您可以隔着门或窗户说话。",
        "询问：\"你们有搜查令/逮捕令吗？\" 您有权提出这个问题。",
        "如果对方说有：您无需开门即可查看——例如，可以要求对方将令状从门缝下塞入。在发生任何其他事情之前先阅读令状。",
        "检查文件：查看是否有法官签名以及您的地址。如果签署人是移民官员而非法官，则该文件不能在未经您同意的情况下授权进入您的住所。",
        "如果是有效的司法令状：警员可以进入。如果您想行使保持沉默的权利，请明确说明——例如：\"我在行使我保持沉默的权利。\" 请尽快联系您的律师。即使进入是非法的，进行人身阻拦仍会带来额外的刑事风险。",
        "如果没有司法令状：您不必让他们进入。如果您想明确表明立场，可以隔着门平静地说：\"我不同意你们进入。\"",
        "事后：记下警员姓名、警徽号码、双方说过的话，以及您看到的任何文件。"
      ],
      "seeFullGuidePrefix": "请参阅下方",
      "seeFullGuideLink": "完整的应对指南",
      "seeFullGuideSuffix": "，了解其他情况，包括街头拦截和逮捕令。"
    },
    "whatIsWarrant": {
      "intro1": "搜查令或逮捕令是由法官签署的法律文件，授权警员做一件具体的事：搜查特定地点，或逮捕特定的人。没有令状，警员通常不能进入您的住所或拘留您，除非您同意，或适用某项法律例外。",
      "intro2": "警员携带的文件并非都一样。移民机构主管签署的文件与联邦法官签署的文件截然不同。这一区别很重要，下方的ICE部分对此有详细说明。",
      "table": {
        "headerType": "类型",
        "headerWhoSigns": "签署人",
        "headerWhatItAllows": "允许的行为",
        "searchWarrant": { "type": "搜查令", "whoSigns": "法官或治安法官", "whatItAllows": "进入并搜查指定地点以寻找指定物品" },
        "arrestWarrant": { "type": "逮捕令", "whoSigns": "法官或治安法官", "whatItAllows": "逮捕指定的特定人员" },
        "iceAdmin": {
          "type": "ICE行政令状",
          "whoSigns": "ICE官员（非法院签发）",
          "whatItAllowsPre": "行政逮捕。并",
          "whatItAllowsBold": "不",
          "whatItAllowsPost": "授权在未经同意的情况下进入住所"
        },
        "iceJudicial": { "type": "ICE司法令状", "whoSigns": "联邦法官或治安法官", "whatItAllows": "为执行移民法而进入住所" }
      }
    },
    "searchWarrants": {
      "requirementsTitle": "有效搜查令必须包含的内容",
      "requirements": [
        "法官或治安法官的签名，而非主管或机构负责人的签名",
        "要搜查的具体地址，而不仅仅是大致区域或建筑物",
        "警员正在寻找物品的描述，而不是可以搜查一切的空白许可",
        "有效日期；过期或失效的搜查令可能受到质疑"
      ],
      "canDoTitle": "持有搜查令时警员可以做什么",
      "canDo": [
        "进入指定地点",
        "搜查令状中描述的区域",
        "扣押令状中列明的物品",
        "在合法在场期间，也可扣押明显可见的违禁品"
      ],
      "cannotDoTitle": "警员不能做什么",
      "cannotDo": [
        "搜查令状中未指明的房间或区域",
        "搜寻令状中未描述的物品",
        "用一个地址的搜查令去搜查另一个地址",
        "将搜查范围扩大到令状规定之外"
      ],
      "checkingBold": "在门口核实搜查令：",
      "checkingRest": "您有权在发生任何其他事情之前阅读任何搜查令。您可以要求警员将其从门缝下塞入。请留意：法官签名、您的具体地址，以及他们正在寻找物品的描述。您没有义务协助警员搜查，且以身体方式妨碍搜查会带来法律后果。"
    },
    "arrestWarrants": {
      "p1Pre": "逮捕令赋予警员逮捕指定人员的合法权利。但它并",
      "p1Bold": "不",
      "p1Post": "赋予他们搜查您住所的权利。",
      "p2": "如果警员说他们持有针对他人的逮捕令并要求进入，除非他们同时持有针对您具体地址的搜查令，否则您不必让他们进入。",
      "p3": "如果逮捕令上写的是您的名字：您将被拘留。不要进行人身抵抗。被捕后，您保持沉默的权利和获得律师的权利从那一刻起依然适用。请明确表示您正在行使这两项权利。",
      "relatedBold": "相关内容：",
      "relatedPre": "要了解被捕后接下来会发生什么，请参阅",
      "relatedLink1": "《最初24小时》指南",
      "relatedMid": "以及",
      "relatedLink2": "《获得律师的权利》指南"
    },
    "noWarrantNeeded": {
      "intro": "法院已认可在某些情况下警员可以在没有令状的情况下采取行动。这些例外情况是真实且合法的，但也有其限制，有时警员会比法院所认可的范围更宽泛地援引这些例外。",
      "outro": "了解这些例外情况很重要：如果警员援引某项例外，您可以明确表示不同意。您当下可能无法阻止搜查，但您当场提出的异议会成为记录，为您的律师提供可用的依据。"
    },
    "exceptions": {
      "limitLabel": "限制：",
      "tapNext": "点击查看下一个例外情况 →",
      "items": [
        {
          "title": "您的同意",
          "description": "您允许警员搜查或进入。这是警员绕开令状要求最常见的方式。",
          "limit": "您有权拒绝。说\"我不同意\"是合法的，不能被用来不利于您。在压力或欺骗下获得的同意可能在法庭上受到质疑。"
        },
        {
          "title": "紧急情况（紧急状况）",
          "description": "警员面临真正的紧急情况：有人处于危险中、嫌疑人正在逃跑，或证据即将被销毁。",
          "limit": "紧急情况必须是真实且紧迫的，而不是事后编造的。法院会仔细审查是否确实存在真正的紧急情况。"
        },
        {
          "title": "一目了然原则",
          "description": "警员本已合法在场，无需搜查即可看见违禁品。",
          "limit": "警员必须本就合法在场。他们不能非法闯入以获得对某物的\"一目了然\"视角。"
        },
        {
          "title": "合法逮捕时的搜查",
          "description": "当警员进行有效逮捕时，他们可以搜查被捕者本人及其周围可及范围内的区域，以寻找武器或证据。",
          "limit": "这不延伸至整个住宅或车辆。仅限于被捕者本人及其伸手可及的范围。"
        },
        {
          "title": "车辆搜查",
          "description": "根据法律，汽车享有的隐私保护低于住宅。有合理根据的警员可以在没有搜查令的情况下搜查车辆。",
          "limit": "他们仍然需要一个真实的理由。仅凭直觉是不够的。搜查必须与该理由相关。"
        },
        {
          "title": "简短调查性拦截（Terry拦截）",
          "description": "有合理怀疑的警员可以短暂拦下您并进行询问，并可以隔着衣物拍搜您以检查武器。",
          "limit": "拍搜仅限于检查武器，不是全面搜查。\"合理怀疑\"必须基于具体事实，而非笼统的感觉。"
        }
      ]
    },
    "iceWarrants": {
      "intro": "对任何可能与移民执法部门接触的人来说，这一区别至关重要。",
      "criticalBold": "ICE行政令状不是法院命令。",
      "criticalRest": "它不赋予警员在未经您同意的情况下进入您住所的合法权利。",
      "adminCard": {
        "badge": "行政令状",
        "title": "I-200表或I-205表",
        "point1": "由ICE官员签署，而非法院签署",
        "point2": "未经同意不授权进入住所",
        "point3": "这是ICE最常携带的文件",
        "howToIdentifyLabel": "如何识别：",
        "howToIdentifyText": "文件顶部写着\"U.S. Department of Homeland Security\"，并由\"Deportation Officer\"（遣返官员）或\"Immigration Enforcement Agent\"（移民执法特工）签署，而非法官签署。"
      },
      "judicialCard": {
        "badge": "司法令状",
        "title": "由联邦法院签发",
        "point1": "由美国地区法院法官或治安法官签署",
        "point2": "确实授权进入住所",
        "point3": "在移民执法中较为罕见",
        "howToIdentifyLabel": "如何识别：",
        "howToIdentifyText": "该文件将使用联邦法院信纸，并由法官签署，注明具体的联邦法院（例如\"United States District Court for the __ District\"）。"
      },
      "rightsApply": {
        "title": "无论移民身份如何，您的权利均适用",
        "p1": "第四修正案保护在美国境内的所有人免受非法搜查和扣押，不仅限于公民。无论您是公民、永久居民、无证人士还是访客，您拒绝无令状进入住所的权利都同样适用。",
        "p2": "您也有权保持沉默。您没有义务回答关于您的移民身份、原籍国，或您如何入境的问题。"
      },
      "resourcesPre": "有关ICE遭遇应对话术、情景指南和可打印的红卡，请参阅",
      "resourcesLink1": "《移民：了解您的权利》",
      "resourcesMid": "页面以及",
      "resourcesLink2": "《突击检查应对工具包》"
    },
    "documentedConcerns": {
      "intro": "法院、法律组织和政府监督机构已记录了一些执法行为未遵循标准令状要求的情况。本节描述的是已被记录的情况——并非暗示每位警员都会如此行事，而是让您了解需要留意什么，以及万一发生在您身上时该如何应对。",
      "items": [
        {
          "title": "行政令状被用于进入住所",
          "body": "多个联邦法院已裁定，ICE行政令状（I-200表或I-205表）不满足第四修正案要求的进入住所所需的司法令状标准。ACLU（美国公民自由联盟）和National Immigration Law Center（全国移民法中心）已记录多起案例，警员仅凭行政文件、在未经同意且没有法院签发令状的情况下进入住所。"
        },
        {
          "title": "在压力下获得的同意",
          "body": "法院已认识到，当同意是在胁迫、恐惧下获得，或居民并不理解自己有权拒绝时，该同意可能并非真正自愿。Vera Institute of Justice（维拉司法研究所）和ACLU已记录了警员从不知道自己可以拒绝的人那里获得\"同意\"的模式，包括警员在询问之前已在住所或建筑物的所有出口处布防的情况。"
        },
        {
          "title": "敲门表明身份的要求",
          "body": "即使警员持有有效的司法令状，通常仍要求他们先敲门、表明身份，并给居住者短暂时间作出回应，然后才能强行进入（联邦警员适用18 U.S.C. § 3109；各州法律的对应规定有所不同）。法律组织的报告和诉讼已记录了在刑事和移民执法中未遵守此要求的实例。"
        },
        {
          "title": "100英里边境地带",
          "body": "美国海关与边境保护局（CBP）在距任何美国边境或海岸线100英里范围内拥有更广泛的法律权力——这一范围涵盖了包括纽约、洛杉矶、芝加哥、休斯顿和迈阿密在内的全国大多数大城市。在此范围内，CBP可以在固定检查站拦截人员并询问其公民身份，而无需遵守其他地方适用的相同令状要求。ACLU已发布大量文件，记录居民所报告的、超出法律允许范围的拦截和搜查行为。"
        },
        {
          "title": "快速遣返",
          "body": "联邦移民法允许对无法证明在美国连续居住至少两年的人适用快速遣返（无需法院听证的驱逐程序）。此程序不在正常的司法令状框架内运作。随着政策的变化，适用快速遣返的人员范围也会发生变化。请咨询移民律师以了解当前的规定。"
        }
      ],
      "violatedBold": "如果您认为自己的权利受到侵犯：",
      "violatedRest": "记录一切：谁在场、说了什么、出示了什么文件。尽快告知您的律师。未经令状或未经同意进入住所，可能成为排除证据或提出其他法律抗辩的依据。ACLU和NILC也为希望举报权利侵犯行为的人提供相关资源。"
    },
    "divider": {
      "nowWhat": "接下来，您可以采取的行动"
    },
    "whatToDo": {
      "intro": "以下说明了这些权利在实践中如何运作，以及您在各种情况下依法可以采取的行动。",
      "atHome": {
        "title": "如果警员来到您的住所",
        "steps": [
          "开门可能被视为同意警方进入。隔着门或窗户说话。",
          "询问：\"你们有搜查令/逮捕令吗？\"",
          "您无需开门即可查看令状——例如，可以要求对方将令状从门缝下塞入。查看是否有法官签名以及您的地址。",
          "如果是有效的司法令状：他们可以进入。保持冷静。如果您想行使保持沉默的权利，请明确说明，并尽快致电您的律师。",
          "如果没有司法令状，或警员只持有ICE行政表格：您不必让他们进入。您可以说：\"我不同意你们进入。\"",
          "即使进入是非法的，进行人身阻拦仍会带来额外的刑事风险。事后可在法庭上对非法进入提出异议。您当场表明的不同意会成为记录的一部分。",
          "一旦安全，尽快记下所有细节：姓名、警徽号码、双方说过的话，以及您看到的任何文件。"
        ]
      },
      "onStreet": {
        "title": "如果您在街上被拦下",
        "steps": [
          "询问：\"我可以走了吗？\" 如果答案是肯定的，您可以离开。",
          "如果不是：您正被拘留。保持冷静。逃跑可能导致额外指控。",
          "如果您想行使保持沉默的权利，请明确说明：\"我在行使我保持沉默的权利。\"",
          "在合法拦截期间，警员可以隔着衣物拍搜您以检查武器。这不是全面搜查。您可以说：\"我不同意搜查。\" 即使警员继续进行，您的异议仍会成为记录的一部分。",
          "您没有义务回答关于您要去哪里、您去过哪里，或您移民身份的问题。"
        ]
      },
      "arrestWarrant": {
        "title": "如果警员持有针对您的逮捕令",
        "steps": [
          "以人身方式抵抗逮捕会带来额外的刑事风险和人身危险。",
          "如果您想行使自己的权利，请明确说明：\"我在行使我保持沉默的权利和获得律师的权利。\"",
          "除姓名外，您没有义务回答其他问题。如果您想行使这项保护，可以说：\"没有律师在场，我不会回答问题。\"",
          "一旦获准打电话，请立即联系您的律师。"
        ]
      },
      "alwaysBold": "无论任何情况，请始终：",
      "alwaysRest": "在安全的情况下尽快记下所发生的事：警员姓名、警徽号码、他们说过的话、出示过的文件，以及任何目击者。您的记忆会逐渐模糊。书面记录是您的律师可以使用的材料。"
    },
    "relatedGuides": {
      "title": "相关指南",
      "searchSeizure": "搜查与扣押权利",
      "rightToCounsel": "获得律师的权利",
      "knowYourRights": "了解您的权利",
      "iceEncounter": "ICE遭遇时的权利",
      "raidsToolkit": "突击检查应对工具包",
      "first24": "您的最初24小时"
    },
    "disclaimer": "本页提供一般法律信息，不构成法律建议。有关搜查令和逮捕令的法律高度依赖具体事实，并因司法管辖区而异。如果您认为自己的权利受到侵犯，请就您的具体情况咨询持牌刑事辩护律师或移民律师。"
  },
  "letterGenerator": {
    "hero": {
      "badge": "信函生成器"
    },
    "privacyNotice": {
      "bold": "您在此输入的内容不会被保存。",
      "rest": "您的回答仅用于生成一次信函，随后即被丢弃。我们绝不会存储您的姓名、案件细节或信函内容。"
    },
    "select": {
      "title": "您需要哪种信函？",
      "templatesPre": "想使用现成的模板吗？可复制的模板信函可在",
      "templatesHousingLink": "住房",
      "templatesMid": "和",
      "templatesEmploymentLink": "就业",
      "templatesPost": "页面上找到。"
    },
    "back": "返回",
    "optionalTag": "（可选）",
    "selectPlaceholder": "请选择一个选项…",
    "generateButton": "生成我的信函",
    "writingLetter": "正在撰写您的信函…",
    "genericError": "生成信函时出现问题，请重试。",
    "captchaRequiredError": "请先完成下方的验证，然后再生成您的信函。",
    "disclosureAlert": "此信函将有意向雇主披露犯罪记录。只有在您已决定要分享此信息时才使用它。",
    "generalNoteBold": "提示：",
    "generalNoteRest": "这些信函使用通用、专业的措辞，除非您选择添加，否则不会披露具体案件细节。",
    "employerHandbookBold": "请先查看您的员工手册。",
    "employerHandbookRest": "有些雇主要求提前通知或提供特定文件才能请假；发送此信函前，请先查看您公司的政策。",
    "result": {
      "title": "您的信函草稿",
      "writeAnother": "再写一封",
      "subjectLabel": "主题：",
      "copyButton": "复制信函",
      "copiedButton": "已复制",
      "printButton": "打印",
      "printTitle": "信函",
      "printNote": "发送前请将任何[方括号]内的文字替换为您自己的信息。此信函是作为通用草稿生成的，不构成法律意见。",
      "beforeYouSend": "发送前须知",
      "disclaimer": "此信函是通用草稿，不是法律意见。发送前请仔细检查，并编辑任何不适用于您情况的部分。"
    },
    "privacyFooter": {
      "bold": "隐私优先。",
      "rest": "此工具不会存储您的回答或生成的信函。"
    },
    "types": {
      "employerCourtDates": {
        "title": "申请出庭假",
        "description": "请求雇主给予时间出席法庭日期，而无需过多解释细节。",
        "fields": {
          "frequency": {
            "label": "您需要多频繁地请假？",
            "options": [
              "只有一次",
              "未来几个月内有几次",
              "定期、持续性的",
              "我还不确定"
            ]
          },
          "whoseCase": {
            "label": "这是谁的法律事务？",
            "options": [
              "我自己的案件",
              "家庭成员的案件"
            ]
          },
          "documentation": {
            "label": "如果雇主要求，您能否提供法庭文件？",
            "options": [
              "可以，我有法庭通知或传票",
              "我可以申请一份",
              "不，我不太想提供文件"
            ]
          },
          "additionalContext": {
            "label": "还有其他希望信函提及的内容吗？",
            "placeholder": "可选——例如补回缺勤时间的首选方式"
          }
        }
      },
      "employerExplainAbsence": {
        "title": "向雇主解释缺勤",
        "description": "简要而专业地解释与法律事务相关的近期或即将发生的缺勤。",
        "fields": {
          "duration": {
            "label": "您（将）缺勤多长时间？",
            "options": [
              "不到一天",
              "一到两天",
              "几天",
              "超过一周"
            ]
          },
          "reasonToShare": {
            "label": "您希望如何向雇主说明原因？",
            "options": [
              "法律或法庭事务",
              "与法律事务相关的家庭紧急情况",
              "希望保持笼统的个人事务",
              "让信函保持模糊"
            ]
          },
          "currentStatus": {
            "label": "该事务目前的状态是什么？",
            "options": [
              "已解决",
              "进行中",
              "即将发生",
              "我不想具体说明"
            ]
          },
          "additionalContext": {
            "label": "还有其他希望信函提及的内容吗？",
            "placeholder": "可选——例如您预计何时返回"
          }
        }
      },
      "employerRecordDisclosure": {
        "title": "向雇主披露犯罪记录",
        "description": "主动、专业地向潜在或现任雇主披露犯罪记录。",
        "fields": {
          "typeOfRole": {
            "label": "您正在申请或目前从事哪种类型的职位？",
            "placeholder": "例如：仓库助理、办公室助理"
          },
          "timeSinceOffense": {
            "label": "这件事发生在多久以前？",
            "options": [
              "不到一年前",
              "一到三年前",
              "三到十年前",
              "超过十年前"
            ]
          },
          "generalCategory": {
            "label": "以下哪个类别最能概括？",
            "options": [
              "非暴力犯罪",
              "交通违规",
              "毒品相关犯罪",
              "财产相关犯罪",
              "我只想用笼统的方式描述"
            ]
          },
          "stepsSinceThen": {
            "label": "此后您采取了哪些措施？",
            "options": [
              "完成了缓刑或监管期",
              "完成了治疗或教育项目",
              "保持了稳定的就业",
              "以上都不适用"
            ]
          }
        }
      },
      "landlordPaymentPlan": {
        "title": "申请租金分期付款计划",
        "description": "向房东请求延期或付款安排，并提供一个具体的还款计划。",
        "fields": {
          "howFarBehind": {
            "label": "您的租金拖欠了多久？",
            "options": [
              "不到一个月",
              "一个月",
              "两个月",
              "超过两个月"
            ]
          },
          "reason": {
            "label": "拖欠的主要原因是什么？",
            "options": [
              "近期失业或工时减少",
              "意外的医疗或家庭支出",
              "影响收入的法律事务",
              "我想保持笼统说明"
            ]
          },
          "partialPayment": {
            "label": "您现在能支付部分款项吗？",
            "options": [
              "可以，我现在能支付一部分",
              "现在不行，但很快可以",
              "不行，目前无法支付"
            ]
          },
          "catchUpPlan": {
            "label": "您有什么还清欠款的计划？",
            "placeholder": "例如：从下月起每月多付100美元"
          }
        }
      },
      "landlordSituationNotice": {
        "title": "通知房东情况变化",
        "description": "主动告知房东您情况的变化，以维持良好关系。",
        "fields": {
          "whatToCommunicate": {
            "label": "您希望告知房东什么？",
            "options": [
              "收入的暂时变化",
              "居住人员的变化",
              "即将离开该住所",
              "可能影响您日程安排的法律事务"
            ]
          },
          "currentStatus": {
            "label": "目前的状态是什么？",
            "options": [
              "已解决",
              "进行中",
              "我不想具体说明"
            ]
          },
          "whatYouAreAsking": {
            "label": "您有具体的请求吗？",
            "options": [
              "只是告知，没有请求",
              "希望获得一些通融或灵活性",
              "提供一个在无法联系到您时的联系人"
            ]
          },
          "additionalContext": {
            "label": "还有其他希望信函提及的内容吗？",
            "placeholder": "可选"
          }
        }
      },
      "utilityHardship": {
        "title": "申请公用事业困难援助",
        "description": "联系公用事业公司，申请付款计划、延期或困难援助项目，以避免断供。",
        "fields": {
          "utilityType": {
            "label": "这是关于哪种公用事业的？",
            "options": [
              "电力",
              "燃气",
              "水",
              "网络或电话",
              "多项服务"
            ]
          },
          "currentSituation": {
            "label": "您目前的情况是什么？",
            "options": [
              "即将面临断供",
              "已经被断供",
              "试图提前应对欠费",
              "不确定，只是了解一下选项"
            ]
          },
          "reason": {
            "label": "造成困难的主要原因是什么？",
            "options": [
              "近期失业或工时减少",
              "意外的医疗或家庭支出",
              "影响收入的法律事务",
              "我想保持笼统说明"
            ]
          },
          "whatIAmRequesting": {
            "label": "您在申请什么？",
            "options": [
              "付款计划",
              "短期延期",
              "加入困难援助项目",
              "不确定——请提供建议"
            ]
          }
        }
      }
    }
  }
  }
};

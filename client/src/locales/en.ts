import { readerCopy } from "./guidance-reader";
// Shared reviewed wording: compact summaries for cards/lists, full text for detailed sections.
const reviewedRightsCopy = {
  "phoneDetail": "Phone access, timing, and the number of calls vary by state and facility. Access to an attorney is protected, but it does not always take the form of a phone call. Ask staff how to contact your lawyer and arrange a confidential legal call.",
  "callsDetail": "Ordinary jail calls may be recorded or monitored and used as evidence. Confidential attorney communications may be privileged, but calling a lawyer does not by itself make a line private. Ask your lawyer and the facility how to use the designated confidential channel before discussing the case.",
  "pleaDetail": "Common pleas include guilty and not guilty; no contest is available in some courts. Some jurisdictions also recognize not guilty by reason of insanity as a separate plea, with special requirements. Available pleas and their consequences depend on the jurisdiction and case. An attorney can explain the options before you enter a plea.",
  "phoneShort": "Ask how to contact your lawyer confidentially; phone rules vary.",
  "callsShort": "Ordinary calls may be recorded. Ask how to arrange a confidential attorney call.",
  "pleaShort": "Plea options vary. Ask an attorney to explain them before entering a plea.",
  "timingShort": "Ask when you will see a judge; timing varies by state and custody status.",
  "californiaDetail": "California Penal Code § 851.5 provides for at least three completed calls immediately upon booking and, unless physically impossible, within three hours after arrest. Other states and facilities have different rules. Ask staff how to contact your lawyer confidentially."
};

export default {
  translation: {
  design: {
    letterHeadline: "Find the words for what you need.",
    letterDescription: "Choose a purpose and response preference, then copy or print a neutral letter template.",

    summaryHeadline: "Understand what’s in front of you.",
    summaryDescription: "Turn a document into a plain-language overview, with important details to check against the original.",
    beforeSharing: "Before you share",
    aiSharingNotice: "This is an AI tool, not a lawyer. Information you share is not protected by attorney-client privilege.",
    summaryRelated: "Related resources",
    summaryLegalHelp: "Find legal help",
    summaryExplainers: "Browse document explainers",
    summaryAllResources: "All resources",

    chatAnswers: "Your answers",
    chatReplying: "Preparing the next question",
    chatOptionalSkipped: "No optional information added",
    chatChargesUnknown: "I don’t know what charges I’m facing",
    chatSelectedCharge: "Selected charge",

    guidanceUrgencyUrgent: "Urgent",
    guidanceUrgencyHigh: "High priority",
    guidanceUrgencyMedium: "Medium priority",
    guidanceUrgencyLow: "Low priority",
    guidanceUrgencyGeneral: "Priority",

    guidanceRoadmapTitle: "Case Roadmap: {{jurisdiction}}",
    ...readerCopy.en,
    guidanceChargeTitle: "Guidance: {{name}} in {{jurisdiction}}",

    guidanceSections: "Guide sections",
    guidanceOverview: "Overview",
    guidanceRights: "Your rights",
    guidanceResources: "Resources",

    caseHeading: "Understand your case. Prepare for what’s next.",
    caseChooseOne: "Choose one option to continue.",
    caseOption: "Option {{number}}",

    urgentHome: "Back to homepage",
    urgentOpenPage: "Open this guidance as a full page",
    urgentAll: "All urgent situations",
    urgentArrestTitle: "Arrested or in custody?",
    urgentChargedTitle: "Charged and released? Get ready for court.",
    urgentFamilyTitle: "Someone you know was arrested?",

      immigrationStart: 'Immigration starting points',
      guideContents: 'In this guide',
      yourState: 'Your state',
      allStates: 'All states (general)',
  "timelineNav": "Case timeline",
  "documentsNav": "Documents library",
  "summarizerNav": "Document summarizer",
  "letterNav": "Letter generator",
  "advocateNav": "Advocate resources",
  "attorneyNav": "Attorney tools",
  "eyebrow": "Criminal justice & immigration resources",
  "headline": "Arrested? Facing charges?",
  "start": "Start here.",
  "intro": "Free, plain-language information about criminal cases and immigration for you and the people supporting you. Understand your rights, explore what comes next, and find legal help.",
  "urgent": "Need urgent help?",
  "urgentContext": "For an arrest or enforcement encounter happening now.",
  "how": "How to use this site",
  "paths": "What brings you here?",
  "arrest": "Someone was arrested",
  "arrestDesc": "Start with the First 24 Hours guide.",
  "case": "I want to understand a criminal case",
  "caseDesc": "Explore Case Guidance and what to expect.",
  "immigration": "I need immigration information",
  "immigrationDesc": "Find information about encounters, detention, and legal help.",
  "support": "I need help with life outside the case",
  "supportDesc": "Housing, work, family, and practical support.",
  "browse": "Browse the full resource inventory",
  "resources": "Resources",
  "all": "All resources",
  "help": "Find legal help",
  "life": "Life & family support",
  "caseNav": "Case Guidance",
  "immigrationNav": "Immigration",
  "helpGroup": "Legal help & daily support",
  "toolsGroup": "Tools & legal information",
  "advocatesGroup": "For advocates & attorneys",
  "mission": "Mission",
  "privacy": "Privacy",
  "developers": "Developers",
  "menu": "Menu",
  "language": "Language",
  "dark": "Switch to dark mode",
  "light": "Switch to light mode"
},
  "header": {
    "title": "OpenDefender",
    "subtitle": "Free Case Support & Legal Rights Information",
    "menu": {
      "getHelp": "AI Guidance Chat",
      "getHelpDesc": "Chat with our AI for personalized case support",
      "knowRights": "Know Your Rights",
      "knowRightsDesc": "Constitutional rights and legal protections explained in plain language",
      "documentLibrary": "Document Library",
      "documentLibraryDesc": "Understand the legal documents in your case",
      "findResources": "Find Legal Help",
      "findResourcesDesc": "Locate public defenders, legal aid, and courts near you",
      "friendsFamily": "For Families & Friends",
      "friendsFamilyDesc": "Start here if someone you know was arrested. Find them, understand the process, and get practical help.",
      "familySection": "For Families & Friends"
    },
    "nav": {
      "first24Hours": "First 24 Hours",
      "support": "Life & Family",
      "caseGuidance": "Get Guidance",
      "immigration": "Immigration",
      "explore": "Explore"
    },
    "dropdown": {
      "guidance": {
        "personalized": "Case Roadmap",
        "personalizedDesc": "Plain-language overview of what to expect for your charges and state",
        "chat": "AI Chat",
        "chatDesc": "Open conversation with our AI assistant",
        "summarizer": "Document Summarizer",
        "summarizerDesc": "Understand the legal documents in your case"
      },
      "immigration": {
        "general": "General Information",
        "generalDesc": "Overview of immigration rights and resources",
        "situational": "Situational Guides",
        "situationalDesc": "ICE encounters, raids, detention, and more",
        "rights": "Know Your Rights",
        "rightsDesc": "Your rights regardless of immigration status",
        "detained": "Find a Detained Person",
        "detainedDesc": "Locate someone in ICE custody",
        "lawyer": "Find a Lawyer",
        "lawyerDesc": "Immigration legal representation",
        "afterDeportation": "After Deportation",
        "afterDeportationDesc": "Help for families on both sides of a removal"
      },
      "support": {
        "resources": "Support Resources",
        "resourcesDesc": "Housing, employment, finances, mental health, and more",
        "friendsFamily": "Friends & Family",
        "friendsFamilyDesc": "Help someone who was arrested"
      }
    },
    "mobile": {
      "navigate": "Navigate",
      "more": "More"
    },
    "language": "Language",
    "theme": "Theme",
    "darkMode": "Dark Mode",
    "lightMode": "Light Mode",
    "mobileMenu": "Menu"
  },
  "navigation": {
    "home": "Home",
    "mobileLabel": "Mobile navigation",
    "breadcrumbLabel": "Breadcrumb",
    "groups": {
      "case": "Understand your case",
      "help": "Find help",
      "trust": "Trust & explore"
    },
    "browseAll": "Browse all resources",
    "mobile": {
      "urgent": "First 24h",
      "roadmap": "Roadmap",
      "stage": "Case stage",
      "legalHelp": "Legal help"
    },
    "intents": {
      "urgent": { "label": "First 24 Hours", "description": "What to do after an arrest or before an urgent court deadline" },
      "roadmap": { "label": "Case Roadmap", "description": "Get a plain-language plan for your charge, state, and case stage" },
      "charges": { "label": "Understand charges", "description": "Start with your charge and learn what it may mean" },
      "legalHelp": { "label": "Find a lawyer or resources", "description": "Find public defenders, legal aid, courts, and support" },
      "stage": { "label": "Understand a case stage", "description": "See what happens from arrest through sentencing" },
      "sources": { "label": "Verify sources", "description": "Check where the information comes from and its limitations" }
    }
  },
  "home": {
    "hero": {
      "headlinePart1": "Arrested? Facing Charges?",
      "headlinePart3": "Start here.",
      "subtitle": "Free, plain-language legal guidance for defendants, families, and their advocates, covering all 50 states in English, Spanish, and Chinese.",
      "primaryCta": "Get Immediate Help",
      "secondaryCta": "Browse All Resources"
    },
    "features": {
      "heading": "Most people face the hardest moments before they ever see a lawyer.",
      "card1Title": "The first 24 hours",
      "card1Desc": "Bail hearings, arraignment deadlines, and your right to silence happen before most people know what's coming. Know them in advance.",
      "card2Title": "More than just the case",
      "card2Desc": "An arrest can affect housing, employment, children, and benefits, often within days, and regardless of the outcome. Know what's at risk right now.",
      "card3Title": "Available in English, Spanish, and Chinese",
      "card3Desc": "Legal information shouldn't require a translator. Every page on this site is available in three languages."
    },
    "trust": {
      "title": "What We Stand For",
      "freeTitle": "Always Free",
      "freeDesc": "Understanding your rights should not cost money. OpenDefender is free for anyone who needs it.",
      "privacyTitle": "Privacy Protected",
      "privacyDesc": "A 6-hour session cookie and temporary in-memory records support the service. See the Privacy Policy.",
      "earlyKnowledgeTitle": "Early Knowledge, Better Outcomes",
      "earlyKnowledgeDesc": "Research shows that early access to legal information leads to better case outcomes. Bail conditions, charges, and police questioning happen before most people see a lawyer. We exist to close that gap.",
      "multilingualTitle": "Available in Your Language",
      "multilingualDesc": "English, Spanish, and Chinese. Understanding your rights should never require a translator."
    },
    "paths": {
      "searchPlaceholder": "Search charges, topics, and site pages."
    },
    "doors": {
      "sectionLabel": "Where do you want to start?",
      "door1": {
        "badge": "Someone Was Just Arrested",
        "headline": "Your first hours matter most",
        "desc": "Step-by-step guidance from the moment of arrest through bail, your first phone call, and what to expect at arraignment.",
        "cta": "Start Here",
        "link1": "Locate a detained person",
        "link2": "Bail hearing prep",
        "link3": "What's at risk right now"
      },
      "door2": {
        "badge": "I've Been Charged or Released",
        "headline": "Understand what comes next",
        "desc": "Plain-language guidance on your charges, your rights, and every stage of the process from arraignment through sentencing.",
        "cta": "Get Case Guidance",
        "link1": "Know your rights",
        "link2": "Full case timeline",
        "link3": "Collateral consequences screener"
      },
      "door3": {
        "badge": "Life Disrupted by an Arrest",
        "headline": "Protect what matters most",
        "desc": "An arrest affects more than the case. Housing, employment, children, and benefits can all be at risk within days. Find support before things fall apart.",
        "cta": "Life & Family Support",
        "link1": "Housing stability",
        "link2": "Employment rights",
        "link3": "Children & childcare"
      }
    },
    "secondary": {
      "title": "Also available",
      "immigration": {
        "title": "Immigration Rights",
        "desc": "Rights during ICE encounters for everyone in the US.",
        "cta": "Know Your Rights"
      },
      "reentry": {
        "title": "Already Have a Record?",
        "desc": "Clear or seal past convictions, know your rights in background checks, and find reentry support for housing, jobs, and benefits.",
        "cta": "Reentry & Record Clearing"
      },
      "findHelp": {
        "title": "Find Legal Help",
        "desc": "Public defenders, legal aid, and court resources near you.",
        "cta": "Search Directory"
      },
      "lifeSupport": {
        "title": "For Advocates & Public Defenders",
        "desc": "Intake checklists, mitigation tools, and client-ready resources for case workers and advocates.",
        "cta": "Open Advocate Hub"
      }
    },
    "stats": {
      "label1": "languages",
      "label2": "jurisdictions",
      "label3": "cost",
      "badge1": "Free · Always",
      "badge2": "Privacy First",
      "badge3": "EN / ES / ZH"
    },
    "urgentHelp": {
      "modalTitle": "Urgent Legal Situation",
      "arrestWarning": "If you are being arrested RIGHT NOW:",
      "arrestWarningText": "You have the right to stay silent and the right to a lawyer. Use these rights right away.",
      "immediateActions": "What to Do Right Now:",
      "stayCalmTitle": "Stay Calm",
      "stayCalmText": "Physical resistance, even to an unlawful arrest, can put you in physical danger and result in additional charges. Keeping hands visible and remaining calm during the encounter is safer and preserves options for later legal challenge.",
      "assertRightsTitle": "Invoke Your Rights",
      "assertRightsText1": "To invoke your right to silence and right to counsel, say clearly: \"I want to stay silent. I want to talk to a lawyer.\"",
      "assertRightsText2": "Once you clearly say this, police are required by law to stop questioning you. You do not need to explain or say anything further.",
      "noConsentTitle": "Refusing a Search",
      "noConsentText": "Clearly refusing permission for a search preserves certain rights and protections, even if police still conduct a search.",
      "publicDefenderTitle": "Court-Appointed Attorney",
      "publicDefenderText": "People who cannot afford an attorney have a constitutional right to one at no cost. This right is typically exercised by informing the court at the first appearance. The judge then arranges appointment before any questioning may proceed.",
      "rememberTitle": "Remember:",
      "rememberText": "Anything you say can be used against you in court. The best way to protect yourself is to stay silent until you have a lawyer.",
      "triageLead": "What best describes your situation right now?",
      "scenario1Label": "I was just arrested or am currently in custody",
      "scenario1Sub": "What to do in the next few hours",
      "scenario2Label": "I've been charged and released — I have a court date coming up",
      "scenario2Sub": "What you need to do before your first appearance",
      "scenario3Label": "Someone I know was arrested and I'm trying to help",
      "scenario3Sub": "How to find them and what to do",
      "scenario4Label": "Police want to talk to me / I may be arrested soon",
      "scenario4Sub": "What to do before an arrest happens",
      "scenario5Label": "Facing immigration enforcement right now",
      "scenario5Sub": "Emergency hotlines and your rights during ICE encounters",
      "back": "← Back",
      "chargedSectionTitle": "Before your first court date",
      "chargedStep1Title": "Get a lawyer before you appear",
      "chargedStep1Body": "If you cannot afford one, contact the public defender's office in the county where you were charged right away. Don't go to your first appearance without representation if you can avoid it.",
      "chargedStep2Title": "Conversations about your case are not protected",
      "chargedStep2Body": "Anything you tell friends, family, or post publicly can be obtained by prosecutors. Those people can be required by law to testify about what you told them.",
      "chargedStep3Title": "Understand your bail conditions",
      "chargedStep3Body": "If you were released on bail, read every condition carefully. Violating any condition, even accidentally, results in immediate re-arrest.",
      "chargedStep4Title": "Don't miss your court date",
      "chargedStep4Body": "Missing a hearing results in an arrest warrant being issued. Set multiple reminders.",
      "bailChecklistLabel": "Bail Preparation Checklist",
      "bailChecklistSub": "Gather documentation before the bail hearing",
      "chargedLinkLabel": "Get Case Roadmap",
      "chargedLinkSub": "Guidance calibrated to your charge type, state, and case stage",
      "familySectionTitle": "How to help someone who was arrested",
      "familyStep1Title": "Find out where they are",
      "familyStep1Body": "Call the county jail or use an online inmate locator. You'll need their full legal name and date of birth.",
      "familyStep2Title": "Get them legal representation",
      "familyStep2Body": "Contact a criminal defense attorney or the public defender's office in the county where they were arrested. Do this before the bail hearing if at all possible.",
      "familyStep3Title": "Learn their booking number and the charges",
      "familyStep3Body": "You'll need this to post bail, contact their attorney, and stay informed about court dates.",
      "familyStep4Title": "Be careful what you say on phone calls",
      "familyStep4Body": "Jail phone calls are recorded. Don't discuss the case or ask them to do anything related to the incident.",
      "familyLink1Label": "Full Family Guide",
      "familyLink1Sub": "Finding, contacting, and supporting someone in custody",
      "familyLink2Label": "Jail Phone Calls",
      "familyLink2Sub": "What to say and what to avoid",
      "full24HourGuide": "Full 24-Hour Guide",
      "full24HourGuideSub": "Step-by-step through arrest, bail, and arraignment",
      "jailPhoneCallGuide": "Jail Phone Call Guide",
      "jailPhoneCallGuideSub": "What to say, and what never to say"
    },
    "whatWeDo": {
      "title": "What We Do",
      "subtitle": "OpenDefender helps individuals understand their legal rights and navigate the criminal justice system.",
      "card1Title": "AI Case Support",
      "card1Desc": "Get personalized legal information based on your specific situation",
      "card2Title": "Rights Information",
      "card2Desc": "Learn about your legal rights during arrest and court proceedings",
      "card3Title": "Find Resources",
      "card3Desc": "Locate public defenders, legal aid organizations, and court information"
    },
    "cta": {
      "title": "Ready to Get Started?",
      "subtitle": "Get free case support and information for your situation.",
      "button": "Get Started"
    },
    "knowRights": {
      "title": "Know Your Rights",
      "subtitle": "Understanding your legal rights is the first step to protecting yourself.",
      "rightToRemainSilent": "Right to Remain Silent",
      "rightToRemainSilentDesc": "You don't have to answer questions without a lawyer present",
      "rightToAttorney": "Right to an Attorney",
      "rightToAttorneyDesc": "You have the right to legal representation, even if you can't afford it",
      "rightToFairTrial": "Right to a Fair Trial",
      "rightToFairTrialDesc": "You're entitled to a fair legal process and an unbiased jury",
      "searchWarrantRights": "Search & Seizure Protections",
      "searchWarrantRightsDesc": "Police need a warrant to search you or your property in most cases",
      "selfIncrimination": "Protection Against Self-Incrimination",
      "selfIncriminationDesc": "You cannot be forced to testify against yourself",
      "speedyTrial": "Right to Speedy Trial",
      "speedyTrialDesc": "You have the right to a trial without unreasonable delays",
      "learnMore": "Learn More About Your Rights",
      "showMore": "Show More",
      "showLess": "Show Less"
    },
    "dataSources": {
      "title": "Data Sources",
      "subtitle": "Our information comes from trusted, authoritative legal databases.",
      "courtlistener": "CourtListener API",
      "courtlistenerDesc": "8.4M+ court opinions and federal dockets from Free Law Project",
      "recap": "RECAP Archive",
      "recapDesc": "Free access to federal court records crowdsourced from PACER users",
      "cornell": "Cornell Legal Institute",
      "cornellDesc": "US Constitution, federal laws, and legal resources"
      ,"transparency": {
        "eyebrow": "Transparency",
        "heading": "Data sources & methodology",
        "intro": "A scan-friendly inventory of the legal, practical, and public-resource content used across OpenDefender. Counts come from the maintained project records; a link or a record is not the same as legal verification.",
        "reviewed": "Inventory reviewed August 2026",
        "disclaimer": "Educational information, not legal advice.",
        "limitationsHeading": "Read this before relying on a result",
        "limitationsIntro": "Coverage and confidence vary by dataset and by record. The labels below describe the evidence behind a dataset, not a promise that an answer is correct for every person or court.",
        "limitations": [
          "Some charge records and explanations are synthesized or general rather than verbatim current statutes.",
          "Procedure records mix high-confidence rules with five medium-confidence territory records; some preliminary-hearing and discovery fields remain estimates.",
          "Diversion, legal-aid, detention, consulate, and court links can change. A URL check cannot confirm eligibility, open hours, intake, or that a program still operates.",
          "Some source material is paywalled, unavailable, local, or dependent on an external provider. Important details need confirmation with a current official source and an attorney."
        ],
        "legendHeading": "How to read confidence",
        "legendIntro": "These plain-language labels are assigned at the dataset level. Mixed means the dataset contains more than one evidence standard.",
        "skipToInventory": "Skip to topic inventory",
        "inventoryHeading": "Topic inventory",
        "inventoryIntro": "Use the topic links to jump directly to a dataset. Each card shows the maintained count, the latest defensible freshness statement, the source path, and a limitation that stays visible.",
        "topicNavigation": "Data source topic navigation",
        "additionalInformation": "Additional transparency information",
        "showEvidence": "Show evidence notes",
        "hideEvidence": "Hide evidence notes",
        "openSource": "Open source path",
        "opensNewTab": "opens in a new tab",
        "outOfScopeHeading": "What this page does not claim",
        "outOfScopeIntro": "The inventory is intentionally not a promise of complete or current coverage everywhere.",
        "outOfScope": [
          "Every local court rule, municipal ordinance, or county-level practice.",
          "Live eligibility, funding, intake, or availability for any resource or diversion program.",
          "Attorney review, guaranteed legal accuracy, or a substitute for legal advice.",
          "Real-time case law, pretrial outcomes, or live BJS analytics in the product."
        ],
        "reportHeading": "Found a source or data problem?",
        "reportBody": "Tell us the jurisdiction, topic, record or link, and what should be corrected. We use reports to prioritize re-checks; a report does not change a record until it is confirmed.",
        "nySources": {
          "eyebrow": "New York charge sources",
          "title": "How New York charge sources are verified",
          "intro": "New York charge records use a dedicated provenance process so you can see which official source was checked, what the database will publish, and why an entry may be withheld.",
          "authorityTitle": "Official authority",
          "authorityBody": "For New York Penal Law records, the source database uses only the New York State Senate Open Legislation API. Each retrieval records the structured law and section identifiers, official title, full section text, active date, publication history, and a SHA-256 content hash. The official citation link opens the Senate's human-readable law page.",
          "failClosedTitle": "Why a charge may be unavailable",
          "failClosedBody": "The importer fails closed: if the API does not return an official title and full section text, or required provisions do not map exactly to the charge, the row is withheld. Withheld rows do not appear in New York charge selection and do not receive charge-specific guidance or exports. A failed refresh or source change is not published as current authority; the affected charge is withdrawn from selection and its current provenance link is deactivated until the exact source is restored or the change is reviewed and promoted. If no completed manifest exists, New York availability is denied.",
          "catalogTitle": "Aliases and local records",
          "catalogBody": "An exact alias or rename is allowed only when the API section is confirmed; current lookup uses the official title. A material mismatch or placeholder is withheld. New York City administrative-code entries are reference-only because they are outside the state Senate API and have no stored source text.",
          "reviewTitle": "API verification is not attorney approval",
          "reviewBody": "API verification confirms source identity, returned text, dates, and the content hash. It does not mean a lawyer has approved the elements, mental state, grading, penalties, or currentness interpretation. Those legal fields remain marked pending attorney review until counsel reviews them.",
          "linksTitle": "Review the underlying disclosures",
          "linksIntro": "Compare this explanation with the maintained source inventory, statute-link disclosure, legal-data disclosures, and the Senate's official pages.",
          "apiLink": "NY Senate Open Legislation API",
          "officialLink": "Example official NY law page",
          "inventoryLink": "Criminal-charge source inventory",
          "statuteLink": "Statute-link disclosure",
          "disclaimerLink": "General legal-data disclosures",
          "chargeLookupTitle": "Inspect a charge's current provenance",
          "chargeLookupBody": "In the New York charge selector, open “View current source details” for a selectable charge to see its official title, citation, source link, retrieval and currentness dates, content availability, and content hash. If current authority is unavailable, the charge is not selectable and no older provenance is shown."
        },
        "txSources": {
          "eyebrow": "Texas charge sources",
          "title": "How Texas charge sources are verified",
          "intro": "Texas charge records use the Texas Legislative Council's TCSS static HTML resources as the official authority path. The manifest covers all 111 catalog rows and publishes only rows with a verified section, title, and required current links.",
          "authorityTitle": "Official authority",
          "authorityBody": "The importer retrieves Texas statutes only from tcss.legis.texas.gov/resources. Each section records its TCSS code and section, official title, source URL, retrieved text, effective-date evidence when available, and a SHA-256 content hash.",
          "failClosedTitle": "Why a charge may be unavailable",
          "failClosedBody": "If TCSS is unavailable, the section anchor or official title is missing, a compound charge is incomplete, or the title does not match an explicit reviewed alias, the row is withheld. Withheld or pending-review rows do not appear in Texas selection, guidance, search, or exports. A failed refresh never replaces the last current authority.",
          "catalogTitle": "Aliases and compound records",
          "catalogBody": "A Texas plain-language label is retained only when it exactly matches the TCSS title or has an explicit reviewed alias mapping. Attempts, enhancements, federal concepts, placeholders, and materially mismatched records require exact reselection rather than an inferred Texas substitute.",
          "reviewTitle": "TCSS verification is not attorney approval",
          "reviewBody": "Source verification confirms the official publisher, returned text, title, section, and hash. It does not mean a lawyer has approved the elements, mental state, grading, penalties, or currentness interpretation; those legal fields remain pending attorney review.",
          "linksTitle": "Review the underlying disclosures",
          "linksIntro": "Compare this explanation with the maintained source inventory, statute-link disclosure, legal-data disclosures, and the Texas Legislative Council's official resources.",
          "officialLink": "Example official Texas section",
          "inventoryLink": "Criminal-charge source inventory",
          "statuteLink": "Statute-link disclosure",
          "disclaimerLink": "General legal-data disclosures",
          "chargeLookupTitle": "Inspect a charge's current provenance",
          "chargeLookupBody": "In the Texas charge selector, open “View current source details” for a selectable charge to see its official title, citation, TCSS link, retrieval and currentness dates, content availability, and content hash. If current authority is unavailable, the charge is not selectable and no older provenance is shown."
        },
        "flSources": {
          "eyebrow": "Florida charge sources",
          "title": "How Florida charge sources are verified",
          "intro": "Florida charge records use official Florida Legislature Online Sunshine statute pages. The committed manifest contains one disposition for every 117 Florida catalog rows; only records with complete, exact source support are published.",
          "authorityTitle": "Official authority",
          "authorityBody": "The importer retrieves Florida statute HTML from leg.state.fl.us, verifies the section number and official catchline, stores the complete returned text, records retrieval metadata and any effective-date evidence, and computes a SHA-256 content hash.",
          "failClosedTitle": "Why a charge may be unavailable",
          "failClosedBody": "The importer fails closed when a page is unavailable, its section anchor or title is missing, a compound charge lacks a required provision, or the catalog label has no explicitly reviewed mapping. Withheld rows do not appear in Florida selection, guidance, search, or exports. A failed refresh does not replace the prior current authority.",
          "catalogTitle": "Aliases and compound records",
          "catalogBody": "Florida labels may use an exact alias only when the official title and every required provision are verified. Compound and inchoate records retain separate provision links; the system does not infer an offense or grading section from a nearby citation.",
          "reviewTitle": "Source verification is not attorney approval",
          "reviewBody": "Verification confirms the official publisher, section, title, returned text, retrieval metadata, and hash. It does not mean a lawyer approved the elements, mental state, grading, penalties, or currentness interpretation; those fields remain pending attorney review.",
          "linksTitle": "Review the underlying disclosures",
          "linksIntro": "Compare this explanation with the maintained source inventory, statute-link disclosure, legal-data disclosures, and Florida's official statute site.",
          "officialLink": "Florida official statute site",
          "inventoryLink": "Criminal-charge source inventory",
          "statuteLink": "Statute-link disclosure",
          "disclaimerLink": "General legal-data disclosures",
          "chargeLookupTitle": "Inspect a charge's current provenance",
          "chargeLookupBody": "In the Florida charge selector, open “View current source details” for a selectable charge to see its official title, citation, Online Sunshine link, retrieval and currentness dates, content availability, and content hash. If current authority is unavailable, the charge is not selectable and no older provenance is shown."
        },
        "paSources": {
          "eyebrow": "Pennsylvania charge sources",
          "title": "How Pennsylvania charge sources are verified",
          "intro": "Pennsylvania charge records use the Pennsylvania General Assembly's official Consolidated Statutes pages. The committed manifest preserves all 112 catalog rows, but publishes only records with complete, exact statutory support.",
          "authorityTitle": "Official authority",
          "authorityBody": "The importer retrieves Pennsylvania Consolidated Statutes from legis.state.pa.us, follows the site's statute frame when needed, verifies the title and section, stores the complete returned text, records retrieval and currentness evidence, and computes a SHA-256 content hash.",
          "failClosedTitle": "Why a charge may be unavailable",
          "failClosedBody": "If the official page is unavailable, the section or title is missing, a compound charge is incomplete, the citation is federal or unconsolidated, or the catalog mapping is materially different, the row is withheld. Withheld Pennsylvania rows do not appear in selection, guidance, search, or exports.",
          "catalogTitle": "Statutory text versus supplements",
          "catalogBody": "Pennsylvania Sentencing Commission material may supplement grading or penalty context, but it cannot replace official Pennsylvania statutory offense text. The importer never infers a replacement from a nearby section.",
          "reviewTitle": "Source verification is not attorney approval",
          "reviewBody": "Verification confirms the official publisher, section, title, returned text, retrieval metadata, and hash. It does not mean a lawyer approved the elements, mental state, grading, penalties, or currentness interpretation; those fields remain pending attorney review.",
          "linksTitle": "Review the underlying disclosures",
          "linksIntro": "Compare this explanation with the maintained source inventory, statute-link disclosure, legal-data disclosures, and the Pennsylvania General Assembly's official statutes.",
          "officialLink": "Example official Pennsylvania section",
          "inventoryLink": "Criminal-charge source inventory",
          "statuteLink": "Statute-link disclosure",
          "disclaimerLink": "General legal-data disclosures",
          "chargeLookupTitle": "Inspect a charge's current provenance",
          "chargeLookupBody": "In the Pennsylvania charge selector, open “View current source details” for a selectable charge to see its official title, citation, source link, retrieval and currentness dates, content availability, and content hash. If current authority is unavailable, the charge is not selectable and no older provenance is shown."
        },
        "scSources": {
          "eyebrow": "South Carolina charge sources",
          "title": "How South Carolina charge sources are verified",
          "intro": "South Carolina charge records use the South Carolina Legislature's official Code of Laws chapter pages. The committed manifest preserves all 128 catalog rows, but publishes only records with complete, exact statutory support.",
          "authorityTitle": "Official authority",
          "authorityBody": "The importer retrieves South Carolina Code sections from scstatehouse.gov, verifies the section marker, official catchline, complete returned text, history evidence, requested subdivisions, retrieval metadata, and a SHA-256 content hash.",
          "failClosedTitle": "Why a charge may be unavailable",
          "failClosedBody": "If the official chapter page is unavailable, a section or title is missing, a compound charge is incomplete, the catalog code does not exactly match the citation, or the mapping is materially different, the row is withheld. Withheld South Carolina rows do not appear in selection, guidance, search, or exports.",
          "catalogTitle": "Catalog labels and aliases",
          "catalogBody": "A South Carolina plain-language label is retained only when it exactly matches the official catchline. An alias requires documented attorney approval for that specific charge; until then it is withheld. Federal concepts, Model Penal Code labels, unsupported enhancements, inferred sections, and secondary-only citations remain withheld.",
          "reviewTitle": "Source verification is not attorney approval",
          "reviewBody": "Verification confirms the official publisher, section, title, complete returned text, history evidence, retrieval metadata, and hash. It does not mean a lawyer approved the elements, mental state, grading, penalties, or currentness interpretation; those fields remain pending attorney review.",
          "linksTitle": "Review the underlying disclosures",
          "linksIntro": "Compare this explanation with the maintained source inventory, statute-link disclosure, legal-data disclosures, and South Carolina's official Code of Laws pages.",
          "officialLink": "South Carolina official Code of Laws",
          "inventoryLink": "Criminal-charge source inventory",
          "statuteLink": "Statute-link disclosure",
          "disclaimerLink": "General legal-data disclosures",
          "chargeLookupTitle": "Inspect a charge's current provenance",
          "chargeLookupBody": "In the South Carolina charge selector, open “View current source details” for a selectable charge to see its official title, citation, Code of Laws link, retrieval and currentness dates, content availability, and content hash. If current authority is unavailable, the charge is not selectable and no older provenance is shown."
        },
        "ilSources": {
          "eyebrow": "Illinois charge sources",
          "title": "How Illinois charge sources are verified",
          "intro": "Illinois charge records use the Illinois General Assembly's official Illinois Compiled Statutes static documents. The committed manifest preserves all 116 catalog rows, but publishes only records with complete, exact statutory support.",
          "authorityTitle": "Official authority",
          "authorityBody": "The importer retrieves exact Illinois Compiled Statutes sections from ilga.gov, verifies the section identity and official catchline, stores the complete returned text, records retrieval and effective-date evidence when available, and calculates a SHA-256 content hash.",
          "failClosedTitle": "Why a charge may be unavailable",
          "failClosedBody": "If an official static document is unavailable, the section or title is missing, a required subdivision is absent, the catalog code does not exactly support the cited identity, or the mapping is materially different, the row is withheld. Withheld Illinois rows do not appear in selection, guidance, search, or exports.",
          "catalogTitle": "Exact identities and aliases",
          "catalogBody": "An Illinois label is retained only when it matches the official catchline. An alias requires a documented, charge-specific attorney-approved mapping; until then it is withheld. Federal concepts, Model Penal Code labels, attempts, compound records, inferred sections, and secondary-only citations are not substituted.",
          "reviewTitle": "Source verification is not attorney approval",
          "reviewBody": "Verification confirms the official publisher, chapter, Act, section, catchline, complete returned text, retrieval metadata, and hash. It does not mean a lawyer approved the elements, mental state, grading, penalties, or currentness interpretation; those fields remain pending attorney review.",
          "linksTitle": "Review the underlying disclosures",
          "linksIntro": "Compare this explanation with the maintained source inventory, statute-link disclosure, legal-data disclosures, and the Illinois General Assembly's official resources.",
          "officialLink": "Illinois General Assembly Illinois Compiled Statutes",
          "inventoryLink": "Criminal-charge source inventory",
          "statuteLink": "Statute-link disclosure",
          "disclaimerLink": "General legal-data disclosures",
          "chargeLookupTitle": "Inspect a charge's current provenance",
          "chargeLookupBody": "In the Illinois charge selector, open “View current source details” for a selectable charge to see its official title, exact ILCS citation, source link, retrieval and currentness dates, content availability, and content hash. If current authority is unavailable, the charge is not selectable and no older provenance is shown."
        },
        "ohSources": {
          "eyebrow": "Ohio charge sources",
          "title": "How Ohio charge sources are verified",
          "intro": "Ohio charge records use the Ohio Legislative Service Commission's official Ohio Revised Code section pages. The committed manifest preserves all 115 catalog rows, but publishes only records with complete, exact statutory support.",
          "authorityTitle": "Official authority",
          "authorityBody": "The importer retrieves exact Ohio Revised Code sections from codes.ohio.gov, verifies the section identity and official catchline, stores the complete returned text, records the effective date and retrieval metadata, and calculates a SHA-256 content hash.",
          "failClosedTitle": "Why a charge may be unavailable",
          "failClosedBody": "If an official section is unavailable, the section or catchline is missing, a required subdivision is absent, the catalog code does not exactly support the citation, or the label is materially different, the row is withheld. Withheld Ohio rows do not appear in selection, guidance, search, or exports.",
          "catalogTitle": "Exact identities and aliases",
          "catalogBody": "An Ohio label is retained only when it matches the official catchline. No Ohio aliases are published without a documented, charge-specific attorney-approved mapping. Federal concepts, Model Penal Code labels, attempts, compound records, inferred sections, and secondary-only citations remain withheld.",
          "reviewTitle": "Source verification is not attorney approval",
          "reviewBody": "Verification confirms the official publisher, section, catchline, complete returned text, effective-date evidence, retrieval metadata, and hash. It does not mean a lawyer approved the elements, mental state, grading, penalties, or currentness interpretation; those fields remain pending attorney review.",
          "linksTitle": "Review the underlying disclosures",
          "linksIntro": "Compare this explanation with the maintained source inventory, statute-link disclosure, legal-data disclosures, and Ohio's official Revised Code resources.",
          "officialLink": "Ohio Revised Code: Ohio Laws",
          "inventoryLink": "Criminal-charge source inventory",
          "statuteLink": "Statute-link disclosure",
          "disclaimerLink": "General legal-data disclosures",
          "chargeLookupTitle": "Inspect a charge's current provenance",
          "chargeLookupBody": "In the Ohio charge selector, open “View current source details” for a selectable charge to see its official catchline, exact Ohio Revised Code citation, source link, retrieval and effective dates, content availability, and content hash. If current authority is unavailable, the charge is not selectable and no older provenance is shown."
        },
        "gaSources": {
          "eyebrow": "Georgia charge sources",
          "title": "Why Georgia charges are currently withheld",
          "intro": "The Georgia inventory preserves all 129 catalog rows, but no Georgia row is published as current authority yet. The Georgia General Assembly public API exposes code-title metadata, not the complete current codified section text needed for a trustworthy match.",
          "authorityTitle": "Official-source boundary",
          "authorityBody": "The review checked the Georgia General Assembly's public API and official code-access path. The public API does not provide a stable per-section text document, while the Official Code of Georgia Annotated section service requires authenticated Lexis access. No secondary site is used as a substitute.",
          "failClosedTitle": "Why every current row is withheld",
          "failClosedBody": "Until exact official section identity, matching title, complete text, currentness metadata, a current official link, and provenance can be verified, every Georgia row remains unavailable. Withheld rows do not appear in charge selection, guidance, search, or exports.",
          "catalogTitle": "No secondary-source substitution",
          "catalogBody": "Justia, OpenLaws, pattern jury instructions, Model Penal Code descriptions, training-data mappings, inferred sections, compound records, federal concepts, and placeholders are not treated as Georgia statutory authority.",
          "reviewTitle": "A source limitation is not a legal conclusion",
          "reviewBody": "This boundary means only that the current public source contract cannot support a verified catalog record. It is not legal advice and does not determine whether a Georgia offense exists or applies; attorneys should consult the current official code.",
          "linksTitle": "Review the underlying disclosures",
          "linksIntro": "Use the Georgia General Assembly's official site for current legislative information. The catalog will publish a Georgia charge only after the required official section evidence is available.",
          "officialLink": "Georgia General Assembly",
          "inventoryLink": "Criminal-charge source inventory",
          "statuteLink": "Statute-link disclosure",
          "disclaimerLink": "General legal-data disclosures",
          "chargeLookupTitle": "Inspect Georgia authority status",
          "chargeLookupBody": "The Georgia status endpoint reports the committed manifest boundary. Because all current Georgia rows are withheld, the charge provenance endpoint returns no current authority instead of exposing legacy or secondary links."
        },
          "labels": { "coverage": "Coverage / count", "freshness": "Freshness", "sourcePath": "Source path", "sourceType": "Source type", "sources": "Named sources", "citations": "Citation / reference format", "providerDisclosure": "Provider disclosure", "limitation": "Limitation" },
        "sourceTypes": {
          "primaryLegalText": "Primary legal text",
          "secondaryResearch": "Secondary research",
          "synthesizedResearch": "Synthesized educational content",
          "publicDirectory": "Public directory or resource",
          "externalProvider": "External provider",
          "mixedResearch": "Mixed legal research"
        },
        "confidence": {
          "primary": "Primary-source checked",
          "secondary": "Secondary-source checked",
          "synthesized": "Synthesized / general",
          "availability": "Link / availability check",
          "conditional": "Conditional provider check",
          "mixed": "Mixed evidence"
        },
        "confidenceDescription": {
          "primary": "Specific government or primary legal text was checked for the stated records.",
          "secondary": "Public research or specialist directories support the records; coverage is not a legal opinion.",
          "synthesized": "Plain-language or editorial content assembled from general legal sources; do not cite it as a statute.",
          "availability": "A link, contact, or directory record was checked. This does not prove eligibility or current operations.",
          "conditional": "A provider can validate a request when available; the result depends on the provider, inputs, and service status.",
          "mixed": "Different parts of this dataset use different evidence levels; read the limitation and evidence note."
        },
        "coverage": {
          "federalStatutes": "{{count}} federal entries in the maintained seed set.",
          "charges": "{{count}} charge records; tier order is felony / misdemeanor / infraction. California records with alternatives count under the highest listed tier, including conditional branches; this does not predict the charge or sentence in an individual case.",
          "explanations": "{{count}} explanation entries have a recorded source; jurisdiction overlays are additional and not uniform.",
          "procedure": "{{count}} jurisdictions (total / medium-confidence records).",
          "collateral": "{{count}} stored jurisdiction records (collateral / driver’s-license / immigration / registry). Registry totals count research records, not verified guidance coverage.",
          "rights": "General constitutional-rights summaries; no uniform state-by-state coverage claim.",
          "expungement": "{{count}} jurisdiction records, including federal.",
          "diversion": "{{count}} programs (total / currently active).",
          "legalAid": "{{count}} directory records (organizations / jurisdiction labels).",
          "glossary": "{{count}} glossary terms.",
          "courtServices": "{{count}} court-system entries.",
          "statuteLinks": "{{count}} jurisdiction URL configurations.",
          "detention": "{{count}} facility records (facilities / states).",
          "consulates": "{{count}} country contact records.",
          "publicResources": "Public-resource links used by support and resource pages; no completeness claim.",
          "juryInstructions": "Selected instruction series and references; not all charges or jurisdictions.",
          "validation": "Three external validation or lookup services are documented.",
          "statistics": "Named statistical publications; no live BJS feed is active.",
          "ai": "One external AI provider is documented."
        },
        "items": {
          "federalStatutes": { "title": "Federal statutes", "summary": "A small seed set of federal statutory entries used as a starting point for federal-law references.", "freshness": "Source index reviewed July 2026; check the current code.", "limitation": "The seed set is not the entire U.S. Code and a live URL does not establish that a provision applies.", "evidence": "Entries cite Cornell Legal Information Institute text. This is a primary-text path, not attorney sign-off." },
          "charges": { "title": "Criminal charges", "summary": "The charge catalog organizes common offense names, classifications, and citations across states, territories, D.C., and federal jurisdiction.", "freshness": "Count is read from the maintained charge export.", "limitation": "The catalog is curated and partly synthesized. Some codes are organizational placeholders; verify every citation in the current official code.", "evidence": "The maintained export contains 7,155 records: 3,772 felony, 3,322 misdemeanor, and 61 infraction records across 57 jurisdiction codes." },
          "explanations": { "title": "Charge explanations", "summary": "Plain-language explanations connect selected charge patterns to terms, degree context, and jurisdiction-specific detail.", "freshness": "Source fields and overlays are read from the maintained exports.", "limitation": "Only 49 of 60 base explanations have a recorded source field. Overlay coverage varies; the remaining explanations are general rather than silently treated as state law.", "evidence": "The export has 60 base explanations and 2,818 jurisdiction overlay records. A recorded source still requires checking the cited current law." },
          "procedure": { "title": "Procedure and deadline rules", "summary": "Arraignment, bail, speedy-trial, phone-call, and selected pretrial timing rules feed the case timeline and guidance.", "freshness": "Source index says the jurisdiction pass was re-verified July 2026.", "limitation": "There are 57 entries: 52 high-confidence state/D.C./federal records and five medium-confidence territory records. Preliminary-hearing and discovery fields include estimates.", "evidence": "The maintained rules distinguish record confidence from estimated fields. Estimates are not guarantees and local orders can control." },
          "collateral": { "title": "Collateral consequences", "summary": "State-level voting, employment, benefits, housing, licensing, immigration, registry, and deadline information.", "freshness": "Most maintained records are dated March 2026; check the record and current law.", "limitation": "Consequences can depend on offense, sentence, supervision, agency rules, and facts not represented here.", "evidence": "The maintained exports cover 51 jurisdiction keys across multiple consequence families with mixed confidence." },
          "rights": { "title": "Constitutional rights", "summary": "General educational summaries of rights such as silence, counsel, search, and speedy trial.", "freshness": "Static editorial content; no universal currentness claim.", "limitation": "Broad summaries have exceptions and state-specific procedures. They are not a complete constitutional or case-law database.", "evidence": "The page points to Constitution Congress and related public legal materials; users should confirm the rule in the governing jurisdiction." },
          "expungement": { "title": "Expungement and record relief", "summary": "Jurisdiction-specific eligibility summaries distinguish expungement, sealing, set-aside, and other forms of record relief.", "freshness": "Entries carry individual update dates; older records need re-checking.", "limitation": "Eligibility, fees, waiting periods, and forms change. A listed rule is not an eligibility determination.", "evidence": "The maintained export has 52 jurisdiction records and records the source citations and update date where available." },
          "diversion": { "title": "Diversion programs", "summary": "A directory of statewide and local diversion or problem-solving programs used in resource searches.", "freshness": "Selected listings were reviewed in November 2026. Other records may be older.", "limitation": "The 110 records are not a complete directory. URL checks cannot establish eligibility, funding, intake, hours, or continued operation.", "evidence": "108 records are currently marked active in the export. Sources include NADCP, NDAA, courts, prosecutors, and other public agencies." },
          "legalAid": { "title": "Legal-aid organizations", "summary": "Seeded public-defender, immigration, civil legal-aid, and federal defender directory records.", "freshness": "Dataset header says last updated March 2026; check the organization directly.", "limitation": "A directory record or working link does not mean the organization accepts this case, serves this person, or has capacity.", "evidence": "The maintained seed contains 198 organizations across 55 jurisdiction labels and draws on EOIR, LSC, public defender, and federal defender sources." },
          "glossary": { "title": "Legal glossary", "summary": "Plain-language definitions for legal terms used in the product.", "freshness": "Count and terms are read from the maintained glossary export.", "limitation": "Definitions are educational summaries and may omit jurisdiction-specific meanings or exceptions.", "evidence": "The maintained glossary contains 50 terms with optional source links and per-term dates." },
          "courtServices": { "title": "Court services and locator links", "summary": "Official court-system websites and locator paths help users find local court information.", "freshness": "The maintained court map is documented as verified January 2025; links can change.", "limitation": "A court homepage or locator is not a local-rule database and does not confirm a deadline or service availability.", "evidence": "The export has 52 court-system entries. Local rules and clerk instructions must be confirmed with the court." },
          "statuteLinks": { "title": "Statute-link configurations", "summary": "Jurisdiction-specific URL generation and citation paths used to find public statute text.", "freshness": "URL configurations are checked by link-review scripts; check the current page.", "limitation": "A responding URL is an availability signal, not substantive verification. Mirrors and redirects may not be current or official.", "evidence": "The maintained configuration covers 52 jurisdiction keys and records different official or secondary paths by jurisdiction." },
          "detention": { "title": "Detention facilities", "summary": "Public contact and facility information used for detention-resource searches.", "freshness": "Directory data can change without notice; call the facility or agency.", "limitation": "A listed facility is not proof that a person is held there, that visitation is available, or that contact information is current.", "evidence": "The maintained export lists 29 facilities across 13 states and uses public ICE and FOIA-related research." },
          "consulates": { "title": "Consulate contacts", "summary": "Country-level consular contact records for family-preparedness and emergency-resource flows.", "freshness": "Contact details can change; use the country’s official source before calling.", "limitation": "A contact record does not promise emergency response, legal representation, or assistance in a particular case.", "evidence": "The maintained export has 20 country records with a main website and consulate contact." },
          "publicResources": { "title": "Other public resources", "summary": "National resource links such as 211, HUD, EEOC, reentry, and community-support organizations.", "freshness": "Links are reviewed periodically, not continuously.", "limitation": "This is a curated set, not a complete resource directory; geography, eligibility, and availability vary.", "evidence": "The internal source index names the public organizations and their intended use. Link checks do not verify service quality or eligibility." },
          "juryInstructions": { "title": "Jury-instruction references", "summary": "Selected instruction-series names, numbers, and public document paths associated with charge records.", "freshness": "Coverage is maintained selectively and should be checked against the issuing court.", "limitation": "Some series are paywalled and not all charges or jurisdictions have an instruction reference.", "evidence": "The overlay contains selected instruction references; a citation number is not proof that the current instruction has that wording." },
          "validation": { "title": "External validation services", "summary": "Optional provider lookups support citation, case-law, statute, and municipal-ordinance checks.", "freshness": "Provider availability and responses can change at request time.", "limitation": "Conditional validation is not guaranteed legal accuracy. Provider coverage, authentication, rate limits, and query quality affect results.", "evidence": "The documented services include CourtListener, OpenLaws, and LOCUS-v1. LOCUS is supplementary for local ordinances only." },
          "statistics": { "title": "Statistics cited in content", "summary": "Public statistical references used in educational and support content, separate from the legal-rule datasets.", "freshness": "Statistics can age even when the publication remains available; the cited edition matters.", "limitation": "BJS analytics and live crime-statistics APIs are not active product data sources. Historical statistics do not predict an individual case.", "evidence": "Named references include the U.S. Sentencing Commission FY 2024 Sourcebook and BJS studies on felony defendants and pretrial detention; check the cited publication for scope and date." },
          "ai": { "title": "AI guidance provider", "summary": "Disclosure of the external provider used for case guidance, summaries, and document assistance.", "freshness": "Provider and model details can change; review the current product disclosure.", "limitation": "AI output may be incomplete, estimated, mistranslated, or wrong. It is not a lawyer, legal advice, or a substitute for the cited source.", "evidence": "Provider: Anthropic Claude Sonnet 4 (claude-sonnet-4-6) via API. Before processing, OpenDefender attempts to redact common identifiers such as names, phone numbers, addresses, and Social Security numbers, but redaction may miss details. API prompts are not used to train models; Anthropic generally deletes API inputs and outputs within 30 days, with safety and legal exceptions. OpenDefender keeps case and feedback records temporarily in server memory, generally expiring within 6 hours or on restart. This is not attorney-client privileged." }
        }
      }
    },
    "publicDefenderSearch": {
      "title": "Find Public Defender Offices",
      "inputLabel": "Enter ZIP Code",
      "inputPlaceholder": "Enter 5-digit ZIP code",
      "searchButton": "Search",
      "searching": "Searching...",
      "noResults": "No public defender offices found within 50 miles. Try a different ZIP code or contact your local courthouse for information.",
      "error": "Please enter a valid 5-digit ZIP code",
      "errorGeneral": "Unable to search for offices. Please try again or contact your local court for information.",
      "county": "County",
      "milesAway": "mi away",
      "address": "Address",
      "phone": "Phone",
      "email": "Email",
      "hours": "Hours",
      "services": "Services",
      "directions": "Directions"
    },
    "legalAidSearch": {
      "title": "Find Legal Aid Organizations",
      "inputLabel": "Enter ZIP Code",
      "inputPlaceholder": "Enter 5-digit ZIP code",
      "searchButton": "Search",
      "searching": "Searching...",
      "noResults": "No legal aid organizations found within 100 miles. Try a different ZIP code or contact your state bar association.",
      "error": "Please enter a valid 5-digit ZIP code",
      "errorGeneral": "Unable to search for organizations. Please try again or contact your local bar association.",
      "servicesOffered": "Services Offered",
      "alertMessage": "These organizations focus on criminal justice and immigration legal assistance. Services are often free or low-cost for those who qualify.",
      "resultsFound": "Found {{count}} organization{{plural}} near you"
    },
    "searchResults": {
      "foundOffices": "Found {{count}} office{{plural}} near you"
    }
  },
  "disclosure": {
    "label": "Important legal information",
    "summary": "OpenDefender provides general educational information from public legal sources, curated datasets, and sometimes AI-generated text, not legal advice. Information may be incomplete, estimated, or outdated. Verify important details, deadlines, and citations with an attorney or official source."
  },
  "footer": {
    "tagline": "We help people understand their rights and find free legal information.",
    "legalResources": "Legal Resources",
    "knowYourRights": "Know Your Rights",
    "courtProcedures": "Court Procedures",
    "legalGlossary": "Legal Glossary",
    "recordExpungement": "Record Expungement",
    "friendsFamily": "For Friends & Family",
    "courtRecords": "Find Court Records",
    "getHelp": "Get Help",
    "getCaseGuidance": "Get Case Roadmap",
    "immigrationEnforcement": "Immigration Enforcement",
    "diversionPrograms": "Diversion Programs",
    "findLocalCourts": "Find Local Courts",
    "findPublicDefender": "Find Public Defender",
    "legalAidOrgs": "Legal Aid Organizations",
    "about": "About",
    "ourMission": "Our Mission",
    "developmentRoadmap": "Development Roadmap",
    "privacyPolicy": "Privacy Policy",
    "noticeDisclaimers": "Notice & Disclaimers",
    "rightToCounsel": "Right to Counsel",
    "forDevelopers": "For Developers",
    "viewOnGithub": "View on GitHub",
    "viewOnX": "Follow on X",
    "privacyFirst": "Privacy First",
    "copyright": "© 2026 OpenDefender. Not a substitute for professional legal advice.",
    "legalDisclaimer": "General legal information only — not a substitute for professional legal advice. Always consult a qualified attorney for your specific situation."
  },
  "directory": {
    "hero": {
      "title": "Site Directory",
      "subtitle": "Every page on OpenDefender, organized by what you need."
    }
  },
  "beta": {
    "label": "Beta",
    "messageFull": "Our guidance is carefully researched, but we're still refining features based on user feedback.",
    "messageShort": "We're still refining features based on feedback."
  },
  "common": {
    "close": "Close",
    "cancel": "Cancel",
    "submit": "Submit",
    "search": "Search",
    "loading": "Loading...",
    "error": "Error",
    "success": "Success",
    "email": "Email",
    "phone": "Phone",
    "address": "Address",
    "name": "Name",
    "description": "Description",
    "learnMore": "Learn More",
    "getStarted": "Get Started",
    "back": "Back",
    "next": "Next",
    "save": "Save",
    "important": "Important",
    "privacyFirst": "Privacy First",
    "backToHome": "Back to Home",
    "skipToContent": "Skip to main content"
  },
  "support": {
    "title": "Support Resources",
    "subtitle": "Practical help for life challenges during your case",
    "description": "Facing legal challenges affects every part of your life. These resources can help you manage day-to-day concerns so you can focus on your case.",
    "viewResources": "View resources",
    "availableNow": "Available Now",
    "comingSoon": "Coming soon",
    "groups": {
      "dailyLife": "Daily Life",
      "legalCourt": "Legal & Court",
      "health": "Health & Wellbeing"
    },
    "backToSupport": "Back to Support",
    "startHere": "Start Here",
    "nextStep": "Start with the first step",
    "practicalSteps": "Practical steps",
    "helpfulResources": "Helpful Resources",
    "pageSections": "On this page",
    "topicDirectory": "Browse support topics",
    "partners": "Community partners",
    "faqs": "FAQs",
    "startHereCard": {
      "heading": "Not sure where to start?",
      "callout": "Call or text 211",
      "calloutDesc": "211 connects you to local services for housing, food, health care, and benefits — free, 24/7, in every state. It's the fastest way to find what's available near you.",
      "eligibilityNote": "Some programs ask about open cases or prior convictions. It's worth a call to ask — many are more flexible than their intake staff first suggests."
    },
    "screenerCallout": {
      "heading": "Just arrested or recently charged?",
      "body": "Check what's at risk right now — housing, job, benefits, family — and get a personalized list of next steps before your first court date."
    },
    "relatedResources": "Related Resources",
    "visitWebsite": "Visit website",
    "free": "Free",
    "resourceType": {
      "national": "National",
      "state": "State",
      "local": "Local",
      "online": "Online"
    },
    "priority": {
      "high": "Priority",
      "medium": "Helpful",
      "low": "Optional"
    },
    "faq": {
      "title": "Common Questions"
    },
    "tips": {
      "title": "Helpful Tips"
    },
    "note": {
      "title": "Note:",
      "content": "These resources are for general information only and do not constitute legal advice. Every situation is different. If you have specific questions, please consult with a licensed attorney."
    },
    "disclaimer": "This information is for general educational purposes only and does not constitute legal, financial, medical, or professional advice. Resources listed are third-party organizations not affiliated with OpenDefender. We do not guarantee the accuracy or availability of external resources. Always verify information and consult appropriate professionals for your specific situation.",
    "relatedLinks": {
      "employment": "Employment Support",
      "finances": "Financial Help",
      "courtLogistics": "Court Logistics",
      "mentalHealth": "Mental Health & Treatment",
      "process": "Criminal Process",
      "rights": "Your Rights",
      "courtLocator": "Find Your Court",
      "publicDefender": "Find Legal Aid",
      "familyFriends": "For Family & Friends",
      "transportation": "Transportation Help",
      "childcare": "Childcare Support",
      "housing": "Housing Help",
      "familyCare": "Family Care Support",
      "reputation": "Reputation & Records",
      "recordClearing": "Record Clearing Screener"
    },
    "employment": {
      "overview": "Facing criminal charges can create uncertainty about your job. Understanding your rights and planning ahead can help protect your employment while you focus on your case.",
      "actions": {
        "knowRights": {
          "title": "Know your workplace rights",
          "description": "In most states, employers cannot automatically fire you for being arrested (an arrest is not a conviction). However, policies vary. Review your employment contract and company handbook.",
          "timeframe": "This week"
        },
        "reviewPolicy": {
          "title": "Review your company's policy",
          "description": "Look for policies on background checks, absences, and how your employer handles pending charges. HR can provide this information without you disclosing details.",
          "timeframe": "This week"
        },
        "document": {
          "title": "Document everything",
          "description": "Keep records of any work-related communications, performance reviews, and attendance. This protects you if issues arise later."
        },
        "planAbsence": {
          "title": "Plan for court absences",
          "description": "You may need time off for court dates. Consider using PTO, requesting unpaid leave, or working with your attorney to schedule hearings when possible."
        }
      },
      "resources": {
        "eeoc": {
          "description": "Federal agency enforcing workplace discrimination laws. Provides guidance on your rights if you face employment discrimination."
        },
        "nelp": {
          "description": "Advocates for policies that create good jobs and improve employment standards, especially for low-wage workers."
        },
        "workplaceFairness": {
          "description": "Free information about employment rights, including wrongful termination, discrimination, and leave policies."
        },
        "legalAidWork": {
          "description": "Provides free legal assistance on employment issues including wrongful termination and workplace discrimination."
        },
        "careerOneStop": {
          "description": "U.S. Department of Labor resource for job searching, training, and career development if you need to find new employment."
        },
        "jobCenters": {
          "description": "Free local services including job search assistance, resume help, and connections to training programs."
        }
      },
      "faq": {
        "q1": {
          "question": "Can I be fired for being arrested?",
          "answer": "It depends on your state and employer. Most states are 'at-will' employment, meaning employers can fire for many reasons. However, some states have laws protecting employees from discrimination based on arrest records (not convictions). Public sector jobs often have more protections. Check your state's laws and your employment contract."
        },
        "q2": {
          "question": "Do I have to tell my employer about my case?",
          "answer": "Generally, you're not required to volunteer information about pending charges unless your employment contract or company policy specifically requires it. However, if asked directly on a job application or by HR, lying could be grounds for termination. Consult an attorney if you're unsure."
        },
        "q3": {
          "question": "What if my job requires a background check?",
          "answer": "Many employers conduct background checks. Arrests (not convictions) may not appear on all checks, and some states limit what employers can consider. If your case is dismissed or you're acquitted, you may be able to have records sealed. An attorney can advise on your specific situation."
        },
        "q4": {
          "question": "Can I get time off for court appearances?",
          "answer": "Many states have laws protecting employees who are summoned to court as jurors or witnesses. Some also protect defendants. Check your state's laws and consider using PTO, FMLA (if applicable), or negotiating with your employer."
        }
      },
      "tips": {
        "tip1": "Don't discuss your case details with coworkers — keep conversations professional",
        "tip2": "Save copies of performance reviews and positive feedback from before your case",
        "tip3": "If you're job hunting, research 'ban the box' laws in your state that limit when employers can ask about criminal history",
        "tip4": "Consider consulting an employment attorney if you believe you're being treated unfairly at work"
      },
      "courtTimeOff": {
        "sectionTitle": "Court Time Off Templates",
        "sectionDescription": "These templates are written for employees requesting time off from an employer. If you're self-employed, a gig worker, or a contractor, adapt the language to notify a client or platform of your unavailability — the core information is the same. Copy and personalize the template that fits your situation.",
        "tipLabel": "Tip",
        "copyButton": "Copy to Clipboard",
        "copied": "Copied!",
        "printButton": "Print",
        "personalizeNote": "Replace the [bracketed] text with your own information before sending.",
        "emailTemplates": {
          "title": "Email Templates",
          "formal": {
            "label": "Formal Email to Manager/HR",
            "subject": "Subject: Request for Time Off — Court Appearance on [Date]",
            "body": "Dear [Manager's Name / HR Department],\n\nI am writing to request time off on [date(s)] due to a required court appearance. I anticipate being unavailable from [start time] to [end time].\n\nI understand this may affect my regular duties and am happy to:\n• Complete any urgent tasks before my absence\n• Arrange coverage with a colleague\n• Make up the time on [alternative date/time]\n\nPlease let me know what documentation you may need. I can provide a court notice or summons if required.\n\nThank you for your understanding. I am committed to minimizing any disruption to the team.\n\nSincerely,\n[Your Name]\n[Your Position]\n[Date]"
          },
          "brief": {
            "label": "Brief Email to Direct Supervisor",
            "subject": "Subject: Time Off Needed — [Date]",
            "body": "Hi [Supervisor's Name],\n\nI need to request [the day off / a few hours off] on [date] for a personal legal matter that requires my presence at the courthouse.\n\nI plan to [arrive late / leave early / be out all day] and will make sure my work is covered. I can [come in early the next day / stay late / work remotely] to make up the time.\n\nPlease let me know if you need anything from me ahead of time.\n\nThank you,\n[Your Name]"
          },
          "multipleDate": {
            "label": "Multiple Court Dates Request",
            "subject": "Subject: Upcoming Scheduled Absences — Court Obligations",
            "body": "Dear [Manager's Name / HR Department],\n\nI am writing to let you know about several upcoming dates when I will need time off for required court appearances:\n\n• [Date 1] — [estimated time away, e.g., full day or morning only]\n• [Date 2] — [estimated time away]\n• [Date 3] — [estimated time away]\n\nThese dates are set by the court and I am unable to reschedule them. I want to plan ahead so my responsibilities are covered:\n\n• I will complete any urgent assignments before each absence\n• I can coordinate with [colleague's name] for coverage\n• I am available to make up time as needed\n\nPlease let me know what documentation or advance notice you require. I appreciate your flexibility and will keep you updated if any dates change.\n\nSincerely,\n[Your Name]\n[Your Position]"
          }
        },
        "callScripts": {
          "title": "Phone Call Scripts",
          "description": "If you prefer to call rather than email, here are scripts to guide your conversation.",
          "manager": {
            "label": "Calling Your Manager",
            "script": "Hi [Manager's Name], this is [Your Name]. Do you have a minute to talk?\n\nI need to let you know that I have a required court appearance on [date] and will need [the day off / time off from ___ to ___].\n\nI wanted to give you as much notice as possible so we can plan for coverage. I can [finish my current tasks early / ask a coworker to cover / make up the hours].\n\nIs there a form I need to fill out or anything you need from me?\n\nThank you for understanding. I'll keep you posted if anything changes."
          },
          "hr": {
            "label": "Calling HR / Human Resources",
            "script": "Hello, my name is [Your Name] from [department]. I'm calling because I need to request time off for a court appearance on [date].\n\nCould you let me know:\n• What is the process for requesting this type of leave?\n• Do I need to submit any documentation, like a court notice?\n• Will this be taken from my PTO, or is there a separate policy for court appearances?\n\nI appreciate your help. Could you also email me any forms I need to fill out? My email is [your email]."
          },
          "tips": {
            "label": "Tips for the Call",
            "items": {
              "tip1": "Keep it brief — you do not need to share details about your case",
              "tip2": "Focus on logistics: when you'll be out and how you'll handle your work",
              "tip3": "Ask about the leave policy — you may be covered by state law",
              "tip4": "Take notes on what they tell you and follow up in writing",
              "tip5": "Stay calm and professional — this is a normal workplace request"
            }
          }
        },
        "legalRights": {
          "title": "Know Your Rights",
          "description": "Many states have laws that protect employees who need time off for court. Here are key things to know:",
          "rights": {
            "r1": "Most states require employers to give time off for jury duty and witness subpoenas — check if your state also covers defendants",
            "r2": "Your employer generally cannot fire you for responding to a court order or subpoena",
            "r3": "Some states require employers to provide paid leave for court appearances",
            "r4": "If your employer retaliates against you for attending court, document everything and contact an employment attorney",
            "r5": "You can ask your attorney to help schedule hearings around your work schedule when possible"
          }
        }
      }
    },
    "finances": {
      "navigation": {
        "quick-actions": "Quick Actions",
        "benefits": "Benefits",
        "court-fees": "Court Fees",
        "resources": "Resources",
        "faqs": "FAQs & Tips"
      },
      "overview": "Legal cases can strain your finances through attorney fees, fines, lost work time, and more. Understanding your options for managing these costs can reduce stress and help you focus on your case.",
      "nextStep": "Start with quick actions",
      "actions": {
        "assessCosts": {
          "title": "Assess potential costs",
          "description": "Common expenses include bail/bond, attorney fees, court fees, fines, probation costs, and lost wages. Making a list helps you plan and prioritize.",
          "timeframe": "This week"
        },
        "explorePD": {
          "title": "Explore public defender or legal aid",
          "description": "If you cannot afford an attorney, the court may appoint a public defender at no cost. You request this from the judge at your first court appearance — not from the public defender's office directly. Income limits vary by jurisdiction.",
          "timeframe": "Immediately"
        },
        "feeWaiver": {
          "title": "Ask about fee waivers",
          "description": "Many courts offer fee waivers for filing fees, fines, and other costs if you demonstrate financial hardship. Ask the court clerk for waiver forms."
        },
        "paymentPlan": {
          "title": "Request a payment plan",
          "description": "Courts often allow payment plans for fines and fees. This can make costs more manageable and help you avoid additional penalties for non-payment."
        },
        "emergencyAid": {
          "title": "Look into emergency assistance",
          "description": "Local nonprofits, churches, and community organizations may offer emergency assistance for rent, utilities, or food while you're dealing with legal issues."
        },
        "incomeLoss": {
          "title": "Plan for potential income loss",
          "description": "If you may lose work time, look into unemployment benefits, disability benefits (if applicable), or assistance programs to help bridge gaps."
        }
      },
      "resources": {
        "findLaw": {
          "description": "Directory of free and low-cost legal aid providers in your area, organized by state and practice area."
        },
        "lawHelp": {
          "description": "State-by-state directory of legal aid organizations that provide free legal assistance to low-income individuals."
        },
        "benefits": {
          "description": "Official U.S. government tool to check eligibility for federal, state, and local benefit programs including food assistance, healthcare, and housing."
        },
        "unitedWay": {
          "description": "Call or text 211 to connect with local resources for food, utilities, rent assistance, and other basic needs in your community."
        },
        "modestMeans": {
          "description": "State bar programs connecting moderate-income clients with attorneys who offer reduced-rate services."
        },
        "cfpb": {
          "description": "Federal agency offering tools and guides for managing debt, understanding credit, and dealing with debt collectors."
        }
      },
      "faq": {
        "q1": {
          "question": "How do I know if I qualify for a public defender?",
          "answer": "Eligibility is based on income and assets. There is no single national standard — thresholds vary by state and court, generally ranging from 125% to 250% of the federal poverty level. The court will ask about your finances at your first appearance. Be prepared with pay stubs, tax returns, or proof of benefits. When in doubt, apply — courts determine eligibility individually."
        },
        "q2": {
          "question": "What if I can't pay fines or fees?",
          "answer": "Courts cannot jail you simply for being unable to pay. If you genuinely cannot afford payments, ask for a fee waiver, payment plan, or community service alternative. Document your financial hardship and bring proof to court."
        },
        "q3": {
          "question": "Can legal costs affect my credit?",
          "answer": "Court fines and fees sent to collections can affect your credit. Some jurisdictions are moving away from this practice. If you're struggling, ask about payment plans before accounts go to collections."
        },
        "q4": {
          "question": "Are there programs to help pay bail?",
          "answer": "Yes, bail funds and community bail organizations exist in many areas. Some provide assistance for those who cannot afford bail. Search for 'bail fund' plus your city or state to find local options."
        }
      },
      "tips": {
        "tip1": "Keep all receipts and documentation of payments made toward your case",
        "tip2": "Don't borrow from predatory lenders or take on high-interest debt — explore all other options first",
        "tip3": "If you receive a bill you can't pay, contact the court immediately rather than ignoring it",
        "tip4": "Ask your attorney about expungement options that might help with future employment and housing"
      },
      "benefits": {
        "sectionTitle": "If you receive government benefits",
        "sectionSubtitle": "Confinement, a conviction or a household change can affect benefits differently. Check each program separately.",
        "snap": {
          "name": "SNAP (Food Assistance)",
          "what": "A person receiving most meals in custody generally cannot participate in SNAP. Other eligible household members can still receive benefits.",
          "action": "Report household changes as your state requires. After release, ask whether to update the household case or apply again."
        },
        "medicaid": {
          "name": "Medicaid",
          "what": "Incarceration alone does not end Medicaid eligibility. Services payable during custody are limited, with exceptions.",
          "action": "Contact your state Medicaid office before or after release to check enrollment and restore access to care."
        },
        "tanf": {
          "name": "TANF (Cash Assistance)",
          "what": "Federal law bans lifetime TANF receipt for people convicted of certain drug felonies, though many states have opted out of this ban. Your eligibility depends on your state and the nature of your conviction.",
          "action": "Call 211 or your local Department of Social Services to confirm your state's rules. Do not assume you are ineligible without checking."
        },
        "socialSecurity": {
          "name": "Social Security, SSI, and SSDI",
          "what": "SSI payments stop for each full calendar month in custody, including pretrial detention. After 12 consecutive months of suspension, a new application is generally required. SSDI payments stop after conviction and more than 30 consecutive days of confinement; eligible family members can continue receiving their own payments.",
          "action": "Notify your local Social Security office before or immediately after release. Bring your release documents. Reinstatement can take several weeks, so start early."
        },
        "banking": {
          "name": "Banking access",
          "what": "If you lost access to a bank account, or never had one, direct deposit for benefits and employment requires a bank account in most cases.",
          "action": "Community credit unions and many banks offer 'second chance' checking accounts for people with past financial issues. Call 211 to find one near you."
        }
      },
      "courtFees": {
        "sectionTitle": "Court Fees & Fines",
        "stateSelector": {
          "label": "Look up fees for your state",
          "placeholder": "Select a state",
          "disclaimer": "These are general ranges only. Contact your court clerk for the exact amounts that apply to your case."
        },
        "types": {
          "filing": {
            "title": "Court Filing Fees",
            "description": "Charged when a case is filed or a document submitted to the court. Applies at arraignment and various hearings.",
            "note": "Typical range: $30–$435 depending on charge type and court level."
          },
          "probation": {
            "title": "Probation Supervision Fees",
            "description": "Monthly fees charged while on probation to cover supervision costs. Some states have eliminated these fees for low-income individuals.",
            "note": "Typical range: $10–$150 per month, depending on state (44 states charge supervision fees). Some states have eliminated fees for low-income individuals. (Source: Fines and Fees Justice Center, 2022)"
          },
          "publicDefender": {
            "title": "Public Defender Fees",
            "description": "Some states charge an application fee or co-pay for public defender services. You cannot be denied a public defender solely because you can't pay this fee.",
            "note": "Range: $0–$250 depending on state and case outcome."
          },
          "restitution": {
            "title": "Restitution",
            "description": "Court-ordered payment to victims to compensate for their losses. Set at sentencing — unlike other fees, it cannot be waived, though payment plans are available.",
            "note": "Amount varies — determined by the judge based on victim's documented losses."
          },
          "labFees": {
            "title": "Crime Lab & Processing Fees",
            "description": "Fees for DNA collection, drug testing, booking, and other law enforcement processing. Often added automatically.",
            "note": "Typical range: $25–$200 per test or procedure."
          },
          "surcharges": {
            "title": "Fines & Surcharges",
            "description": "Courts impose base fines set in statute, plus mandatory state and county surcharges (penalty assessments) that can multiply the base fine significantly.",
            "note": "In some states, surcharges add 150–300% on top of the base fine amount."
          }
        },
        "waiver": {
          "title": "Getting a Fee Waiver",
          "description": "Courts must reduce or waive fees if you genuinely cannot afford them. You have to ask — it is rarely automatic.",
          "steps": [
            "Ask the court clerk for a fee waiver form. It may be called an IFP (In Forma Pauperis) application or a hardship waiver.",
            "Gather proof of income: recent pay stubs, a tax return, or a letter showing benefits (SNAP, SSI, Medicaid, etc.).",
            "Submit the form at or before your first hearing — ideally as early as possible.",
            "Court fee waiver thresholds vary by state — commonly 125–200% of the federal poverty level, but some courts use higher thresholds. When in doubt, apply and explain your situation."
          ]
        },
        "paymentPlan": {
          "title": "Setting Up a Payment Plan",
          "description": "Most courts allow payment plans — but you need to ask, usually at sentencing.",
          "tips": [
            "Request a payment plan at sentencing, before you leave the courtroom.",
            "Bring a basic written budget showing what you can realistically pay each month.",
            "Get the payment schedule in writing and keep a copy.",
            "If you miss a payment, contact the court immediately — do not wait for a warrant to be issued.",
            "You can often request a modification if your financial situation changes."
          ]
        }
      }
    },
    "courtLogistics": {
      "overview": "Knowing what to expect on your court date can help reduce anxiety and ensure you make a good impression. Here's practical guidance for navigating court appearances.",
      "actions": {
        "findCourt": {
          "title": "Find your court location",
          "description": "Verify the exact address and building. Many areas have multiple courthouses. Check your paperwork or call the clerk's office to confirm.",
          "timeframe": "Days before"
        },
        "checkDate": {
          "title": "Confirm your court date and time",
          "description": "Double-check your date, time, and courtroom number. Arrive 30-45 minutes early to allow time for parking, security, and finding your courtroom.",
          "timeframe": "Week before"
        },
        "planArrival": {
          "title": "Plan your arrival",
          "description": "Research parking options, public transit routes, and traffic patterns. Plan to arrive early — being late can result in a warrant for your arrest."
        },
        "dressCode": {
          "title": "Dress appropriately",
          "description": "Wear clean, conservative clothing. Business casual is appropriate. Avoid shorts, tank tops, flip-flops, hats, or clothing with offensive messages."
        },
        "whatToBring": {
          "title": "Know what to bring (and what not to)",
          "description": "Bring your ID, any court papers, and a notebook. Leave weapons, large bags, and prohibited items at home. Most courts prohibit cell phones in courtrooms."
        },
        "whatToExpect": {
          "title": "Understand the process",
          "description": "Check in with the court clerk when you arrive. Cases may not be heard in order. Be patient, stay quiet, and stand when the judge enters."
        }
      },
      "resources": {
        "courtLocator": {
          "description": "Our tool to find state and federal courts near you with addresses, hours, and contact information."
        },
        "usCourts": {
          "description": "Official directory of federal court websites with local rules, forms, and contact information."
        },
        "ncsc": {
          "description": "Information about state court systems including self-help resources and court process guides."
        },
        "selfHelp": {
          "description": "Many courts have self-help centers with staff who can answer procedural questions (but not give legal advice)."
        }
      },
      "faq": {
        "q1": {
          "question": "What happens if I'm late to court?",
          "answer": "Being late to court is serious. The judge may issue a bench warrant for your arrest, revoke bail, or proceed without you. If you're running late due to emergency, call the court clerk immediately. If possible, have someone appear on your behalf to explain."
        },
        "q2": {
          "question": "Can I bring my phone to court?",
          "answer": "Most courts allow phones in the building but require them to be silenced or off in courtrooms. Some courts prohibit phones entirely. Check your court's rules before going. Never use your phone in the courtroom."
        },
        "q3": {
          "question": "What should I say to the judge?",
          "answer": "Address the judge as 'Your Honor.' Speak clearly and politely. Answer questions directly without volunteering extra information. If you don't understand something, say so. Your attorney will guide you on what to say."
        },
        "q4": {
          "question": "Can family members come to court?",
          "answer": "Most court proceedings are open to the public, so family can attend. Having supportive people present can help, and judges may view it positively. They should follow the same dress code and behavior rules."
        },
        "q5": {
          "question": "What if I need an interpreter?",
          "answer": "In criminal cases, courts generally provide interpreters at no cost to people who need them; rules for other proceedings vary. The court clerk or language-access office can explain interpreter requests and timing. Availability and procedures depend on the court system and proceeding. The language-assistance section on this page includes contacts and request resources."
        }
      },
      "tips": {
        "tip1": "Do a practice drive or transit trip to the courthouse before your court date",
        "tip2": "Bring something to read — you may wait several hours before your case is called",
        "tip3": "Eat before you go — you may not be able to leave the courtroom once proceedings start",
        "tip4": "Turn off your phone completely before entering the courtroom, not just silence it",
        "tip5": "If you feel overwhelmed, it's okay to ask the judge if you can have a moment to compose yourself"
      },
      "reminders": {
        "sectionTitle": "Court Date Reminders",
        "sectionSubtitle": "Missing a court date is often a logistics problem, not an intentional choice. Simple reminders make a significant difference.",
        "researchNote": "Research from NYU, Harvard, and Stanford found that text message reminders to public defender clients significantly reduced bench warrants and pretrial incarceration. The Bail Project, which provides reminders and transportation to clients, reports that 92% of clients returned to court.",
        "servicesTitle": "Reminder services you can use",
        "bailProject": {
          "name": "The Bail Project",
          "desc": "Operates in 18+ cities and provides court date reminders plus transportation assistance. Check their site for a local chapter near you.",
          "url": "https://bailproject.org/"
        },
        "stateCourts": {
          "name": "State Court Portals",
          "desc": "Most state court systems offer online case lookup and opt-in text reminders. Search your state name plus 'court case lookup' to find your state's portal."
        },
        "pdOffice": {
          "name": "Your Public Defender's Office",
          "desc": "Ask at your first meeting whether the office sends appointment reminders. Many do."
        },
        "selfHelpTitle": "Simple steps that work",
        "selfHelpItems": [
          "Set a phone calendar reminder 1 week before, 2 days before, and the morning of your court date",
          "Ask a trusted friend or family member to remind you as well",
          "Write the date on a physical calendar at home",
          "Note your case number, courtroom, and judge's name next to the date"
        ],
        "guideLabel": "Full Court Date Tracker Guide",
        "guideDesc": "A complete guide to confirming your court date in writing, setting up reminders, finding transportation, and what to do if you have missed a date."
      },
      "requirements": {
        "sectionTitle": "What may be required of you",
        "sectionSubtitle": "Judges often attach conditions to bail, diversion, or sentences. These sections explain how to meet them correctly — choosing the wrong program is a common and costly mistake.",
        "courtOrdered": {
          "title": "Court-ordered programs",
          "context": "A judge may require you to complete a program as a condition of bail, diversion, or sentencing — DUI education, anger management, domestic violence intervention, parenting classes, and others. The critical detail: the program must be court-approved. Completing a non-approved program does not satisfy the requirement.",
          "verifyTitle": "How to verify a program is approved",
          "verifySteps": [
            "Call the court clerk's office and ask specifically: 'Is [program name] approved by this court for [your charge type]?' Get the answer in writing if possible.",
            "Ask your attorney or public defender to confirm before you enroll — this is a quick check they can do.",
            "Do not rely only on the program's own claim that they are court-approved. Verify directly with the court."
          ],
          "enrollTitle": "Questions to ask when you call to enroll",
          "enrollQuestions": [
            "Are you currently accepting new participants?",
            "What is the cost, and do you offer sliding-scale fees or waivers?",
            "How do you document and report completion to the court?",
            "What happens if I miss a session?"
          ],
          "completionTitle": "Completing the program",
          "completionNote": "Most programs issue a certificate of completion. Your attorney typically files this with the court — confirm with them that this has been done. Keep a copy for yourself."
        },
        "communityService": {
          "title": "Community service",
          "context": "Community service hours are a common requirement in diversion programs, plea deals, and sentences. Hours served at non-qualifying organizations will not count toward your requirement.",
          "findTitle": "How to find qualifying programs",
          "findSteps": [
            "Ask your probation officer or the court clerk for a list of court-approved organizations in your area.",
            "Your public defender or attorney can also request this list.",
            "If you find an organization on your own, confirm with the court or your attorney before starting."
          ],
          "docsTitle": "Documentation you will need",
          "docsNote": "Most courts require a signed letter from the organization on their letterhead confirming the dates, hours, and type of work completed. Ask for this letter before you leave on your last day — it is much harder to get later.",
          "turnedAwayNote": "If an organization cannot accept you because of your case or record, ask if they know of another program that can. Many community service providers have experience with court-mandated participants."
        },
        "propertyRetrieval": {
          "title": "Getting your property back",
          "context": "After arrest, your personal belongings — phone, wallet, keys, cash, and ID — are inventoried and held at the evidence unit of the arresting precinct. They are not held at the jail or courthouse. Many people do not know where to go, and some property is lost permanently because no one asked for it.",
          "steps": [
            "Call the evidence or property unit at the specific precinct where you were arrested. This is a different number from the main precinct line.",
            "Have your case number or booking number ready. If you don't have it, give your full legal name and the date of arrest.",
            "Ask what identification you need to bring to pick up your property. A state ID or passport is usually required.",
            "Ask about the process for any cash that was taken — this often requires a separate form or request."
          ],
          "carTitle": "If your vehicle was towed",
          "carNote": "Contact the towing company directly — not the precinct. The police can tell you which company towed the vehicle. Storage fees accumulate daily; act quickly to avoid losing the vehicle.",
          "missingNote": "If property is missing or damaged, file a formal complaint with the precinct in writing as soon as possible. Keep a copy."
        },
        "idReplacement": {
          "title": "Replacing your ID and documents",
          "context": "Your state ID or driver's license may have been taken at arrest, lost, or expired. Many services — shelters, benefit programs, job applications, and banking — require a valid ID. Replacing it early removes a barrier to almost everything else.",
          "items": [
            {
              "name": "State ID or driver's license",
              "detail": "Visit your state's Department of Motor Vehicles (DMV) in person or online. Typical cost is $10–$30. Many states waive this fee if you can show financial hardship — ask specifically about a fee waiver when you call."
            },
            {
              "name": "Social Security card",
              "detail": "Replacement is free. Apply at ssa.gov or visit your local Social Security office. You can replace up to 3 cards per year and 10 in a lifetime."
            },
            {
              "name": "Birth certificate",
              "detail": "Contact the vital records office in the state where you were born. Fees vary. Some legal aid organizations can help cover the cost if money is a barrier."
            }
          ],
          "helpNote": "If cost is a barrier to getting your ID, call 211 — local organizations sometimes help cover the fee or provide transportation to the DMV."
        }
      }
    },
    "mentalHealth": {
      "overview": "Facing legal charges is stressful and affects mental health in real ways. This page covers crisis resources, counseling, and substance use treatment. It also includes guidance on connecting to drug treatment or other programs before sentencing, which courts often consider when deciding outcomes.",
      "crisis": {
        "title": "If You're in Crisis",
        "description": "If you're having thoughts of suicide or self-harm, or are in emotional distress, help is available 24/7:",
        "hotline": {
          "name": "Suicide & Crisis Lifeline",
          "availability": "24/7, free, confidential"
        },
        "text": {
          "name": "Crisis Text Line",
          "number": "Text HOME to 741741",
          "instruction": "Text HOME to 741741"
        },
        "chat": {
          "name": "Online Chat",
          "link": "988lifeline.org/chat",
          "availability": "24/7, free, confidential"
        }
      },
      "actions": {
        "acknowledge": {
          "title": "Acknowledge your feelings",
          "description": "It's normal to feel scared, angry, ashamed, or hopeless. These feelings don't define you. Recognizing them is the first step to managing them."
        },
        "reachOut": {
          "title": "Reach out to someone you trust",
          "description": "Don't go through this alone. Talk to a friend, family member, faith leader, or counselor. Sharing your burden can provide relief and perspective."
        },
        "routine": {
          "title": "Maintain daily routines",
          "description": "Structure helps. Try to keep regular sleep schedules, eat well, exercise, and maintain work or school routines when possible."
        },
        "counseling": {
          "title": "Consider counseling",
          "description": "A therapist can provide tools for managing stress, anxiety, and depression. Many offer sliding-scale fees. Some specialize in clients facing legal issues."
        },
        "limitNews": {
          "title": "Limit case-related stress",
          "description": "It's okay to take breaks from thinking about your case. Set boundaries on how much time you spend researching or worrying. Trust your attorney to handle details."
        },
        "supportGroup": {
          "title": "Find a support group",
          "description": "Connecting with others who've been through similar experiences can reduce isolation. Look for local or online support groups."
        }
      },
      "resources": {
        "lifeline988": {
          "description": "Free, confidential crisis support available 24/7 by phone, text, or chat. Trained counselors help with emotional distress and suicidal thoughts."
        },
        "samhsa": {
          "description": "Free, confidential helpline for mental health and substance abuse information and treatment referrals, available 24/7."
        },
        "nami": {
          "description": "Nation's largest grassroots mental health organization providing support, education, and advocacy. Local chapters offer support groups and resources."
        },
        "openPath": {
          "description": "Nonprofit network of therapists offering sessions at reduced rates for those without adequate insurance coverage. Check current session rates at openpathcollective.org."
        },
        "sevenCups": {
          "description": "Free online chat with trained listeners for emotional support. Also offers affordable online therapy options."
        },
        "psychToday": {
          "description": "Searchable directory of therapists by location, specialty, and insurance. Many list sliding scale options."
        }
      },
      "faq": {
        "q1": {
          "question": "Is it normal to feel this stressed?",
          "answer": "Yes, absolutely. Facing criminal charges is one of life's most stressful experiences. Anxiety, trouble sleeping, difficulty concentrating, and mood changes are common reactions. If symptoms persist or worsen, consider talking to a mental health professional."
        },
        "q2": {
          "question": "How can I find affordable counseling?",
          "answer": "Options include: community mental health centers (sliding scale fees), Open Path Collective (reduced-rate sessions — check current pricing at openpathcollective.org), university training clinics (reduced rates), employee assistance programs (if employed), and online therapy platforms. Many therapists offer sliding scales — ask."
        },
        "q3": {
          "question": "What if I don't have insurance?",
          "answer": "Community mental health centers serve people regardless of insurance. SAMHSA's helpline can connect you with local options. Crisis lines are always free. Some areas have free walk-in counseling services."
        },
        "q4": {
          "question": "Can stress affect my case?",
          "answer": "Chronic stress can impair decision-making and memory, making it harder to participate in your defense. Taking care of your mental health isn't selfish — it helps you be more present and effective in dealing with your case."
        }
      },
      "tips": {
        "tip1": "Physical activity — even a short walk — can significantly reduce stress and anxiety",
        "tip2": "Limit alcohol and caffeine, which can worsen anxiety and interfere with sleep",
        "tip3": "Practice simple breathing exercises: breathe in for 4 counts, hold for 4, out for 4",
        "tip4": "Write down your worries — getting them out of your head can provide relief",
        "tip5": "Remember: your current situation is temporary. Many people have gone through this and come out the other side"
      }
    },
    "personalHealth": {
      "overview": "A legal case can disrupt your healthcare routines. Planning ahead for your medications and health needs matters whether you're managing care at home or dealing with the possibility of custody. This guide covers both situations.",
      "actions": {
        "listMedications": {
          "title": "Make a complete medication list",
          "description": "Write down every prescription medication you take — name, dose, frequency, and the prescribing doctor. Include vitamins and supplements. Keep a copy with your attorney and a trusted family member.",
          "priority": "high",
          "timeframe": "This week"
        },
        "contactDoctor": {
          "title": "Talk to your doctor before any court date",
          "description": "Let your doctor know about your legal situation. They can write a letter confirming medical necessity, issue extra refills, and advise what happens if doses are missed. This is especially important for psychiatric medications, seizure medications, and insulin.",
          "priority": "high",
          "timeframe": "Before your next court date"
        },
        "notifyJailHealth": {
          "title": "If in custody: notify jail health staff at intake",
          "description": "If you are booked into jail, tell medical staff your medications as soon as possible during intake. Ask about the facility's policy for continuing prescriptions. Jails are required to provide medically necessary medications. If you are not in custody, focus on the steps above to maintain your medications at home.",
          "priority": "high"
        },
        "getRefills": {
          "title": "Fill prescriptions before critical dates",
          "description": "Make sure your prescriptions are filled at least 30 days before any court date where incarceration is possible. Ask your pharmacy about medication synchronization to get all prescriptions on the same refill cycle.",
          "priority": "medium",
          "timeframe": "At least 30 days ahead"
        },
        "substanceSupport": {
          "title": "Get substance use support if needed",
          "description": "If alcohol or drug use is part of your situation, proactively entering treatment can help your case and your health. Courts often look favorably on defendants who take initiative. SAMHSA's helpline can connect you with free local treatment programs.",
          "priority": "medium"
        },
        "medicationStorage": {
          "title": "Understand what happens to medications upon arrest",
          "description": "You typically cannot bring personal medications into a jail — they must go through the jail pharmacy or be provided by family through official channels. Your attorney can help you understand what to expect and advocate for your medication continuity.",
          "priority": "medium"
        },
        "emergencyPhone": {
          "title": "Get a free phone if you've lost yours",
          "description": "The federal Lifeline program provides free or low-cost phone service to people who qualify based on income or participation in certain government programs. A phone is essential for reaching your attorney, attending court, and staying in contact with family. Apply at lifelinesupport.org or call 1-800-234-9473.",
          "priority": "low"
        }
      },
      "resources": {
        "lifeline": {
          "name": "Lifeline Program (Free Phone)",
          "description": "Federal program providing free or discounted phone service to people who qualify based on income or enrollment in Medicaid, SNAP, or other assistance programs. Apply at lifelinesupport.org."
        },
        "samhsa": {
          "name": "SAMHSA National Helpline",
          "description": "Free, confidential 24/7 helpline for substance use and mental health information and treatment referrals. Available in English and Spanish."
        },
        "partnership": {
          "name": "Partnership to End Addiction Helpline",
          "description": "Free helpline for families dealing with substance use disorders — call, text, or chat online. Evidence-based guidance for getting loved ones into treatment."
        },
        "smartRecovery": {
          "name": "SMART Recovery",
          "description": "Science-based, non-12-step addiction recovery support with in-person and online meetings. Free to attend."
        },
        "nar": {
          "name": "Nar-Anon Family Groups",
          "description": "Free peer support for people affected by someone else's addiction. In-person and online groups available nationwide."
        },
        "nami": {
          "name": "NAMI (National Alliance on Mental Illness)",
          "description": "The nation's largest mental health organization — local chapters offer support groups, education, and advocacy. NAMI Helpline available Monday through Friday."
        },
        "goodRx": {
          "name": "GoodRx: Prescription Savings",
          "description": "Free tool to compare prescription drug prices and find coupons. Can significantly reduce out-of-pocket costs if your insurance is disrupted during your case."
        }
      },
      "faq": {
        "q1": {
          "question": "Can jail refuse to give me my medications?",
          "answer": "No. Jails and prisons are required by the Eighth Amendment to provide medically necessary care, including medications. However, there may be delays, substitutions to generic equivalents, or administrative hurdles. Bring your medication list and doctor's letter to intake. If you are denied medications, your attorney can file an emergency motion."
        },
        "q2": {
          "question": "What if I take controlled substances like ADHD medication or opioids?",
          "answer": "Controlled substances require additional documentation. Ask your doctor to provide a detailed letter explaining your diagnosis and medical necessity. Some facilities may substitute non-controlled alternatives — discuss this with your doctor in advance. Medication-assisted treatment (MAT) for opioid use disorder is legally protected."
        },
        "q3": {
          "question": "Can entering treatment help my criminal case?",
          "answer": "Yes, in many cases. Proactively entering substance use treatment, mental health counseling, or a diversion program shows the court you are taking responsibility. Many jurisdictions have drug courts, mental health courts, and diversion programs that can reduce or dismiss charges in exchange for completing treatment."
        },
        "q4": {
          "question": "What if I lose my health insurance because of my case?",
          "answer": "Losing a job due to an arrest may affect your employer-provided insurance. You may qualify for a Special Enrollment Period for marketplace insurance. Medicaid may be available if your income drops. Community health centers provide care on a sliding-scale basis regardless of insurance status. GoodRx can lower prescription costs significantly."
        }
      },
      "tips": {
        "tip1": "Carry a written medication list in your wallet — if you are arrested, this helps medical staff at booking",
        "tip2": "Ask your pharmacist about blister packs or pill organizers to make your medication routine easier to document",
        "tip3": "If you are in a drug court or diversion program, keep all appointment records and drug test results",
        "tip4": "Mental health conditions like depression and PTSD are common during legal cases — do not wait for a crisis to seek help",
        "tip5": "SAMHSA's findtreatment.gov lets you search for nearby treatment programs by type and insurance accepted"
      },
      "medicationSection": {
        "title": "Preparing Your Medications",
        "description": "If there is any possibility of jail time — even for a short period — take these steps now to protect your health.",
        "step1": {
          "title": "Document everything",
          "body": "Create a written medication list with: full medication name, dose, prescribing doctor's name and phone number, pharmacy name and phone number, and your diagnosis or a general description. Keep a copy in your wallet, give one to your attorney, and leave one with a trusted family member."
        },
        "step2": {
          "title": "Get a letter from your doctor",
          "body": "Ask your doctor to write a letter on letterhead confirming your diagnoses and medications as medically necessary. This letter can be presented at jail intake, to your attorney, and to the court. For mental health and chronic conditions, this is especially important."
        },
        "step3": {
          "title": "Fill prescriptions before court dates",
          "body": "Do not let prescriptions lapse before a court date where incarceration is possible. Ask for a 90-day supply if your insurance allows. If cost is a concern, use GoodRx or ask your doctor for samples."
        }
      },
      "treatmentConnection": {
        "sectionTitle": "Connecting to Treatment Before Your Court Date",
        "sectionSubtitle": "Enrolling in a relevant program before sentencing can affect how a judge views your case. Courts often look favorably on defendants who take steps toward treatment or stabilization on their own. This section helps you find a program, get enrolled, and document it for your attorney.",
        "whyTitle": "Why this matters",
        "whyBody": "In drug cases and some other charge types, judges and prosecutors regularly consider whether a defendant has already enrolled in treatment when deciding between incarceration and alternatives. A letter from a program confirming your enrollment date is something your attorney can present at any hearing. Even being on a waitlist and documenting that you applied carries weight.",
        "checklistTitle": "Before your next court date",
        "checklistItems": [
          "Contact at least one relevant program (drug treatment, mental health counseling, or anger management)",
          "Ask if they accept court-involved participants",
          "Get a letter on their letterhead confirming your enrollment or application date",
          "Give that letter to your attorney as soon as possible",
          "If a program has a waitlist, ask for a letter confirming your place on the waitlist. Courts recognize that you applied even if you have not started yet."
        ],
        "findTitle": "Finding programs",
        "findSamhsaLabel": "SAMHSA: findtreatment.gov",
        "findSamhsa": "SAMHSA's treatment locator (findtreatment.gov) is the most complete national database of licensed drug treatment and mental health facilities. Enter your ZIP code to find programs near you, filter by payment type (Medicaid, sliding scale, free), and see what services each facility offers.",
        "findSamhsaNote": "Availability and wait times change frequently. Call to confirm before counting on a specific program.",
        "find211": "211 (call or text) connects you to local treatment resources and can often find programs with current openings faster than a web search.",
        "findAttorney": "Ask your attorney or public defender if they have relationships with local programs. Many defense attorneys know which programs judges in your county view favorably.",
        "findCourt": "If you have court-mandated treatment as a condition of bail or diversion, confirm with your attorney which providers are court-approved before enrolling.",
        "angerTitle": "Anger management programs",
        "angerBody": "There is no national database of anger management providers. Court-approved programs vary by county and sometimes by judge. Contact the court clerk or your attorney to ask if your county has a list of approved providers. Before enrolling in any program, confirm it is court-acceptable. Completing a non-approved program will not satisfy a court requirement.",
        "angerQuestionsLabel": "Questions to ask any anger management provider:",
        "angerQuestions": [
          "Do you provide a letter of completion formatted for court submission?",
          "Are you recognized or approved by courts in this county?",
          "How many sessions does the program require, and what is the schedule?"
        ],
        "scriptTitle": "What to say when you call a program",
        "scriptBody": "Hello, my name is [your name]. I am currently involved in a legal matter and I am looking to enroll in [drug treatment / mental health counseling / anger management]. I have a few questions: Do you accept court-involved participants? Do you accept [Medicaid / sliding scale fees / self-pay]? If I enroll, can you provide a letter on your letterhead confirming my enrollment date and program name for my attorney?",
        "letterTitle": "Enrollment documentation request",
        "letterLabel": "Letter requesting enrollment confirmation",
        "letterBody": "[Date]\n\nTo: [Program Name]\nRe: Enrollment Confirmation for Legal Proceeding\n\nI am currently enrolled in [or: applying to] your [program name] program. I am involved in a legal proceeding and my attorney has requested written confirmation of my enrollment.\n\nPlease provide a letter on your organization's letterhead that includes:\n- My full name\n- The date my enrollment began (or my application date)\n- The name and description of the program\n- Expected completion date, if applicable\n\nPlease address the letter to my attorney or To Whom It May Concern.\n\nThank you,\n[Your Name]\n[Your Phone Number]",
        "attorneyTitle": "Letting your attorney know",
        "attorneyLabel": "Message to your attorney",
        "attorneyBody": "Hello [Attorney Name], I wanted to let you know that I have [enrolled in / applied to] [Program Name], a [drug treatment / mental health / anger management] program. I started on [date] / I am on the waitlist as of [date]. I am getting a letter from them confirming this to share with you. Please let me know if there is a specific format you need or other programs you would recommend.",
        "copyButton": "Copy to Clipboard",
        "copied": "Copied!",
        "printButton": "Print"
      }
    },
    "transportation": {
      "overview": "Your case may affect how you get around — whether you drive or not. This guide covers license concerns for drivers and practical options for getting to court without a vehicle. Whatever your situation, missing court because of a transportation problem is avoidable.",
      "actions": {
        "checkLicense": {
          "title": "Check your license status right away",
          "description": "Certain charges — especially DUI, reckless driving, or driving-related offenses — can trigger an automatic or administrative license suspension, sometimes before conviction. Contact your state DMV online or by phone to confirm your current status. Don't guess.",
          "timeframe": "Immediately",
          "priority": "high"
        },
        "hardshipLicense": {
          "title": "Ask about a restricted or hardship license",
          "description": "Many states allow you to apply for a restricted license that permits driving for essential purposes — work, court appearances, medical appointments, or school drop-off. Your attorney can help you file. This is worth pursuing even if it's not guaranteed.",
          "timeframe": "This week",
          "priority": "high"
        },
        "planCourtTravel": {
          "title": "Arrange a solid plan to get to court",
          "description": "Missing a court date has serious consequences — a warrant may be issued for your arrest and your bail could be revoked. Make your transportation to court a top priority. Identify a backup option in case your primary plan falls through.",
          "priority": "high"
        },
        "notifyDependents": {
          "title": "Notify anyone who depends on you for transportation",
          "description": "If you regularly drive your children to school, carpool with coworkers, or take family members to appointments, let them know your situation has changed. Give them time to make other arrangements. Be honest without oversharing details.",
          "priority": "medium"
        },
        "exploreAlternatives": {
          "title": "Research public transit and ride-share options",
          "description": "Look up your local bus and train routes, schedules, and fares. Rideshare apps (Lyft, Uber) and taxis can fill the gaps. Many communities also have volunteer transportation programs for medical or court trips — call 211 to ask.",
          "priority": "medium"
        },
        "budgetTransport": {
          "title": "Add transportation costs to your budget",
          "description": "Rideshares, bus passes, and parking fees can add up quickly. Account for these in your financial planning so they don't catch you off-guard. Ask your attorney if transportation assistance is available through local programs.",
          "priority": "medium"
        }
      },
      "commsSection": {
        "sectionTitle": "Communicating About Transportation Changes",
        "sectionDescription": "These templates help you inform your employer, family, or others about transportation changes — without oversharing details about your legal situation.",
        "tipLabel": "Tip",
        "personalizeNote": "Replace the [bracketed] text with your own information before sending.",
        "copyButton": "Copy to Clipboard",
        "copied": "Copied!",
        "printButton": "Print",
        "emailTemplates": {
          "title": "Email Templates",
          "employer": {
            "label": "Email to Employer — Schedule Adjustment",
            "subject": "Subject: Temporary Schedule Adjustment — [Date(s)]",
            "body": "Dear [Manager's Name / HR],\n\nI wanted to give you advance notice that I am currently dealing with a personal transportation matter and may need to make temporary adjustments to my schedule on [date(s)].\n\nI am committed to fulfilling my responsibilities and plan to:\n• Arrange a ride or use public transit to arrive by [time]\n• Notify you immediately if there are any changes\n• Make up any missed time as needed\n\nI appreciate your understanding. Please let me know if you have any questions or need anything from me in advance.\n\nSincerely,\n[Your Name]\n[Your Position]"
          },
          "family": {
            "label": "Message to Family or Friend — Asking for a Ride",
            "subject": "",
            "body": "Hi [Name],\n\nI hope you're doing well. I'm reaching out because I'm going through a personal situation and my transportation is temporarily affected. I was hoping I could ask for your help getting to [court / work / an appointment] on [date] around [time].\n\nI completely understand if you're not available — no pressure at all. If you are able to help, I would really appreciate it and would be happy to return the favor.\n\nPlease let me know either way. Thank you so much.\n\n[Your Name]"
          }
        },
        "callScripts": {
          "title": "Phone Call Scripts",
          "description": "If you need to call the DMV about your license status, here's a simple script to guide you.",
          "dmv": {
            "label": "Calling the DMV About Your License",
            "script": "Hello, my name is [Your Name] and my driver's license number is [license number].\n\nI'm calling to:\n1. Confirm the current status of my license\n2. Find out if there are any pending suspensions or restrictions\n3. Ask about the process to apply for a restricted or hardship license if needed\n\nCould you please look up my record and let me know what my options are?\n\n[If they say a suspension is pending or active:]\nThank you. Can you tell me what steps I need to take, and whether I should submit a hardship license application? Is there a form I can download from your website?"
          },
          "tips": {
            "label": "Tips for the Call",
            "items": {
              "tip1": "Have your license number, Social Security number, and date of birth ready before you call",
              "tip2": "Take notes on everything they tell you — ask for the name of the person you spoke with",
              "tip3": "Ask for any instructions in writing or tell them you'll follow up online",
              "tip4": "Share what you learn with your attorney — it may affect your case strategy"
            }
          }
        }
      },
      "resources": {
        "ncmm": {
          "description": "National resource for transportation solutions including programs that help individuals with limited mobility access rides for medical, legal, and essential trips."
        },
        "transit": {
          "description": "Use Google Maps, Transit App, or your city's transit website to find bus and train routes near you. Most offer real-time schedules and trip planning."
        },
        "unitedWay": {
          "description": "Call or text 211 to connect with local transportation assistance programs, volunteer driver networks, and community resources in your area."
        },
        "lyft": {
          "description": "Medicaid covers free, non-emergency medical transportation (NEMT) for eligible members — including rides to doctor visits, dialysis, and mental health appointments. Contact your state Medicaid office or call 211 to arrange a ride."
        },
        "dmv": {
          "description": "Your state's DMV website is where you can check your license status, apply for a hardship or restricted license, and understand the reinstatement process."
        },
        "benefits": {
          "description": "BenefitsCheckup.org can help identify local transportation assistance programs you may qualify for based on your situation."
        }
      },
      "faq": {
        "q1": {
          "question": "Can my license be suspended before I'm even convicted?",
          "answer": "Yes. For certain charges — especially DUI or driving-related offenses — your license may be suspended administratively by the DMV before any criminal conviction. You typically have a short window (often 7–10 days from arrest) to request a DMV hearing. Contact your attorney immediately if you are facing driving-related charges."
        },
        "q2": {
          "question": "What is a hardship or restricted license?",
          "answer": "A restricted license allows you to drive only for specific purposes during a suspension period — typically work, school, medical appointments, and court hearings. Not all states offer them for all offense types, and eligibility may depend on your driving record. Your attorney or the DMV can walk you through the application process."
        },
        "q3": {
          "question": "What if driving is part of my job?",
          "answer": "If your job requires driving — including delivery, rideshare, or commercial trucking — a suspension can directly threaten your livelihood. Tell your attorney right away. For commercial driver's license (CDL) holders, rules are stricter and consequences can be more severe."
        },
        "q4": {
          "question": "How do I make sure I get to court if I can't drive?",
          "answer": "Plan ahead and have a backup. Options include: rideshare apps (Lyft, Uber), public transit, a trusted family member or friend, or local nonprofits that offer transportation assistance. Never rely on a single option. Missing court can result in a warrant for your arrest, which makes everything more difficult."
        }
      },
      "tips": {
        "tip1": "Never drive while your license is suspended — new charges will make your situation significantly worse",
        "tip2": "Tell your attorney about any driving restrictions; they may factor into bail conditions or case strategy",
        "tip3": "Call 211 to ask about free or subsidized transportation programs in your community for medical or legal appointments",
        "tip4": "Keep rideshare apps downloaded and funded as a backup for getting to court on time"
      }
    },
    "childcare": {
      "overview": "Your children's safety and stability are what matter most. This guide helps you organize your children's needs clearly, identify trusted caregivers, communicate with schools and providers, and make sure nothing important is missed — so you can focus on your case with confidence that your children are cared for.",
      "actions": {
        "needsSheet": {
          "title": "Create a reference sheet for your child's caregivers",
          "description": "Write down everything a caregiver needs to know: your child's medications and dosages, food and medication allergies, school schedule, daily routine, emergency contacts, pediatrician's name and number, and any special needs or preferences. Keep a copy somewhere accessible and give one to your caregiver.",
          "timeframe": "This week",
          "priority": "high"
        },
        "confirmCaregiver": {
          "title": "Identify and confirm your trusted caregiver",
          "description": "Talk with the person (or people) who can step in if you're unavailable. Make sure they understand what's needed, are genuinely willing and able to help, and have all the information they need. Identify a backup caregiver too, in case your primary person becomes unavailable.",
          "timeframe": "This week",
          "priority": "high"
        },
        "notifySchool": {
          "title": "Notify your child's school or daycare",
          "description": "Schools and daycares need to know who is authorized to pick up your child and who to contact in an emergency. Update your emergency contact and authorized pick-up person as soon as possible. You don't need to explain your legal situation — just communicate the logistics.",
          "priority": "high"
        },
        "scheduleAppointments": {
          "title": "Check on upcoming medical and dental appointments",
          "description": "Look at your child's calendar for any routine checkups, follow-up visits, therapy appointments, or vaccinations coming up. Schedule them now or brief your caregiver on how to handle them. Missing medical care during a stressful period can add stress for both you and your child.",
          "priority": "medium"
        },
        "talkToChild": {
          "title": "Have an age-appropriate conversation with your child",
          "description": "If your children are in your regular care, a brief, calm reassurance goes a long way. You don't need to share legal details — focus on the message that they are safe, loved, and that the adults in their life are taking care of things. Children sense when something is wrong even when you don't say anything. Younger children need very simple language; older children may need slightly more.",
          "priority": "medium"
        },
        "knowCustodyRules": {
          "title": "Know your custody rights and obligations",
          "description": "If there is a custody order in place, review what it requires of you. Any changes to custody arrangements — temporary or otherwise — should involve communication with the other parent and ideally your attorney. Informal changes to a formal custody order without legal guidance can have unintended consequences.",
          "priority": "medium"
        }
      },
      "needsCard": {
        "sectionTitle": "Child Care Reference Card",
        "sectionDescription": "Fill out this card and give a copy to your child's caregiver. Having this information written down — not just communicated verbally — makes a real difference in an emergency.",
        "printInstructions": "Print this card and fill it in by hand, or copy the prompts into a document and share it digitally.",
        "copyButton": "Copy Template",
        "copied": "Copied!",
        "printButton": "Print Card",
        "template": "CHILD CARE REFERENCE CARD\n——————————————————————————\nChild's full name: ___________________________\nDate of birth: ___________________________\nSchool / Daycare name: ___________________________\nGrade / Room: ___________________________\nTeacher / Provider: ___________________________\nSchool phone: ___________________________\n\nPEDIATRICIAN / DOCTOR\nName: ___________________________\nPhone: ___________________________\nHealth insurance carrier: ___________________________\nMember ID / Card location: ___________________________\n\nMEDICATIONS\n(Name, dose, time of day)\n1. ___________________________\n2. ___________________________\n3. ___________________________\n\nALLERGIES\nFood: ___________________________\nMedication: ___________________________\nOther: ___________________________\n\nEMERGENCY CONTACTS (besides parent)\n1. Name: _______________ Relationship: _______________ Phone: _______________\n2. Name: _______________ Relationship: _______________ Phone: _______________\n\nDAILY ROUTINE\nMorning: ___________________________\nAfter school: ___________________________\nBedtime: ___________________________\n\nSPECIAL NOTES\n(IEP, behavioral notes, comfort items, preferences)\n___________________________\n___________________________\n\nPARENT CONTACT\nName: ___________________________\nPhone: ___________________________\nEmail: ___________________________"
      },
      "commsSection": {
        "sectionTitle": "Communicating With Your Child's Caregivers",
        "sectionDescription": "These templates help you update schools, daycares, and healthcare providers clearly and professionally — protecting your child's care without requiring you to share details about your legal situation.",
        "tipLabel": "Tip",
        "personalizeNote": "Replace the [bracketed] text with your own information before sending.",
        "copyButton": "Copy to Clipboard",
        "copied": "Copied!",
        "printButton": "Print",
        "emailTemplates": {
          "title": "Email Templates",
          "school": {
            "label": "Note to School — Updating Emergency Contact",
            "subject": "Subject: Emergency Contact Update — [Child's Full Name], Grade [X]",
            "body": "Dear [Teacher's Name / School Office],\n\nI am writing to update the emergency contact information for my child, [Child's Full Name] (Grade [X], in [Teacher's Name]'s class).\n\nEffective immediately, the primary emergency contact should be:\n\nName: [Caregiver's Full Name]\nRelationship to child: [e.g., grandmother, aunt, family friend]\nPhone: [Caregiver's phone number]\nEmail: [Caregiver's email]\n\n[Caregiver's Full Name] is also authorized to pick up [Child's Name] from school.\n\nIf you are unable to reach me, please contact [Caregiver's Name] directly. I remain available at [your phone number] and will do my best to respond promptly.\n\nThank you for your care and attention to [Child's Name]. Please let me know if there are any forms I need to complete.\n\nSincerely,\n[Your Name]\n[Your Phone Number]"
          },
          "daycare": {
            "label": "Email to Daycare — Temporary Caregiver Arrangement",
            "subject": "Subject: Temporary Caregiver Update — [Child's Name]",
            "body": "Dear [Caregiver's Name / Director's Name],\n\nI hope this message finds you well. I wanted to let you know that [Child's Name] will be dropped off and/or picked up by [Caregiver's Full Name] ([relationship, e.g., aunt]) for the next [time period, e.g., two to four weeks].\n\n[Caregiver's Full Name] is fully authorized to:\n• Drop off and pick up [Child's Name]\n• Receive updates about [Child's Name]'s day\n• Make decisions regarding [Child's Name]'s care if I cannot be reached\n\nThey can be reached at: [Caregiver's phone] / [Caregiver's email]\n\n[Child's Name]'s routine, dietary needs, and any special instructions remain the same. I have shared all relevant information with [Caregiver's Name] to ensure a smooth transition.\n\nI am reachable at [your phone number / email] for any questions. Thank you for your continued care — it means a great deal to me.\n\nSincerely,\n[Your Name]"
          },
          "doctor": {
            "label": "Letter to Pediatrician — Authorizing a Caregiver",
            "subject": "Subject: Authorized Representative for [Child's Name]'s Care — [Your Name]",
            "body": "Dear [Doctor's Name / Office Staff],\n\nI am writing to inform you that I have authorized [Caregiver's Full Name] ([relationship to child, e.g., grandmother]) to accompany my child [Child's Full Name] (Date of Birth: [DOB]) to medical appointments and to consent to routine care on my behalf during my temporary unavailability.\n\n[Caregiver's Name] can be reached at: [phone] / [email]\n\nPlease update your records accordingly. If a signed authorization form is required, please send it to me at [your email / mailing address] and I will return it as quickly as possible.\n\nThank you for the wonderful care you provide to [Child's Name]. I appreciate your flexibility during this time.\n\nSincerely,\n[Your Name]\n[Your Phone Number]\n[Your Email]"
          }
        }
      },
      "resources": {
        "childCareAware": {
          "description": "National nonprofit helping families find quality, affordable child care. Search for providers in your area and learn about financial assistance options."
        },
        "childWelfare": {
          "description": "U.S. government resource center offering guidance for families on child welfare, foster care, and parenting during difficult times."
        },
        "unitedWay": {
          "description": "Call or text 211 to connect with local emergency childcare referrals, family support services, and community resources near you."
        },
        "headStart": {
          "description": "Federally funded early childhood program providing free education, health, and family support services to eligible children ages birth to 5."
        },
        "parentHelp": {
          "description": "National parent support and crisis helpline offering resources for families under stress. Trained specialists can connect you with local services."
        },
        "childSupport": {
          "description": "Your state's child support enforcement agency can provide information about obligations, modifications, and enforcement if child support is a concern."
        }
      },
      "faq": {
        "q1": {
          "question": "Do I need to tell my child's school about my legal situation?",
          "answer": "You are not required to share details of your legal case with your child's school. What is important is keeping emergency contact and authorized pick-up information current so your child is always safe and cared for. A simple update to the school office is all that is needed."
        },
        "q2": {
          "question": "What if I share custody with the other parent?",
          "answer": "Any changes to custody or parenting schedules should follow your existing custody order and ideally involve communication with your co-parent. Informal changes to a formal custody arrangement without speaking to your attorney first can have unintended legal consequences."
        },
        "q3": {
          "question": "Could my arrest or charges affect my custody rights?",
          "answer": "It depends on the nature of the charges and your existing arrangement. Proactively ensuring your children are well cared for and their routines are maintained can demonstrate responsible parenting. If you have concerns about custody implications, speak with a family law attorney. Your public defender handles the criminal case, but may be able to refer you."
        },
        "q4": {
          "question": "What if my child has special medical or developmental needs?",
          "answer": "Make sure your caregiver has written instructions, current medications, the child's IEP or care plan if applicable, emergency protocols, and contact information for all healthcare providers. Consider drafting a signed medical authorization letter so your caregiver can consent to care in an emergency. Your child's doctor's office can advise on what form they require."
        }
      },
      "tips": {
        "tip1": "Give your caregiver written instructions — not just verbal — so nothing gets forgotten in a stressful moment",
        "tip2": "Keep a spare copy of your child's insurance card and key documents with their caregiver",
        "tip3": "Let your attorney know you have young children — it can be relevant to bail conditions, sentencing, and what support services are available to you",
        "tip4": "Maintaining your children's daily routines as much as possible is one of the best things you can do for their sense of security",
        "tip5": "If you're worried about child welfare involvement, speak with your attorney early — they can help you understand your rights and what proactive steps to take"
      }
    },
    "housing": {
      "overview": "A legal case can create real uncertainty about your home — whether you rent or own it. This guide covers options for renters dealing with missed payments or lease concerns, homeowners managing mortgage hardship, and anyone dealing with housing instability. Whatever your situation, you have more options than it may feel like right now.",
      "actions": {
        "reviewLease": {
          "title": "Read your lease and know your rights",
          "description": "Look at your lease carefully — particularly any clauses about criminal charges or convictions. An arrest alone is often not grounds for eviction. Most leases require an actual conviction, and even then your landlord must follow a formal legal process. Knowing what your lease actually says puts you in a stronger position.",
          "timeframe": "This week",
          "priority": "high"
        },
        "talkLandlord": {
          "title": "Get ahead of any rent difficulty — contact your landlord early",
          "description": "If you expect to miss or be late on rent due to lost income or legal costs, reach out before it happens. Landlords are far more likely to work with tenants who communicate proactively than those who go silent. A brief, honest message explaining a temporary hardship — without legal details — can open the door to a payment plan or grace period.",
          "timeframe": "This week",
          "priority": "high"
        },
        "knowEvictionProcess": {
          "title": "Understand the eviction process — it takes time and you have rights",
          "description": "Receiving a late notice or even an eviction notice is not the end. Your landlord cannot remove you, change your locks, or shut off utilities without a court order. You have the right to respond to any eviction filing and to seek legal help before a hearing. Do not leave voluntarily without understanding your options.",
          "priority": "high"
        },
        "talkNetwork": {
          "title": "Reach out to someone in your personal network",
          "description": "A trusted family member or friend may be able to help — with a temporary place to stay, help covering rent, or moral support while you get things sorted. Many people want to help but don't know how to offer. Being specific about what you need makes it easier for them to say yes. The templates below can help you start that conversation with dignity.",
          "priority": "medium"
        },
        "applyAssistance": {
          "title": "Apply for emergency rental assistance programs",
          "description": "Many cities, counties, and nonprofits have emergency rental assistance funds available. Call 211 or visit 211.org to find programs near you. Apply as early as possible — many programs have limited funding and waiting lists. You do not need to have received an eviction notice to apply.",
          "priority": "medium"
        },
        "tenantLegalAid": {
          "title": "Contact a tenant legal aid organization",
          "description": "If eviction is being threatened or has been filed, free or low-cost legal help may be available. Tenant attorneys can advise you on your rights, help you respond to eviction filings, and represent you at hearings. Many legal aid organizations prioritize housing cases because stable housing is foundational to everything else.",
          "priority": "medium"
        }
      },
      "networkSection": {
        "sectionTitle": "Talking to Your Support Network",
        "sectionDescription": "Reaching out for help can feel difficult — but most people in your life want to support you and just need to know how. These templates give you a starting point for honest, dignified conversations about what you need right now.",
        "tipLabel": "Remember",
        "personalizeNote": "Replace the [bracketed] text with your own details before sending. You do not need to share information about your legal case — focus on the practical ask.",
        "copyButton": "Copy to Clipboard",
        "copied": "Copied!",
        "printButton": "Print",
        "emailTemplates": {
          "title": "Written Messages",
          "friendFamily": {
            "label": "Message to Family or Friend — Asking for Temporary Support",
            "subject": "Subject: Going through a hard time — would love your support",
            "body": "Hi [Name],\n\nI hope you're doing well. I'm reaching out because I'm going through a difficult personal situation right now and could really use some support.\n\nI wanted to ask if [you might have a spare room I could stay in for a few weeks / you'd be able to help me with rent this month / we could talk soon about my options]. I understand completely if that's not possible — I just wanted to ask someone I trust.\n\nI'm doing my best to work through this and I have a plan, but things are tight right now. Any help would mean a lot.\n\nI'm happy to talk more over the phone or in person if that's easier. And of course, if there's ever anything I can do for you, please don't hesitate to ask.\n\nThank you for being in my life.\n\n[Your Name]"
          },
          "landlordHardship": {
            "label": "Message to Landlord — Heads-Up About a Temporary Hardship",
            "subject": "Subject: Temporary Financial Difficulty — [Your Unit/Address]",
            "body": "Dear [Landlord's Name / Property Manager],\n\nI'm writing to let you know that I am going through a temporary financial hardship and wanted to be upfront with you about my situation rather than letting it become a problem without communication.\n\nI have always made an effort to pay on time and I intend to honor my obligations under our lease. I am currently [working to resolve the situation / pursuing assistance / expecting things to stabilize by approximately (date)].\n\nI would like to ask whether we could discuss a short-term arrangement — such as a brief grace period or a temporary payment plan — while I work through this. I am committed to making things right and want to handle this responsibly.\n\nI can be reached at [your phone number] or [your email] and am happy to talk at your convenience. Thank you for your consideration.\n\nSincerely,\n[Your Name]\n[Your Unit Number / Address]\n[Date]"
          },
          "landlordPaymentPlan": {
            "label": "Letter to Landlord — Requesting a Formal Payment Plan",
            "subject": "Subject: Request for Payment Plan — [Your Unit/Address]",
            "body": "Dear [Landlord's Name / Property Manager],\n\nI am writing to formally request a payment plan for [the amount owed / my upcoming rent] due to a temporary financial hardship I am currently navigating.\n\nI am proposing the following arrangement:\n• [Date]: Payment of $[amount]\n• [Date]: Payment of $[amount]\n• [Date]: Remaining balance of $[amount]\n\nI am committed to this plan and to maintaining my tenancy in good standing. I would appreciate your written agreement to this arrangement so that we both have a clear record.\n\nThank you for your willingness to work with me. I value my tenancy here and want to resolve this in a way that works for both of us. Please feel free to contact me at [your phone / email] if you would like to discuss further.\n\nSincerely,\n[Your Name]\n[Your Unit Number / Address]\n[Date]"
          }
        },
        "callScripts": {
          "title": "Phone Call Scripts",
          "description": "Sometimes a phone call is easier than a written message. These scripts give you a framework so you don't have to figure out what to say in the moment.",
          "network": {
            "label": "Calling a Family Member or Friend",
            "script": "Hi [Name], do you have a few minutes to talk?\n\nI'm going through a difficult time right now — I don't want to get into all the details, but things are challenging financially and I'm working through it.\n\nI wanted to reach out to someone I trust. I was hoping to ask if [you might have space for me to stay temporarily / there's any way you could help me with rent / we could sit down and talk through some options together].\n\nI completely understand if you're not in a position to help — I just didn't want to not ask. You're someone I trust and I know I'd want to know if the situation were reversed.\n\n[Pause and listen]\n\nThank you for listening. It means a lot."
          },
          "landlord": {
            "label": "Calling Your Landlord",
            "script": "Hi, this is [Your Name] calling from unit [number / your address]. Is this a good time to talk for a few minutes?\n\nI wanted to call you directly because I believe in being upfront. I'm going through a temporary personal situation and I'm concerned about [this month's rent / an upcoming payment]. I didn't want to just go quiet — I wanted to communicate with you early.\n\nI'm hoping we can work something out — even a brief extension or a payment plan — while I get things sorted. I've been a reliable tenant and I want to stay that way.\n\nWould you be open to discussing options? I can also follow up in writing with a specific proposal if that would be helpful."
          },
          "tips": {
            "label": "Tips Before You Make the Call",
            "items": {
              "tip1": "Write down the key points you want to make before you call — it helps you stay calm and clear",
              "tip2": "You do not need to explain your legal situation to anyone — focus on the practical need",
              "tip3": "If the landlord says no to a payment plan, ask what your options are — and follow up in writing",
              "tip4": "After any call with your landlord, send a brief email summarizing what was discussed — this creates a record"
            }
          }
        }
      },
      "resources": {
        "unitedWay": {
          "description": "Call or text 211 to connect with local emergency rental assistance programs, utility help, and housing services in your area. This is the single fastest way to find what's available locally."
        },
        "era": {
          "description": "The federal Emergency Rental Assistance program distributes funds through local governments and nonprofits. Use the HUD locator to find the program serving your area."
        },
        "nlihc": {
          "description": "National Low Income Housing Coalition provides state-by-state guides to rental assistance programs and housing rights resources."
        },
        "hud": {
          "description": "HUD-approved housing counselors offer free or low-cost advice on rental assistance, avoiding eviction, and navigating housing challenges. Available nationally."
        },
        "tenantLegal": {
          "description": "Many areas have free tenant legal aid for eviction defense. Search for 'tenant legal aid' plus your city, or contact your local legal aid society."
        },
        "benefits": {
          "description": "BenefitsCheckup.org helps you identify federal, state, and local programs you may qualify for — including housing assistance, utility help, and food support."
        }
      },
      "faq": {
        "q1": {
          "question": "Can my landlord evict me because I was arrested?",
          "answer": "In most cases, an arrest alone is not a valid reason for eviction. Most leases require a criminal conviction, and even then only if it relates to conduct that affects the property or other tenants. Your landlord must follow the formal eviction process through the courts — they cannot remove you, change your locks, or shut off utilities without a court order. Read your lease and contact a tenant legal aid organization if you receive any notice."
        },
        "q2": {
          "question": "I'm already behind on rent. Is it too late to get help?",
          "answer": "It's not too late. Contact your landlord and look for rental assistance at the same time. Many landlords prefer a payment plan over a lengthy eviction process. Emergency rental assistance programs may be able to help even after a late notice is issued. Call 211 today to find what's available in your area — the earlier you act, the more options you have."
        },
        "q3": {
          "question": "I received an eviction notice. Do I have to leave?",
          "answer": "No. An eviction notice starts a legal process — it does not mean you have to leave immediately. You have the right to respond to the eviction filing in court, request a hearing, and seek legal assistance. Many cases are resolved through payment plans or negotiation before a court order is issued. Leaving voluntarily before understanding your options may forfeit important tenant rights. Contact a tenant legal aid organization as soon as possible."
        },
        "q4": {
          "question": "Can a landlord refuse to rent to me or deny my application because of my charges?",
          "answer": "Possibly, but protections vary by location. Many jurisdictions have laws limiting when landlords can consider criminal records — for example, restricting consideration of arrests versus convictions, or requiring individual assessment. HUD guidelines limit criminal record screening for federally assisted housing. A local tenant legal aid organization can tell you what protections apply in your area."
        }
      },
      "tips": {
        "tip1": "Always communicate with your landlord in writing — email is fine — so you have a record of what was said and agreed to",
        "tip2": "Keep copies of all rent receipts, payment confirmations, and your lease in a safe place",
        "tip3": "If you receive any notice from your landlord, respond to it — ignoring it leads to a default judgment that makes things much harder",
        "tip4": "Emergency rental assistance programs often have limited funding — apply as soon as you know you may need help, not after you've already fallen behind",
        "tip5": "Asking for help is a sign of strength, not weakness — most people in your life want to support you if they know what's needed"
      }
    },
    "familyCare": {
      "overview": "If you're a primary caregiver for an aging parent, a family member with a disability, or another dependent, your legal situation doesn't change their needs — but it may change your ability to meet them. This guide helps you organize your dependent's care, line up support from your personal network, communicate clearly with providers, and find community resources — so you can navigate your case knowing the person you care for is in good hands.",
      "actions": {
        "needsSheet": {
          "title": "Write down your dependent's care needs",
          "description": "Create a written reference covering everything another caregiver would need to know: daily assistance needs, medications and dosages, meal requirements, mobility or cognitive needs, scheduled appointments, emergency contacts, and insurance information. This document is the single most important thing you can prepare — it's what makes someone else stepping in actually workable.",
          "timeframe": "This week",
          "priority": "high"
        },
        "identifyCaregiver": {
          "title": "Identify and confirm someone who can step in",
          "description": "Think through who in your life — a sibling, other family member, close friend, or neighbor — could take on a temporary caregiving role. Have a direct conversation with them about what the role involves and whether they're willing and able. Be specific. Identify a second person as a backup. People often want to help but need to be asked clearly.",
          "timeframe": "This week",
          "priority": "high"
        },
        "notifyProviders": {
          "title": "Notify your dependent's healthcare providers of any changes",
          "description": "Ask each provider how to authorize a backup caregiver to receive health information. Naming a contact does not grant authority to consent to treatment. Check the applicable health-care proxy, guardianship or minor-caregiver authorization. Medicare has a separate disclosure authorization.",
          "priority": "high"
        },
        "contactAAA": {
          "title": "Contact your local Area Agency on Aging",
          "description": "Area Agencies on Aging (AAAs) are local organizations funded to connect families with home health aides, meal delivery, transportation, adult day programs, respite care, and more. They are specifically designed for situations like yours. Call 211 or the Eldercare Locator (1-800-677-1116) to find your local AAA.",
          "priority": "medium"
        },
        "respiteCare": {
          "title": "Ask about respite care programs",
          "description": "Respite care provides temporary, professional care for your dependent so another caregiver can step back. Some programs offer in-home respite care; others provide short stays at adult day centers or care facilities. Many programs are free or subsidized. Your local AAA can help you find what's available.",
          "priority": "medium"
        },
        "legalDocuments": {
          "title": "Review any legal authority documents you hold",
          "description": "If you have power of attorney, guardianship, or are a representative payee or benefits manager for your dependent, understand what those documents authorize — and speak with your attorney about whether any contingency steps are needed if you're temporarily less available. In most cases these remain valid, but it's worth confirming.",
          "priority": "medium"
        }
      },
      "commsSection": {
        "sectionTitle": "Communicating About Care Changes",
        "sectionDescription": "These templates help you ask for help from family and friends, and update care providers — clearly and without having to share details about your legal situation.",
        "tipLabel": "Remember",
        "personalizeNote": "Replace the [bracketed] text with your own details before sending. You don't need to explain your legal situation to anyone — focus on what the caregiver or provider needs to know.",
        "copyButton": "Copy to Clipboard",
        "copied": "Copied!",
        "printButton": "Print",
        "emailTemplates": {
          "title": "Written Messages",
          "primaryHelper": {
            "label": "Message to Family Member — Asking Them to Step In",
            "subject": "Subject: Need your help with [Mom's / Dad's / Name's] care",
            "body": "Hi [Name],\n\nI hope you're doing well. I'm reaching out because I'm going through a difficult personal situation and I need help making sure [Mom / Dad / Name] is well taken care of while I work through it.\n\nI was hoping you'd be willing to take on the primary caregiving role temporarily — [for the next few weeks / starting around (date)]. Here's what that would look like day-to-day:\n\n• [Key daily task, e.g., making sure they take their medications at 8am and 8pm]\n• [Key daily task, e.g., preparing or picking up meals]\n• [Key daily task, e.g., driving to physical therapy on Tuesdays]\n• I'll put together a full written reference with all the details, contacts, and routines\n\nI know this is a significant ask. I wouldn't ask if I didn't trust you completely and if I had another option. Please let me know if we can talk — even a short call would help me feel like things are covered.\n\nThank you for being someone I can turn to.\n\n[Your Name]"
          },
          "secondaryHelper": {
            "label": "Message to Another Family Member — Asking for a Supporting Role",
            "subject": "Subject: Could you help out with [Name] while I handle something?",
            "body": "Hi [Name],\n\nI'm going through a difficult stretch right now and I'm trying to make sure [Mom / Dad / Name] has solid coverage while I deal with it.\n\n[Other family member's name] is stepping in as the main caregiver, but I'm hoping you might be able to help with a few specific things:\n\n• [Specific task, e.g., stopping by on weekends]\n• [Specific task, e.g., picking up prescriptions when needed]\n• [Specific task, e.g., being a backup contact if something comes up]\n\nI've put together a written reference with all of [Name]'s routines, medications, and contacts that I'll share with you. I just want to make sure there's a solid support system in place.\n\nI know your time is valuable and I'm grateful for whatever you can offer.\n\n[Your Name]"
          },
          "provider": {
            "label": "Letter to Healthcare Provider — Notifying of Temporary Care Change",
            "subject": "Subject: Temporary Change in Caregiver Contact — [Dependent's Full Name]",
            "body": "Dear [Doctor's Name / Provider / Care Coordinator],\n\nI will be temporarily less available as a caregiver and contact for [Dependent's Full Name] (Date of Birth: [DOB]).\n\nProposed backup contact from [date]:\nName: [Caregiver's Full Name]\nRelationship: [relationship]\nPhone: [Caregiver's phone]\nEmail: [Caregiver's email]\n\nPlease explain your process for updating care contacts, allowing someone to attend appointments, and sharing health information with a backup caregiver. Please identify any forms or existing documents you need, and who must consent or sign.\n\nPlease also explain what separate authority or documentation would be needed for someone to consent to treatment. This letter does not itself authorize access to medical records or give anyone authority to make health care decisions.\n\nI can be reached at [your phone / email] to coordinate these arrangements.\n\nThank you for your help.\n\nSincerely,\n[Your Name]\n[Your Phone]\n[Your Email]"
          }
        },
        "callScripts": {
          "title": "Phone Call Scripts",
          "description": "These scripts give you a starting point for two of the most important calls you may need to make.",
          "family": {
            "label": "Calling a Family Member to Ask for Help",
            "script": "Hi [Name], do you have a few minutes? I need to talk to you about something important.\n\nI'm going through a difficult personal situation and I'm worried about making sure [Mom / Dad / Name] is properly cared for while I deal with it.\n\nI want to ask if you'd be willing to step in as the primary caregiver — or at least be a main support — for [a few weeks / starting around (date)]. I know it's a lot to ask. I'd put together everything in writing so you'd have all the information you need.\n\n[Pause and give them space to respond]\n\nI completely understand if this isn't possible right now. Even knowing who might be available would help me figure out the plan. Is there anyone else in the family you think might be able to help?\n\nI just want [Name] to be taken care of, and you're someone I trust."
          },
          "aaa": {
            "label": "Calling the Area Agency on Aging (or 211)",
            "script": "Hello, my name is [Your Name] and I'm calling because I'm the primary caregiver for [my mother / my father / a family member] and I'm going through a personal situation that may temporarily affect my ability to provide care.\n\nI'm trying to understand what services or programs might be available to help with:\n• [Home health aide / in-home care support]\n• [Meal delivery]\n• [Transportation to medical appointments]\n• [Temporary respite care]\n\nCan you tell me what programs are available in [city/county] and whether my [family member] might qualify?\n\n[Take notes on what they say and ask for any relevant phone numbers or websites]"
          },
          "tips": {
            "label": "Tips Before You Make the Call",
            "items": {
              "tip1": "Have your dependent's basic information ready: their name, age, health conditions, and current care needs",
              "tip2": "You do not need to explain your legal situation to care agencies — you can simply say you're a caregiver in need of temporary support",
              "tip3": "Ask specifically about sliding-scale fees, Medicaid coverage, and free programs — costs vary widely",
              "tip4": "After a helpful call, ask if they can send information by email — it helps you remember and share with others"
            }
          }
        }
      },
      "resources": {
        "hipaaSharing": {
          "name": "HHS: sharing information with family and friends",
          "description": "Explains when providers may share care-related information, including sharing without a written authorization in some circumstances."
        },
        "healthRepresentatives": {
          "name": "HHS: personal representatives",
          "description": "Explains how health care decision authority and state law affect a representative’s access to health information."
        },
        "medicareDisclosure": {
          "name": "Medicare: authorization to disclose health information (CMS-10106)",
          "description": "Official form for allowing Medicare to share personal health information with a named person. It does not grant treatment decision-making authority."
        },
        "eldercareLocator": {
          "description": "Free national service connecting caregivers with local Area Agencies on Aging, which offer home care, meal programs, transportation, adult day services, and caregiver support."
        },
        "aarp": {
          "description": "AARP's Caregiver Support Line provides free one-on-one support, guidance, and referrals for caregivers navigating difficult situations."
        },
        "can": {
          "description": "Caregiver Action Network offers education, peer support, and connections to resources for family caregivers across all types of care situations."
        },
        "archRespite": {
          "description": "National Respite Network helps caregivers find local respite care programs — temporary relief care for your dependent so you can address your own needs."
        },
        "unitedWay": {
          "description": "Call or text 211 to connect with local programs for home health, meal delivery, transportation, and caregiver support. The fastest way to find what's available near you."
        },
        "benefits": {
          "description": "BenefitsCheckup.org can help you identify programs your dependent may qualify for — including Medicaid home care, meal assistance, and utility support."
        }
      },
      "faq": {
        "q1": {
          "question": "What if I'm the only person who can care for my dependent?",
          "answer": "You are not as alone as it may feel right now. Area Agencies on Aging, 211, and community nonprofits exist specifically to step in when primary caregivers have an interruption. Medicaid may cover in-home aide services. Respite care programs can provide short-term professional care. Start with a call to 211 or the Eldercare Locator (1-800-677-1116) — they can map out what's available locally."
        },
        "q2": {
          "question": "Do I need to tell care providers about my legal situation?",
          "answer": "A care update can focus on availability, a proposed backup contact and changes to the care routine. It does not itself grant access to health information or authority to consent to treatment. The patient or an authorized representative may need to complete the provider's forms. HIPAA also permits some care-related sharing with family or friends when the patient agrees or does not object, or when a provider judges sharing to be in an unavailable or incapacitated patient's best interest. Decision-making authority is separate and depends on state law and any applicable health care proxy, guardianship or minor-caregiver authorization. Medicare's disclosure authorization concerns information from Medicare, not treatment decisions."
        },
        "q3": {
          "question": "What if my dependent gets benefits I manage for them?",
          "answer": "If you are a representative payee for Social Security benefits, a Medicaid authorized representative, or manage other government benefits on behalf of your dependent, speak with your attorney to understand the implications. In most cases these arrangements remain intact, but if your availability changes significantly, a contingency plan may be worth putting in place."
        },
        "q4": {
          "question": "I have power of attorney for my dependent. Does my legal case affect that?",
          "answer": "In most cases, a power of attorney remains valid regardless of your own legal situation unless a court specifically rules otherwise. However, you should confirm this with your attorney based on your specific documents and jurisdiction. If there is any uncertainty, your attorney can advise on whether a backup agent or alternate arrangement should be put in place."
        }
      },
      "tips": {
        "tip1": "Write down everything about your dependent's care — routines, preferences, quirks, triggers — so whoever steps in can do it well and with confidence",
        "tip2": "A temporary caregiver with clear written instructions is far more effective than one who has to figure it out as they go",
        "tip3": "Call 211 or the Eldercare Locator to find local services — they specialize in exactly this kind of situation and can often move quickly",
        "tip4": "Let your attorney know you are a primary caregiver — it can be relevant to bail conditions, hearing scheduling, and sentencing considerations",
        "tip5": "Continuing to care for your dependent, even through a hard time, is something to be proud of — and making a plan for their care is one of the most responsible things you can do right now"
      }
    },
    "reputation": {
      "overview": "Charges, even pending ones, can feel like they define you to the world. They don't. You are not your charges, and many people navigate this with their relationships, careers, and communities intact. This guide helps you understand what is actually in your public record, take control of the conversations you choose to have, and plan for protecting and rebuilding your reputation over time.",
      "actions": {
        "controlNarrative": {
          "title": "Decide who you tell and what you say",
          "description": "Sharing with friends or family is a personal choice. Employment, licensing and other applications can have specific disclosure rules. Check what the question lawfully asks and which records it covers.",
          "timeframe": "This week",
          "priority": "high"
        },
        "understandRecord": {
          "title": "Understand what is actually in your public record right now",
          "description": "Arrest records may or may not appear on background checks depending on your state. A pending charge is not a conviction. Many states restrict employers from considering arrests that didn't result in conviction. Knowing exactly what shows up, and what your state's laws say about it, lets you respond accurately and confidently when asked.",
          "timeframe": "This week",
          "priority": "high"
        },
        "socialMedia": {
          "title": "Pause and review your social media",
          "description": "Anything posted publicly can be found, screenshot, and misinterpreted. During your case, avoid posting about the situation, your frustration, or anything emotionally charged. Review your existing posts and privacy settings. Your attorney should advise on anything specific. The general rule is: when in doubt, don't post.",
          "priority": "high"
        },
        "prepareResponse": {
          "title": "Prepare a calm, brief response for when it comes up",
          "description": "Professionally, for background checks, employer questions, or licensing disclosures, being prepared with a measured, factual response is far better than being caught off guard. You don't need to over-explain. A short statement that your case is pending and you're handling it responsibly is usually sufficient. The scripts below can help you practice.",
          "priority": "medium"
        },
        "documentPositives": {
          "title": "Gather documentation of your positive character",
          "description": "Positive documentation matters for your case and your long-term reputation, formal or informal. Employment records and performance reviews if you have them. Volunteer work, community involvement, and organizations you're part of. Character references from people who know you: neighbors, mentors, faith leaders, coaches, or anyone who can speak to who you are. Start collecting what's available to you. Letters from people who know you well carry real weight with judges and employers.",
          "priority": "medium"
        },
        "planRecordRelief": {
          "title": "Plan for record relief after your case",
          "description": "Depending on your outcome and your state, you may be eligible for expungement, record sealing, or other forms of record clearing after your case resolves. These can meaningfully limit what shows up on future background checks. Ask your attorney early, or contact a legal aid organization. Many offer free record clearing services.",
          "priority": "medium"
        }
      },
      "commsSection": {
        "sectionTitle": "Handling These Conversations",
        "sectionDescription": "Some of the hardest moments aren't in the courtroom. They're when someone you know finds out. These templates give you language for the conversations you didn't plan for, so you're not left searching for words.",
        "tipLabel": "Remember",
        "personalizeNote": "You control how much you share and with whom. These templates are starting points. Adjust the level of detail to match your comfort and your relationship with the person.",
        "copyButton": "Copy to Clipboard",
        "copied": "Copied!",
        "printButton": "Print",
        "emailTemplates": {
          "title": "Written Messages",
          "closeFriend": {
            "label": "Message to a Close Friend: Telling Them on Your Own Terms",
            "subject": "Subject: Something I wanted you to hear from me directly",
            "body": "Hi [Name],\n\nI wanted to reach out because I'd rather you hear this from me than through someone else.\n\nI'm dealing with a legal matter right now. I'm not going to go into all the details, but I want you to know that I'm taking it seriously and working through it with my attorney. This has been one of the hardest periods of my life and I'm doing my best to handle it responsibly.\n\nI'm not looking for pity. I just didn't want there to be a wall between us, and I trust you. If you have questions, I'm happy to talk, though there are limits to what I can share right now.\n\nMost of all, I just wanted you to know. Having people in my corner means everything.\n\n[Your Name]"
          },
          "professional": {
            "label": "If an employer asks about a pending case",
            "subject": "Subject: Regarding Background Check Results, [Your Name]",
            "body": "Dear [Hiring Manager / HR Department],\n\nI am writing to address the pending legal matter that may appear in my background check results.\n\nI want to be transparent: I am currently facing [a charge / charges] that I am contesting with the assistance of legal counsel. The matter is unresolved and I am not able to share specifics at this time. I want to emphasize that this is a pending case, not a conviction, and I am committed to resolving it through the proper legal process.\n\nI have consistently performed [at a high level / with integrity / responsibly] in my professional life and I am happy to provide references who can speak to my character and work ethic. I would welcome the opportunity to discuss this further if you feel it is necessary.\n\nThank you for your consideration.\n\nSincerely,\n[Your Name]\n[Your Contact Information]"
          },
          "mugshot": {
            "label": "Request to Remove a Mugshot or Record from a Website",
            "subject": "Subject: Removal Request | [Your Full Name] | [Date of Arrest]",
            "body": "Hello,\n\nPlease remove my booking photograph from [page URL]. The name on the record is [name] and the arrest date is [date]. Please confirm in writing when the photograph has been removed.\n\nThank you,\n[Name]"
          }
        },
        "callScripts": {
          "title": "Conversation Scripts",
          "description": "These give you a framework for some of the most uncomfortable conversations, so you're prepared rather than caught off guard.",
          "unexpected": {
            "label": "When Someone Brings It Up Unexpectedly",
            "script": "If a coworker, acquaintance, or someone you don't know well brings it up:\n\n\"I appreciate you mentioning it. It's a situation I'm working through and I don't really want to get into the details, but I'm doing okay and taking it seriously. I'd appreciate keeping it between us.\"\n\nOr, if you want to shut it down quickly:\n\n\"I'm not really able to talk about that right now. I hope you understand.\"\n\nYou don't owe anyone an explanation. A calm, brief response signals that you're composed and not inviting further discussion."
          },
          "interview": {
            "label": "Addressing It in a Job Interview or with an Employer",
            "script": "If asked directly about a background check result or charges:\n\n\"Yes, there is a pending legal matter that I want to address directly. It's an open case that I'm contesting with legal counsel. It has not been resolved and there has been no conviction. I'm committed to handling it through the proper process.\n\nWhat I can tell you is that it doesn't reflect how I conduct myself professionally or personally, and I'm happy to provide references who can speak to that. I don't want it to be a surprise to you, and I appreciate the opportunity to address it directly.\"\n\nThen pause. Let them respond. Don't over-explain."
          },
          "tips": {
            "label": "Principles for All of These Conversations",
            "items": {
              "tip1": "Brief and calm is always more effective than lengthy and defensive. Over-explaining can make things worse.",
              "tip2": "You never have to share more than you're comfortable with. 'I'm not able to go into detail right now' is a complete sentence.",
              "tip3": "Charges are allegations, not convictions. You are entitled to say so clearly and accurately.",
              "tip4": "After the conversation, write down what was said and when, especially in professional contexts where it may be relevant later."
            }
          }
        }
      },
      "resources": {
        "recordClear": {
          "description": "Free legal aid for expungement and record clearing in many states. Search by state for organizations offering free record relief services."
        },
        "nelp": {
          "description": "National Employment Law Project publishes state-by-state guides on 'ban the box' laws and employer restrictions on using criminal records in hiring decisions."
        },
        "eeoc": {
          "description": "The EEOC provides guidance on when employers can and cannot use criminal background check results under federal anti-discrimination law."
        },
        "mugRemoval": {
          "description": "A publisher can receive a removal request. California Civil Code § 1798.91.1 prohibits covered publishers from charging the subject for removal. That provision does not require removal or set a deadline."
        },
        "repDefender": {
          "description": "Online reputation management services can help suppress or remove harmful search results. Costs vary. Free options include direct requests to websites and search engines."
        },
        "lawHelp": {
          "description": "LawHelp.org connects you to free legal aid for expungement, record sealing, and other post-case record relief by state."
        }
      },
      "faq": {
        "q1": {
          "question": "Is my arrest public record? Can anyone see it?",
          "answer": "In most states, arrest records are technically public, but what actually shows up on a background check varies significantly. Many background check companies don't report arrests that are older than a certain period or that didn't lead to conviction. Additionally, many states have laws restricting employers from asking about or considering arrests that didn't result in conviction. Check your state's specific laws. A legal aid organization can help you understand what applies to you."
        },
        "q2": {
          "question": "Can I get my record expunged or sealed?",
          "answer": "Possibly, and it's worth finding out. Eligibility depends on the charge, the outcome of your case, how much time has passed, and your state's laws. Many states allow expungement for dismissed charges, first offenses, or cases resolved through diversion programs. Many legal aid organizations offer free expungement clinics. Ask your attorney about your options early. Some steps need to be taken at the right point in your case."
        },
        "q3": {
          "question": "What do I say when someone asks about my case?",
          "answer": "In personal conversations you can choose what to share. An application may ask about particular records. Disclosure depends on the role, the jurisdiction, the wording of the question and any sealing order. Ask a lawyer if you are unsure what must be included."
        },
        "q4": {
          "question": "Can I get my mugshot removed from the internet?",
          "answer": "Ask the publisher about removing the original page or photo. If the original has changed, a separate search-engine request can refresh an outdated result. Removing a search result leaves the publisher’s page and official records intact."
        }
      },
      "tips": {
        "tip1": "You are not your charges. Charges are allegations, and many people move through this period with their relationships and careers fully intact.",
        "tip2": "Be very selective about who you confide in during your case. Information shared casually can spread in ways you don't anticipate.",
        "tip3": "Your attorney should advise you on what, if anything, to say publicly about your case. Follow their guidance closely.",
        "tip4": "Start collecting positive documentation now: performance reviews, reference letters, volunteer records, community involvement",
        "tip5": "After your case resolves, explore record clearing options. Expungement or sealing can make a real difference in housing and employment going forward."
      },
      "cleanSlate": {
        "sectionTitle": "Automatic Record Clearance",
        "sectionSubtitle": "In more than 20 states, some records are cleared automatically without you filing anything.",
        "gapLabel": "The second chance gap",
        "gapBody": "Research shows that fewer than 10% of people eligible to seal their records actually do so through petition-based systems. The paperwork is confusing, legal help is hard to find, and many people do not know they qualify. Automatic clearance closes this gap by having the government initiate the process.",
        "autoLabel": "How automatic clearance works",
        "autoBody": "Some states process eligible records automatically. Coverage depends on the record and the law. Check with the court or state records agency to confirm whether relief has been recorded.",
        "petitionLabel": "Petition-based systems (most states)",
        "petitionBody": "A petition asks the court for relief. Some states offer both petition and automatic pathways. Legal aid can help identify which requirements apply.",
        "statesTitle": "States with active automatic clearance programs (as of 2026)",
        "statesList": [
          "California",
          "Illinois",
          "New York",
          "Pennsylvania",
          "Michigan",
          "Connecticut",
          "Delaware",
          "New Jersey"
        ],
        "statesNote": "Other states are implementing Clean Slate legislation. Check the Clean Slate Initiative tracker below for the latest status.",
        "checkTitle": "How to check whether your record has been cleared",
        "checkSteps": [
          "Run a background check on yourself through a consumer reporting service to see what employers see",
          "Contact your county court clerk and request a copy of your criminal history",
          "In California, use Code for America's Clear My Record tool directly"
        ],
        "screenerLabel": "Check your eligibility",
        "screenerDesc": "Explore your record and questions to verify with a state source.",
        "screenerCta": "Open Eligibility Screener",
        "cfaLabel": "Code for America: Clear My Record",
        "cfaDesc": "The leading platform for automatic record clearance. Includes tools for California and guidance for other states.",
        "cleanSlateLabel": "Clean Slate Initiative",
        "cleanSlateDesc": "State-by-state tracker of Clean Slate legislation and automatic clearance program status.",
        "lawHelpLabel": "LawHelp.org",
        "lawHelpDesc": "Find free legal aid organizations that offer expungement help by state."
      },
      "fcraRights": {
        "sectionTitle": "Your Rights When a Background Check Is Run",
        "sectionSubtitle": "Federal law gives you specific rights before an employer can use a background check against you. Most people are never told these rights exist.",
        "adverseActionTitle": "Employers must notify you before acting",
        "adverseActionBody": "Before an employer takes adverse action based on a third-party background report, the usual FCRA process requires giving you a copy of the report and a written summary of your rights, with an opportunity to respond before the decision is final. The agency’s dispute deadline does not set a fixed employer waiting period.",
        "disputeTitle": "You can dispute inaccurate information",
        "disputeBody": "If you dispute an error, the reporting agency generally has 30 days to reinvestigate. It may have up to 15 additional days if you provide relevant new information during that period. This is the agency’s deadline. An employer’s pre-adverse-action process is separate.",
        "lookbackTitle": "The 7-year rule",
        "lookbackBody": "Federal law sets no seven-year limit for criminal convictions on consumer background reports. Arrests without conviction and many other adverse items generally have a seven-year limit, subject to exceptions. For employment expected to pay at least $75,000 annually, the federal age limits generally do not apply. State law may restrict reporting further. See 15 U.S.C. § 1681c(a)–(b).",
        "rapSheetNote": "Not sure what is on your record? You can request your FBI Identity History Summary for free at IdentityHistory.fbi.gov. Many states also allow you to request your state criminal history through the state police or court administrator.",
        "whatToDoTitle": "If a background check is used against you",
        "whatToDoSteps": [
          "Ask the employer for the pre-adverse action notice and a copy of the report",
          "Review the report carefully for errors: wrong names, dismissed charges still listed as convictions, records from another person",
          "If you find errors, submit a written dispute directly to the background check company listed on the report",
          "Keep the dispute and the reporting agency’s written response.",
          "If the employer already made a final decision without giving you the notice, that may be a violation you can report to the CFPB or pursue through a consumer protection attorney"
        ],
        "cfpbLabel": "CFPB: Background Checks and Your Rights",
        "cfpbDesc": "The Consumer Financial Protection Bureau explains your rights under the Fair Credit Reporting Act and how to submit a complaint.",
        "eeocLabel": "EEOC: Criminal Records in Hiring",
        "eeocDesc": "Federal guidance on when and how employers can consider criminal records in hiring decisions. Employers cannot use a blanket policy of excluding all applicants with records.",
        "nelp2Label": "NELP: Fair Chance Hiring Laws",
        "nelp2Desc": "State-by-state guide to ban-the-box laws and fair chance hiring protections from the National Employment Law Project."
      },
      "rapSheet": {
        "sectionTitle": "Check Your Criminal Record for Errors",
        "sectionSubtitle": "Research has found that more than 6 in 10 official state criminal records contain at least one significant error. These errors can inflate bail amounts, affect plea offers, and cause wrongful denials of housing and employment. You can request your records and check them systematically.",
        "step1Title": "Step 1: Request your records",
        "step1Intro": "You need two records: your federal record from the FBI and your state criminal history.",
        "fbiTitle": "FBI Identity History Summary (federal record)",
        "fbiBody": "Request online at IdentityHistory.fbi.gov. The request is free. You will receive a copy of every federal arrest and disposition in the FBI's records for your fingerprints. Processing typically takes a few weeks.",
        "stateTitle": "State criminal history",
        "stateBody": "Contact the state police records division or court administrator in the state where you have been arrested or convicted. Fees typically range from $10 to $30. Each state has its own process. Search your state name plus 'criminal history request' to find the right agency.",
        "step2Title": "Step 2: Check for the three most common errors",
        "step2Intro": "For each entry in your record, look for these specific problems.",
        "error1Title": "Missing dispositions",
        "error1Body": "A disposition is the outcome of a case: convicted, dismissed, diverted, acquitted, or no-billed. Research shows fewer than half of all arrest records contain a recorded disposition. Without one, the arrest looks unresolved even if charges were dropped or you were found not guilty. Look for every arrest entry that has no corresponding outcome listed.",
        "error1Fix": "Contact the court where the case was heard and request a certified copy of the disposition. Submit it to the relevant state repository or the FBI as a correction.",
        "error2Title": "Improperly unsealed or uncleared records",
        "error2Body": "If a case was sealed or expunged, it should not appear on your criminal history. If it does, that is an error. Compare every entry in your record against any sealing or expungement orders you have received.",
        "error2Fix": "Contact the court and the state criminal repository with a copy of the sealing or expungement order and request that the entry be removed or corrected.",
        "error3Title": "Unrecorded warrant vacaturs",
        "error3Body": "A warrant that was recalled or vacated by a court may still appear as outstanding in criminal history records. An outstanding warrant can result in detention, denial of housing, or re-arrest for a warrant that legally no longer exists.",
        "error3Fix": "If you have a court order vacating a warrant, contact the issuing court and the state criminal repository. They are required to update the record.",
        "step3Title": "Step 3: Submit corrections",
        "step3Intro": "Each agency has its own correction process.",
        "fbiFix": "FBI corrections go through the same IdentityHistory.fbi.gov portal. You will need documentation supporting the correction.",
        "stateFix": "State corrections go through the state criminal history repository, typically the state police records division. Contact them directly with documentation.",
        "fcraNote": "If the error is appearing on a background check run by an employer or landlord, the FCRA dispute process covered in the section above also applies.",
        "timingTitle": "When this matters most",
        "timingBody": "Correcting errors before a bail hearing, plea negotiation, housing application, or job application has the most practical impact. Errors caught after an adverse decision are still correctable but require more steps.",
        "fbiLinkLabel": "FBI Identity History Summary Request",
        "fbiLinkDesc": "Request your federal criminal history record directly from the FBI. Free."
      },
      "certificatesOfRelief": {
        "sectionTitle": "Certificates of Relief",
        "sectionSubtitle": "About 20 states allow people with records to apply for a certificate that lifts specific legal barriers to employment, licensing, or housing. These tools are rarely used because few people know they exist.",
        "whatTitle": "What a certificate does",
        "whatBody": "A certificate of relief is an official government document that removes specific legal disabilities caused by a conviction. It does not erase the record, but it can legally lift barriers that would otherwise prevent someone from getting a job, a professional license, or housing. In some states it also provides employers and landlords with legal protection for hiring or renting to the holder.",
        "vsExpungementTitle": "How it differs from expungement",
        "vsExpungementBody": "Expungement clears the record. A certificate leaves the record but removes specific consequences. Certificates are often available to people who are not eligible for expungement, including people with more serious convictions, people who have not yet waited out the required period, or people who need relief faster than expungement allows.",
        "statesTitle": "States with active certificate programs",
        "statesList": [

          "Ohio’s employment certificate usually requires six months for a misdemeanor or one year for a felony after final release from incarceration and supervision, or from all sanctions if there was no incarceration. Early filing criteria may apply. Housing has a separate certificate.",

          "California’s Certificate of Rehabilitation automatically submits a pardon application. The Governor decides whether to grant a pardon.",

        ],
        "statesNote": "Certificate names, restrictions and availability vary. Check the current state source for the specific barrier and record.",
        "howTitle": "How to find out if you qualify",
        "howSteps": [
          "Check the CCRC state inventory to see if your state has a certificate program and what offenses qualify",
          "Contact your state's Department of Corrections, parole board, or the court where you were sentenced. They administer most certificate programs.",
          "Legal aid organizations can help you apply in most states at no cost",
          "Some states allow you to apply while you are still on probation or parole"
        ],
        "ccrcLabel": "Collateral Consequences Resource Center",
        "ccrcDesc": "The authoritative national resource on certificates of relief and all other collateral consequences. Includes a state-by-state inventory of available programs.",
        "cleanSlateLink": "Clean Slate Initiative: State Tracker",
        "cleanSlateLinkDesc": "Tracks Clean Slate legislation and related relief programs by state."
      }
    },
    "reentry": {
      "overview": "This guide is for people approaching release or who have recently completed a sentence. It covers what matters most first: getting official ID, clearing or sealing your record where you're eligible, finding housing, finding work, and knowing your voting rights. Start with ID — everything else requires it.",
      "actions": {
        "getId": {
          "title": "Get official ID first",
          "description": "A government-issued photo ID is required for housing applications, employment paperwork, benefits enrollment, and bank accounts. Start with your birth certificate, then your Social Security card, then a state-issued photo ID. Everything else depends on this step.",
          "timeframe": "Before anything else"
        },
        "call211": {
          "title": "Call or text 211",
          "description": "Dial 211 (or text your ZIP code to 898-211) to find local re-entry programs, transitional housing, job training, and emergency help near you. Free and available 24/7 across most of the U.S.",
          "timeframe": "Day 1"
        },
        "recordClearing": {
          "title": "Check if you can clear your record",
          "description": "A cleared or sealed record can open doors that stay closed otherwise — for housing applications and background checks especially. Several states now clear eligible records automatically, and our free screener can tell you what's likely available in yours in a couple of minutes.",
          "timeframe": "First few weeks"
        },
        "checkVoting": {
          "title": "Check whether your voting rights have been restored",
          "description": "Many people don't know their rights came back automatically upon release. Eligibility varies by state — in most states, rights are restored when you leave prison. Check your status before your next election.",
          "timeframe": "Before your next election"
        }
      },
      "resources": {
        "211": {
          "description": "Dial 211 or visit 211.org to find local re-entry programs, transitional housing, food assistance, and job training. Free, 24/7, available across most of the U.S."
        },
        "clearMyRecord": {
          "description": "Free, guided help clearing eligible criminal records in participating states. No attorney required — the tool checks your eligibility and can help file the paperwork."
        },
        "careerOneStop": {
          "description": "Job search, skills training, and career resources including a dedicated re-entry section. Use the locator to find an in-person American Job Center near you."
        },
        "ssa": {
          "description": "Replace a lost Social Security card online or in person. You will need this before getting a state-issued ID. Call or visit any Social Security office."
        },
        "hud": {
          "description": "Federal guidance on tenant rights for people with criminal records in federally assisted housing. Blanket bans based on arrest records are not allowed under HUD policy."
        },
        "ncsl": {
          "description": "State-by-state chart of voting rights restoration laws, maintained by the National Conference of State Legislatures. (Source: NCSL, updated annually.)"
        },
        "voteGov": {
          "description": "Official U.S. government voting information. Check your state's registration requirements and register online where available."
        }
      },
      "faq": {
        "q1": {
          "question": "Do I need ID to get housing or a job?",
          "answer": "Yes, in almost all cases. A government-issued photo ID is required for housing applications, employment I-9 forms, bank accounts, and most public benefits. Getting your ID is the first step — everything else follows from it."
        },
        "qRecord": {
          "question": "Will clearing my record really help?",
          "answer": "Often, yes. Most landlords and employers who run background checks won't see a record that's been expunged or sealed. It doesn't erase every trace everywhere — some government and law enforcement systems keep access — but for the private background checks that come up most often in housing and job applications, it removes a major barrier. Some states now do this automatically. The eligibility screener can tell you what's likely available where you live."
        },
        "q2": {
          "question": "Can a landlord refuse to rent to me because of my criminal record?",
          "answer": "For federally assisted housing, blanket bans based on arrest records are not allowed under HUD guidance. For private landlords, it depends on your state and city — many have 'fair chance' housing laws that limit when and how records can be used. Call 211 to find housing programs that work with people with records."
        },
        "q3": {
          "question": "Can an employer reject me because of my record?",
          "answer": "Employers can consider criminal history, but EEOC guidance says the record must be relevant to the specific job. Over 35 states and 150+ cities have Ban the Box laws that delay criminal history questions until later in the hiring process. Check NELP's tracker for your state's rules. (Source: National Employment Law Project, 2024.)"
        },
        "q4": {
          "question": "When do my voting rights come back?",
          "answer": "It depends on your state. Most states restore voting rights automatically when you are released from prison. Some require completing parole or probation first. A few require a separate application. Check the NCSL state-by-state chart or vote.gov for your specific state."
        }
      },
      "topics": {
        "sectionTitle": "Where to start, by topic",
        "footnote": "Resources vary by state and county. Links above are national starting points. Call 211 for programs specific to your location.",
        "id": {
          "title": "Get Your ID First",
          "intro": "Photo ID is required for housing, jobs, and benefits. Do this before anything else.",
          "step1Label": "1. Birth certificate",
          "step1Text": "— order via your state or",
          "step2Label": "2. Social Security card",
          "step2Text": "— free at",
          "step2AfterText": "or call 1-800-772-1213",
          "step3Label": "3. State ID",
          "step3Text": "— bring both documents to the DMV. Call 211 to ask about fee waivers."
        },
        "recordClearing": {
          "title": "Clear Your Record",
          "intro": "Many states now clear certain records automatically, sometimes without you having to file anything.",
          "item1Label": "Check your eligibility",
          "item1Text": "— a few quick questions tell you what's likely available in your state.",
          "item1LinkLabel": "Start the eligibility screener →",
          "item2Label": "Automatic \"Clean Slate\" clearance",
          "item2Text": "— several states now clear eligible records automatically, without a court petition.",
          "item2LinkLabel": "See which states →",
          "item3Label": "Free help filing a petition",
          "item3Text": "— if your state requires you to file, these organizations can help at no cost.",
          "item3LinkLabel": "Clean Slate Initiative"
        },
        "housing": {
          "title": "Housing",
          "intro": "Your rights depend on the type of housing and your state.",
          "item1Label": "Federally assisted housing",
          "item1Text": "— blanket bans on arrest records are not allowed.",
          "item1LinkLabel": "HUD guidance →",
          "item2Label": "Find programs",
          "item2Text": "— call or text 211 for transitional housing and re-entry programs near you.",
          "item3Label": "Local protections",
          "item3Text": "— many cities have \"fair chance\" housing laws. Ask a local legal aid office."
        },
        "employment": {
          "title": "Employment",
          "intro": "Federal law limits how employers can use your criminal history.",
          "item1Label": "EEOC rights",
          "item1Text": "— employers must show a record is relevant to the job. Blanket rejections are often illegal.",
          "item1LinkLabel": "EEOC guidance →",
          "item2Label": "Ban the Box",
          "item2Text": "— 35+ states delay criminal history questions until after a job offer.",
          "item2LinkLabel": "Check your state →",
          "item3Label": "Job search",
          "item3Text": "—",
          "item3AfterText": "(Dept. of Labor) has a re-entry section and local job centers."
        },
        "voting": {
          "title": "Voting Rights",
          "intro": "Most states restore voting rights automatically when you leave prison.",
          "item1Label": "Check your state",
          "item1Text": "— some require finishing parole; Maine and Vermont never suspend rights.",
          "item1LinkLabel": "State-by-state chart →",
          "item2Label": "Register",
          "item2Text": "—",
          "item2AfterText": "is the official U.S. registration portal. Many states allow online registration.",
          "item3Label": "Need help?",
          "item3Text": "— your state election office or a local legal aid org can confirm your eligibility."
        }
      }
    }
  },
  "mockQA": {
    "sectionTitle": "Practice Questions & Answers",
    "sectionSubtitle": "Common questions you might hear during court proceedings",
    "personalizedTitle": "Practice Questions for Your Case",
    "showResponse": "Show Response",
    "hideResponse": "Hide Response",
    "practiceNote": "Practice saying these responses out loud to feel more prepared for your court appearance.",
    "arraignment": {
      "plea": {
        "question": "How do you plead to the charges against you?",
        "response": "[What your attorney advises — Guilty, Not Guilty, or No Contest]",
        "explanation": "The plea you enter at arraignment has permanent legal effects. This decision must be made with your attorney before you appear in court."
      },
      "understand": {
        "question": "Do you understand the charges against you?",
        "response": "Yes, Your Honor, I understand the charges.",
        "explanation": "If you don't fully understand, it's okay to say 'I would like my attorney to explain them to me.' Never say yes if you truly don't understand."
      },
      "attorney": {
        "question": "Do you have an attorney or do you need one appointed?",
        "response": "I would like to request a public defender, Your Honor.",
        "explanation": "If you cannot afford an attorney, you have the right to have one appointed for you. Be honest about your financial situation."
      },
      "waiveTime": {
        "question": "Do you waive your right to a speedy trial?",
        "response": "I would like to discuss this with my attorney before answering.",
        "explanation": "Waiving time without consulting your attorney affects important deadlines — attorneys consistently recommend discussing this before responding."
      }
    },
    "bail": {
      "residence": {
        "question": "What is your current address and how long have you lived there?",
        "response": "I live at [address] and have lived there for [time period].",
        "explanation": "Stable housing shows you have ties to the community and are less likely to flee."
      },
      "employment": {
        "question": "Are you currently employed? Where do you work?",
        "response": "Yes, I work at [employer] as a [job title].",
        "explanation": "Employment demonstrates community ties and responsibility. Mention how long you've worked there."
      },
      "ties": {
        "question": "Do you have family in the area?",
        "response": "Yes, I have [family members] who live nearby.",
        "explanation": "Family connections show you have reasons to stay in the area and appear for court dates."
      }
    },
    "pretrial": {
      "progress": {
        "question": "Have you been meeting with your attorney to prepare your case?",
        "response": "Yes, Your Honor, I have been in regular contact with my attorney.",
        "explanation": "This shows you are taking your case seriously and actively participating in your defense."
      },
      "conditions": {
        "question": "Have you been complying with all conditions of your release?",
        "response": "Yes, Your Honor, I have followed all conditions.",
        "explanation": "If you've had any difficulties, inform your attorney before the hearing so they can address it appropriately."
      }
    },
    "plea": {
      "voluntary": {
        "question": "Is your plea being made freely and voluntarily?",
        "response": "Yes, Your Honor.",
        "explanation": "Only answer yes if this is truly your decision and no one is forcing you. If you have doubts, tell the judge."
      },
      "discussed": {
        "question": "Have you fully discussed this plea with your attorney?",
        "response": "Yes, Your Honor, I have discussed all aspects of this plea with my attorney.",
        "explanation": "You should have had time to ask questions and understand all consequences before entering a plea."
      },
      "consequences": {
        "question": "Do you understand the consequences of this plea, including potential jail time?",
        "response": "Yes, Your Honor, I understand the possible consequences.",
        "explanation": "Make sure you truly understand the maximum penalties, collateral consequences, and immigration effects if applicable."
      }
    },
    "sentencing": {
      "statement": {
        "question": "Is there anything you would like to say to the court before I impose sentence?",
        "response": "Yes, Your Honor. [Express genuine remorse, take responsibility, mention positive steps taken]",
        "explanation": "This is your allocution. Be sincere, take responsibility, and mention any rehabilitation efforts you've made."
      },
      "understand": {
        "question": "Do you understand the sentence I have just imposed?",
        "response": "Yes, Your Honor, I understand.",
        "explanation": "If anything is unclear about your sentence, conditions, or reporting requirements, ask for clarification."
      }
    },
    "trial": {
      "testify": {
        "question": "Do you wish to testify in your own defense?",
        "response": "I would like to discuss this further with my attorney before deciding.",
        "explanation": "This is a major decision. You have the right not to testify, and the jury cannot hold your silence against you."
      },
      "juryWaiver": {
        "question": "Do you waive your right to a jury trial?",
        "response": "I would like to maintain my right to a jury trial, Your Honor.",
        "explanation": "Only waive a jury trial after careful discussion with your attorney about whether a bench trial might be better for your specific case."
      }
    }
  },
  "legalGuidance": {
    "qaFlow": {
      "title": "Understand Your Case Roadmap",
      "cancel": "Cancel",
      "stepProgress": "Step {{current}} of {{total}}: {{title}}",
      "privacyNotice": "A session cookie is used for security. Case records are held in server memory and generally expire within 6 hours.",
      "steps": {
        "consent": "Privacy & Consent",
        "jurisdiction": "Your State",
        "caseDetails": "Your Case",
        "status": "Current Status",
        "additionalDetails": "Life Support Needs (Optional)",
        "civilEmergencies": "Active Situations"
      },
      "consent": {
        "title": "How would you like your guidance?",
        "bullet1Head": "Legal information, not legal advice.",
        "bullet1Body": "We explain your rights and what to expect — we don't tell you what to do. For advice on your specific case, an attorney (e.g. a public defender or legal aid attorney) is your best resource.",
        "bullet2Head": "Private by design.",
        "bullet2Body": "Your answers are held temporarily in server memory rather than a permanent case database. Case records generally expire within 6 hours or are cleared when the service restarts.",
        "cardATitle": "Tailored AI Guidance",
        "cardARecommended": "Recommended",
        "cardABody": "Analyzes your specific charges, state, and case stage to build a tailored roadmap.",
        "cardATime": "Takes about 30–60 seconds.",
        "cardADisclosure": "Your inputs are processed by Anthropic's AI service and are generally deleted within 30 days, with safety and legal exceptions. No attorney-client relationship is formed.",
        "cardAButton": "Continue with AI Guidance →",
        "cardBTitle": "Immediate Guidance",
        "cardBBody": "Curated guidance for your state and charge type — drawn from our legal research database. No AI.",
        "cardBTime": "Instant results.",
        "cardBButton": "Get Immediate Guidance →",
        "validationLink": "Learn how we verify AI responses →",
        "escapeHatchTitle": "Not ready to answer questions?",
        "escapeHatchLink": "Go straight to the First 24 Hours guide",
        "badgeAI": "AI-powered guidance",
        "badgeRules": "Rules-based guidance"
      },
      "jurisdiction": {
        "title": "Where is your case?",
        "label": "Your State",
        "placeholder": "Select your state...",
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
          "federal": "Federal"
        },
        "back": "Back",
        "continue": "Continue"
      },
      "caseDetails": {
        "title": "What charges are you facing?",
        "selectedCharges": "Selected Charges:",
        "ohioCoverageNotice": "Ohio’s charge list is still being populated. Many offenses may be missing. If your charge is not listed, do not select a different offense as a substitute.",
        "floridaCoverageNotice": "Florida’s charge list is still being populated. Many offenses may be missing. If your charge is not listed, do not select a different offense as a substitute.",
        "legacyChargeNotice": "A saved charge selection is outdated or too broad to identify the current offense. Please choose the exact charge from the list below; until then, support will be general rather than charge-specific.",
        "reselectionTitle": "Choose the exact charge",
        "reselectionChoose": "Choose",
        "filterLabel": "Filter by Category (Optional)",
        "filterPlaceholder": "All categories",
        "allCategories": "All categories",
        "searchLabel": "Search charges",
        "searchPlaceholder": "Type to search (e.g. fare evasion, DUI, theft...)",
        "coverageNotice": "Charge coverage is limited and varies by state. We are reviewing sources and expanding availability. Some charges may be temporarily unavailable while source checks are updated. A missing listing does not mean a charge is invalid or has been dismissed.",
        "catalogLoading": "Loading available charges…",
        "catalogLoadFailed": "We could not load the complete charge list. Please try again. No partial list is shown.",
        "catalogUnavailable": "Charge selection is temporarily unavailable for this state while current source availability is verified. Changing the search will not restore the list. Please check back later.",
        "catalogRetry": "Check again",
        "noResults": "No charges found. Try a different search term or category.",
        "selectLabel": "Select all charges that apply to your case:",
        "stateCharges": "State Charges",
        "federalCharges": "Federal Charges",
        "showMore": "Show {{count}} more charges...",
        "hasAttorneyLabel": "I already have an attorney or public defender",
        "juryInstruction": "Jury Instruction",
        "juryInstructionTooltip": "These are the exact legal standards a jury must follow when deciding your case. They spell out what the prosecution must prove for each charge.",
        "juryInstructionAriaLabel": "What is a jury instruction?",
        "back": "Back",
        "continue": "Continue"
      },
      "status": {
        "title": "Current status",
        "caseStageLabel": "What stage is your case in?",
        "caseStageplaceholder": "Select current stage...",
        "stages": {
          "arrest": "Just arrested / Investigation",
          "arraignment": "Arraignment scheduled/completed",
          "pretrial": "Pre-trial proceedings",
          "trial": "Trial scheduled/in progress",
          "sentencing": "Sentencing phase",
          "appeal": "Appeal process",
          "unsure": "Not sure"
        },
        "custodyLabel": "Are you currently in custody?",
        "custodyPlaceholder": "Select custody status...",
        "custodyOptions": {
          "yes": "Yes, in custody",
          "bail": "Released on bail/bond",
          "recognizance": "Released on recognizance (no bail)",
          "no": "No, not in custody",
          "unsure": "I'm not sure"
        },
        "back": "Back",
        "submitButton": "Get My Case Support",
        "continue": "Continue"
      },
      "background": {
        "title": "Your Situation",
        "description": "These questions are optional. Your answers help us identify topics that may affect housing, benefits or professional licenses.",
        "priorUnsure": "Not sure / prefer not to say",
        "preferNot": "Prefer not to say",
        "supervisionQuestion": "Are you currently on probation or parole?",
        "supervisionOptions": {
          "none": "No",
          "probation": "Yes, probation",
          "parole": "Yes, parole",
          "both": "Yes, both",
          "unsure": "Not sure"
        },
        "citizenshipQuestion": "What is your citizenship or immigration status?",
        "citizenshipOptions": {
          "citizen": "U.S. citizen",
          "non_citizen": "Non-citizen (green card, visa, DACA, etc.)"
        },
        "childrenQuestion": "Do you have minor children in your care?",
        "licenseQuestion": "Do you hold a professional license?",
        "licenseExamples": "(nursing, teaching, CDL, contractor, etc.)",
        "housingQuestion": "Are you in public or subsidized housing?",
        "priorLabel": "Prior convictions",
        "childrenLabel": "Minor children in your care",
        "licenseLabel": "Professional license",
        "housingLabel": "Public or subsidized housing",
        "supervisionLabel": "Probation or parole",
        "citizenshipLabel": "Citizenship or immigration status",
        "priorQuestion": "Have you had prior convictions?",
        "priorYes": "Yes",
        "priorNo": "No",
        "schoolZoneQuestion": "Do the charging papers mention a school, school grounds, or another location-based drug allegation?",
        "schoolZoneDescription": "This is optional. Select yes only if the papers or your attorney identified this issue; do not guess from the charge name alone.",
        "selectOption": "Select an option",
        "schoolZoneOptions": {
          "yes": "Yes, this is mentioned",
          "no": "No, this is not mentioned",
          "unsure": "Not sure / prefer not to say"
        }
      },
      "additionalDetails": {
        "title": "Tell Us More (Optional)",
        "description": "The more details you provide, the better our AI can tailor guidance to your specific situation. All fields are optional - skip any you're not comfortable sharing.",
        "incidentLabel": "What happened? Describe the incident in your own words",
        "incidentPlaceholder": "Example: I was driving home from work when the police pulled me over. They said I was swerving but I had just swerved to avoid a pothole...",
        "concernsLabel": "What are you most worried about?",
        "concernsSubtitle": "Select all that apply. This helps us provide relevant resources.",
        "concernsCategories": {
          "employment": {
            "label": "Employment Impact",
            "description": "Job loss, work schedule, background checks"
          },
          "childcare": {
            "label": "Childcare",
            "description": "Custody concerns, child welfare involvement"
          },
          "familyCare": {
            "label": "Family Care",
            "description": "Caring for elderly parents or dependents"
          },
          "housing": {
            "label": "Housing",
            "description": "Eviction risk, lease issues, housing stability"
          },
          "finances": {
            "label": "Finances & Benefits",
            "description": "Legal costs, fines, benefits, and financial recovery"
          },
          "transportation": {
            "label": "Transportation",
            "description": "License suspension, getting to work or court"
          },
          "mentalHealth": {
            "label": "Mental Health & Treatment",
            "description": "Drug treatment, mental health counseling, and stress support"
          },
          "personalHealth": {
            "label": "Personal Health",
            "description": "Managing medications, health conditions during your case"
          },
          "immigration": {
            "label": "Immigration Status",
            "description": "Visa, green card, deportation concerns"
          },
          "reputation": {
            "label": "Reputation",
            "description": "Public records, social or professional stigma"
          },
          "courtLogistics": {
            "label": "Court Logistics",
            "description": "When and where to appear, what to expect"
          },
          "diversionPrograms": {
            "label": "Diversion Programs",
            "description": "Alternative paths that may help avoid conviction or reduce charges"
          },
          "reentry": {
            "label": "Re-entry Resources",
            "description": "ID restoration, housing, employment, and voting rights after incarceration"
          }
        },
        "noConcernsSelected": "You can skip this if none apply",
        "back": "Back",
        "submit": "Get My Case Support",
        "next": "Next"
      },
      "caseStageWarning": {
        "title": "No case stage selected",
        "description": "You haven't selected a case stage. Guidance will default to the arrest stage, which may not match your situation. Would you like to go back and select your stage, or continue with the arrest stage?",
        "continueAnyway": "Continue with arrest stage",
        "goBack": "Go back and select"
      },
      "civilEmergencies": {
        "title": "What's happening right now?",
        "subtitle": "For each area you mentioned, let us know if anything is already happening. This helps us flag what's most time-sensitive.",
        "noConcerns": "You can generate your guidance now.",
        "back": "Back",
        "generate": "Get My Case Support",
        "housing": {
          "question": "Regarding your housing — has anything happened yet?",
          "none": "Nothing has happened yet",
          "active": "I received a letter, notice, or call from my landlord",
          "emergency": "Eviction or lease termination proceedings have started"
        },
        "employment": {
          "question": "Regarding your job — what is your current situation?",
          "none": "My employer does not know about the arrest",
          "active": "My employer knows, and no action has been taken yet",
          "emergency": "I have been suspended, placed on leave, or let go"
        },
        "dependents": {
          "question": "Regarding your children or dependents — what is your current situation?",
          "none": "They have care and there are no concerns right now",
          "active": "I am not sure who will care for them while I deal with this",
          "emergency": "A child welfare agency has been involved or reached out"
        },
        "immigration": {
          "question": "Regarding immigration — has anything happened yet?",
          "none": "No active immigration proceedings",
          "active": "I have an existing immigration case or pending status concern",
          "emergency": "I received an immigration notice, detainer, or ICE contact"
        }
      },
      "privilegeWarning": {
        "title": "You don't need to share what happened",
        "criminalWarning": "Nothing you type here is private or confidential. There is no attorney-client protection.",
        "notPrivate": "This tool does not need to know what happened to help you. We can explain your rights, what comes next, who to call, and what to expect — without any details about your case.",
        "recommendation": "The safer choice for most people: skip this box. The guidance you get will still be specific to your charges, case stage, and state.",
        "governmentWarning": "If you do share details: your messages are processed by Anthropic's AI and are generally deleted within 30 days, with safety and legal exceptions. If a court or government agency requests them, they can be disclosed.",
        "continueAnyway": "I understand — add details anyway",
        "skipAndGetGuidance": "Get guidance without sharing details",
        "findLawyer": "Help Me Find a Lawyer"
      },
      "clearSession": {
        "button": "Clear My Session",
        "confirm": "Clear case data?",
        "description": "This requests deletion of case guidance for this browser session. Wait for confirmation.",
        "cancel": "Cancel",
        "cleared": "Session cleared successfully"
      }
    },
    "dashboard": {
      "title": "Case Support Dashboard",
      "generatedOn": "Generated on",
      "hideDetails": "Hide Details",
      "showDetails": "Show Details",
      "newSession": "Start New Session",
      "close": "Close",
      "print": "Print",
      "exportPDF": "Export PDF",
      "nextStep": {
        "label": "Start here",
        "title": "Review your practical next steps",
        "description": "Start with the practical plan, then use the timeline and deadlines to prepare for what comes next.",
        "button": "View practical plan"
      },
      "summary": {
        "charges": "Charges",
        "jurisdiction": "Your State",
        "currentStage": "Current Stage",
        "progress": "Progress",
        "actionsCompleted": "Actions Completed",
        "protected": "Protected"
      },
      "criticalAlerts": {
        "title": "Critical Alerts - Action Required"
      },
      "upcomingDeadlines": {
        "title": "Upcoming Deadlines"
      },
      "immediateActions": {
        "title": "What Matters Now",
        "completed": "Completed: {{count}} of {{total}} actions"
      },
      "practicalPlan": {
        "title": "Start with practical steps",
        "subtitle": "Focus on the things you can do today to make daily life and your next appointment more manageable.",
        "organize": "Put your court papers, appointment details, and important contacts in one place.",
        "calendar": "Add upcoming appointments and court dates from your paperwork to a calendar.",
        "everydaySupport": "Choose one everyday need to address today: housing, food, work, child care, transportation, or wellbeing.",
        "completed": "Completed: {{count}} of {{total}} practical steps",
        "resourcesTitle": "Find support and information",
        "findLegalHelp": "Find legal help",
        "findLegalHelpDescription": "Search for a public defender or legal aid near you.",
        "findCourt": "Find your court",
        "findCourtDescription": "Look up the court website, address, and contact information.",
        "lifeSupport": "Get life and family support",
        "lifeSupportDescription": "Find help with housing, food, work, transportation, child care, or wellbeing.",
        "legalInformationTitle": "Case information to review",
        "legalInformationDescription": "These are general legal topics that may matter. They are not personal instructions; a lawyer can explain how they apply to your situation.",
        "talkToLawyer": "For case-specific decisions, ask a qualified lawyer."
      },
      "caseTimeline": {
        "title": "Case Timeline",
        "progress": "Case Progress",
        "current": "Current"
      },
      "estimateDeadlines": {
        "notice": "These timeframes are general estimates: your state's exact deadlines may differ. Check your court paperwork or your state court's website for the actual dates in your case.",
        "findCourt": "Find your state court website"
      },
      "uncertaintyDisclosures": {
        "defaultCharge": {
          "area": "Charge-Specific Guidance Not Available",
          "note": "We don't have detailed guidance for this specific charge type. The information shown is general and applies to most criminal cases. An attorney familiar with this charge type in your state will have more specific guidance."
        },
        "dmiHearingVariation": "DMV hearing deadlines and the event that starts the clock vary by state and notice type. The applicable notice and state DMV information identify the relevant process.",
        "publicDefenderIncome": "Approximate — eligibility is determined by the court, not by these figures."
      },
      "nextSteps": {
        "title": "Next Steps"
      },
      "yourRights": {
        "title": "Your Rights"
      },
      "localResources": {
        "title": "Local Resources"
      },
      "evidenceToGather": {
        "title": "Evidence topics to review with a lawyer",
        "warning": "How evidence should be handled depends on the facts and the law in your case. The topics below can help you prepare questions for a qualified lawyer before making evidence-related decisions."
      },
      "importantWarnings": {
        "title": "Important Warnings"
      },
      "courtPreparation": {
        "title": "Court Preparation"
      },
      "actionsToAvoid": {
        "title": "Questions to discuss before acting",
        "description": "The topics below can affect a case. They are general information, not a personalized list of instructions; a lawyer can advise on choices in your situation."
      },
      "warningsAndPrep": {
        "thingsToReview": "Things to review",
        "courtInformation": "Court information to review"
      },
      "supportResources": {
        "title": "Support Resources For You",
        "subtitle": "Based on what you told us you're worried about, here are resources that may help:",
        "viewAll": "View All Support Resources"
      },
      "privacyNotice": {
        "title": "Your Privacy is Protected",
        "text": "This guidance is generated from your input. Case records are held in server memory rather than a permanent case database and generally expire within 6 hours or on service restart.",
        "encrypted": "Data is encrypted in transit; temporary records remain in server memory",
        "autoDelete": "Case records generally expire from server memory within 6 hours",
        "piiRedacted": "Automated redaction attempts to remove common identifiers before AI processing",
        "deleteNow": "Delete My Data Now",
        "deleteNote": "Clears recovery answers in this tab and requests removal of case data from OpenDefender. Provider retention is separate."
      }
    }
  },
  "getStartedMenu": {
    "main": {
      "title": "What Do You Need?",
      "caseGuidance": {
        "title": "Get Guidance For My Case",
        "description": "Guidance calibrated to your charge type, state, and case stage"
      },
      "immigration": {
        "title": "Immigration Enforcement",
        "description": "Rights during ICE encounters and deportation"
      },
      "legalRights": {
        "title": "Legal Rights Info",
        "description": "Constitutional rights and legal processes"
      },
      "legalAid": {
        "title": "Legal Aid Resources & Support",
        "description": "Find legal help and support services"
      },
      "lawsRecords": {
        "title": "Laws & Documents",
        "description": "Find statutes, case law, court records, and document guides"
      },
      "attorneyTools": {
        "title": "Attorney Tools",
        "description": "Document drafting and resources for legal professionals"
      },
      "resources": {
        "title": "Resources",
        "description": "Legal aid, support services, laws, court records, and documents"
      }
    },
    "resourcesSubmenu": {
      "title": "Resources",
      "backButton": "Back to Main Menu",
      "legalAid": "Legal Aid Resources & Support",
      "lawsRecords": "Laws & Documents",
      "lifeSupport": "Life Support Resources"
    },
    "legalRightsSubmenu": {
      "title": "Legal Rights Info",
      "backButton": "Back to Main Menu",
      "constitutionalRights": "Your Legal Rights",
      "criminalJusticeProcess": "Criminal Justice Process",
      "caseTimeline": "Case Timeline & Process",
      "quickReference": "Quick-Reference Cards",
      "searchSeizure": "Search and Seizure",
      "assistingFriends": "Assisting Friends or Family",
      "legalGlossary": "Legal Glossary"
    },
    "legalAidSubmenu": {
      "title": "Legal Aid Resources & Support",
      "backButton": "Back to Resources",
      "publicDefender": "Find Public Defender",
      "legalAidOrgs": "Legal Aid Organizations",
      "diversionPrograms": "Diversion Programs",
      "recordsExpungement": "Records Expungement"
    },
    "lawsRecordsSubmenu": {
      "title": "Laws & Documents",
      "backButton": "Back to Resources",
      "courtRecords": "Court Records Search",
      "statutes": "Statutes Search",
      "documentLibrary": "Document Library"
    },
    "immigrationSubmenu": {
      "title": "Immigration Enforcement",
      "backButton": "Back to Main Menu",
      "generalInfo": "General Information",
      "situationalGuides": "Situational Guides",
      "knowYourRights": "Know Your Rights",
      "findDetained": "Find a Detained Person",
      "findLawyer": "Find a Lawyer"
    }
  },
  "case": {
    "hero": {
      "title": "Case Roadmap",
      "subtitle": "Understand Your Charges and Case Process",
      "description": "Tell us your state, charges, and where you are in the process. Get a plain-language overview of what typically happens at your stage.",
      "startButton": "Get Started",
      "startHere": "Start here",
      "alternativeStartPrefix": "Start with",
      "alternativeOr": "or",
      "alternativeStartLabel": "First 24 Hours Guide",
      "privacyNote": "Your responses are held temporarily in server memory and generally expire within 6 hours"
    },
    "howItWorks": {
      "title": "How It Works",
      "step1Title": "Answer Questions",
      "step1Desc": "Tell us about your state, charges, and where you are in the legal process",
      "step2Title": "We Organize the Information",
      "step2Desc": "Your answers help organize general information about your state, charges and case stage",
      "step3Title": "Read Your Roadmap",
      "step3Desc": "Read about common procedures, possible deadlines and topics to discuss with a lawyer",
      "step4Title": "Connect to Help",
      "step4Desc": "Access local resources, attorneys, and support organizations"
    },
    "benefits": {
      "title": "What You'll Receive",
      "nextStepsTitle": "Process Overview",
      "nextStepsDesc": "General information about what commonly happens at your case stage",
      "deadlinesTitle": "Important Deadlines",
      "deadlinesDesc": "General timeframes to compare with your notices and court or agency information",
      "rightsTitle": "Your Rights",
      "rightsDesc": "Information about legal rights and questions about how they may apply",
      "resourcesTitle": "Local Resources",
      "resourcesDesc": "Public defenders, legal aid organizations, and support services in your area",
      "warningsTitle": "Important Warnings",
      "warningsDesc": "Common legal issues that may need case-specific advice",
      "legalInfoTitle": "Legal Information",
      "legalInfoDesc": "Legal explanations and available source links; not a determination of the law governing your case"
    },
    "loading": {
      "title": "Generating Your Case Roadmap",
      "titleRules": "Preparing your guidance...",
      "stage0": "Analyzing your case details...",
      "stage20": "Writing your Case Roadmap...",
      "stage55": "Organizing the information...",
      "stage88": "Preparing available source links...",
      "almostDone": "Almost done...",
      "complete": "Complete",
      "cancel": "Cancel",
      "timedOutTitle": "Taking longer than usual",
      "timedOut": "The guidance request took too long to finish. Your answers are still here, so you can try again without starting over.",
      "retryFailedTitle": "That retry could not be completed",
      "retryFailed": "That attempt could not be completed. Your answers are still here, so you can try again with a new verification.",
      "offlineRecoveryTitle": "You appear to be offline",
      "offlineRecovery": "We couldn't complete that recovery because your device is offline. Reconnect to the internet, then try again. Your answers are still here.",
      "recoveryTitle": "Choose how to continue",
      "recoveryDescription": "You can retry the personalized guidance, switch to a faster rules-based roadmap, or review your answers first.",
      "retryAI": "Retry AI guidance",
      "retryVerification": "Complete the verification above to retry AI guidance.",
      "useRules": "Use the faster rules-based roadmap",
      "reviewAnswers": "Review my answers",
      "phaseLabel": "Guidance generation phases",
      "generationPhase": "Building your case roadmap",
      "sourceCheckPhase": "Checking legal sources",
      "rulesPhase": "Preparing the rules-based roadmap"
    },
    "privacy": {
      "title": "How we handle your information",
      "subtitle": "We take your privacy seriously. Here's how we protect your information.",
      "noStorageTitle": "Temporary Processing",
      "noStorageDesc": "Case inputs use temporary server memory and may be sent to Anthropic for AI guidance",
      "sessionOnlyTitle": "AI provider retention",
      "sessionOnlyDesc": "If you use AI guidance, Anthropic may keep your inputs and its responses longer than OpenDefender does.",
      "autoDeleteTitle": "Case expiration",
      "autoDeleteDesc": "Your OpenDefender case record normally expires after about 6 hours. It may expire sooner if the service restarts.",
      "anonymousTitle": "No Public Account",
      "anonymousDesc": "No public account is required; an essential session cookie and operational metadata are used",
      "disclaimer": "This tool provides general legal information and guidance only. It is not a substitute for professional legal advice. Always consult with a qualified attorney for advice specific to your case.",
      "getStartedButton": "Get Started Now",
      "learnRightsButton": "Learn Your Rights",
      "footerBanner": "We use a 6-hour session cookie and temporary in-memory case records. See the Privacy Policy."
    },
    "exitWarning": {
      "title": "Before You Go",
      "message": "Your personalized guidance has not been exported. OpenDefender does not keep a permanent case library, so the browser copy may be lost if you leave. Temporary and provider records follow the Privacy Policy.",
      "export": "Export",
      "proceed": "Proceed"
    },
    "clearSession": {
      "title": "Clear Session Data",
      "message": "This requests deletion of case guidance for this browser session. It resets chat and saved answers in open tabs, stops pending guidance and requests cancellation of document batches. Provider and operational retention follow the Privacy Policy.",
      "confirm": "Clear Session",
      "clearing": "Clearing…",
      "cancel": "Cancel",
      "localTitle": "Local answers cleared",
      "localMessage": "No active server records were found for this browser session.",
      "successTitle": "Session Cleared",
      "successMessage": "Case guidance for this browser session has been cleared.",
      "errorTitle": "Error",
      "errorMessage": "Saved answers were cleared from this tab. Server deletion could not be confirmed. Please try again."
    },
    "sessionExpired": {
      "answersCleared": "This session ended. Saved answers were cleared from this tab.",
      "title": "Your session has expired",
      "message": "This guidance is no longer accessible because the temporary OpenDefender record expired or was cleared. Provider and operational retention is described in the Privacy Policy.",
      "cta": "Start a new screener",
      "subtext": "Your new guidance will be just as detailed. It only takes a few minutes."
    }
  },
  "rights": {
    "design": {
      "search": "Search & Seizure",
      "immigration": "Looking for immigration rights?",
      "explainer": {
        "title": "When does Miranda apply?",
        "intro": "Walk through the two conditions behind the warning requirement, at your own pace.",
        "custody": "Custody",
        "interrogation": "Interrogation",
        "count": "Step {{step}} of {{total}}",
        "back": "Back",
        "next": "Next",
        "replay": "Replay",
        "transcript": "Read the complete explanation without animation",
        "note": "A simplified explanation, not a test of your own encounter. Context and exceptions matter, including the public-safety exception. Ask a lawyer about your circumstances.",
        "source": "Source: Constitution Annotated · Custodial interrogation",
        "exceptions": "Exceptions to Miranda",
        "steps": [
          {
            "title": "Talking to police is not the whole test.",
            "body": "For Miranda, the central questions are custody and interrogation. A conversation with an officer does not, by itself, establish both."
          },
          {
            "title": "Look at the circumstances.",
            "body": "Custody generally involves formal arrest or comparable restraint. Courts assess the situation objectively; not every detention counts as Miranda custody."
          },
          {
            "title": "More than direct questions.",
            "body": "Interrogation includes questioning and its functional equivalent: police words or actions they should know are reasonably likely to elicit an incriminating response."
          },
          {
            "title": "Warnings generally come before custodial interrogation.",
            "body": "Both conditions matter. Whether Miranda applies requires context, and exceptions exist. This illustration cannot determine what happened in a particular case."
          }
        ]
      }
    },
    "hero": {
      "title": "Know Your Legal Rights",
      "subtitle": "Understanding your legal rights is the first step in protecting yourself in the legal system.",
      "nextStep": "See the quick rights reference",
      "nextStepDescription": "Start with the quick reference, then open the detail that fits your situation."
    },
    "quickRights": {
      "title": "Essential Rights Everyone Should Know",
      "silent": {
        "title": "Right to Remain Silent",
        "description": "You don't have to answer questions beyond basic identification",
        "detailedExplanation": "The law protects you from being forced to say things that hurt your case. You only need to give basic information like your name and address - beyond that, you can refuse to answer any questions from police without a lawyer present. Anything you say can be used against you in court, so using this right protects you from saying things that could hurt your defense, even if you think you're innocent."
      },
      "attorney": {
        "title": "Right to an Attorney",
        "description": "Free legal representation if you cannot afford one",
        "detailedExplanation": "The law guarantees your right to have a lawyer for criminal cases. If you cannot afford a lawyer, the court must appoint a public defender at no cost — this applies to any criminal case where you could go to jail. Invoke your right to counsel as soon as you are arrested and before answering any questions. At your first court appearance, tell the judge you need a court-appointed attorney."
      },
      "phoneCall": {
        "title": "Contacting an Attorney",
        "description": "Access to counsel; phone rules vary by state and facility",
        "detailedExplanation": `${reviewedRightsCopy.phoneDetail} ${reviewedRightsCopy.callsDetail}`
      },
      "knowCharges": {
        "title": "Right to Know Charges",
        "description": "Must be informed of accusations against you",
        "detailedExplanation": "You have the right to be informed of the charges against you. An initial appearance often occurs within 24–72 hours, depending on the state and custody status; arraignment may occur later. This is not a universal deadline. Court paperwork and your attorney can confirm the schedule and applicable rules."
      }
    },
    "printableCards": {
      "title": "Printable Quick-Reference Cards",
      "description": "Save or print compact guides covering your rights during police encounters and common court stages.",
      "button": "Open Printable Rights Cards"
    },
    "detailedRights": {
      "title": "Your Legal Rights in Detail",
      "tabs": {
        "miranda": "Miranda Warning",
        "arrest": "During Arrest",
        "court": "In Court",
        "prison": "If Convicted"
      },
      "miranda": {
        "title": "Miranda Warning",
        "completeWarning": "The Complete Miranda Warning:",
        "warning1": "You have the right to remain silent.",
        "warning2": "Anything you say can and will be used against you in a court of law.",
        "warning3": "You have the right to an attorney.",
        "warning4": "If you cannot afford an attorney, one will be provided for you.",
        "warning5": "Do you understand the rights I have just read to you?",
        "warning6": "With these rights in mind, do you wish to speak to me?",
        "whenApply": "When Miranda Warning Applies:",
        "apply1": "When you are in police custody AND being interrogated",
        "apply2": "Not required for traffic stops or voluntary questioning",
        "apply3": "Must be given before custodial interrogation begins",
        "apply4": "You can invoke these rights at any time during questioning",
        "alertTitle": "Important:",
        "alertText": "If police don't read you your Miranda warning, statements you made while in custody may not be allowed in court, but this doesn't automatically dismiss your case."
      },
      "arrest": {
        "title": "Rights During Arrest",
        "keyPoints": "What to know during an arrest:",
        "c1": "Your right to remain silent means you are not required to answer police questions beyond providing basic identification in most states. Invoking it requires a clear verbal statement: 'I am invoking my right to remain silent.'",
        "c2": "Miranda safeguards during custodial questioning include the right to remain silent and to request a lawyer; these protections do not depend on formal charges. The Sixth Amendment right to counsel begins when formal criminal proceedings start, not merely upon arrest. This includes an initial appearance before a judicial officer where the charge is explained and liberty is restricted, even before an indictment or formal arraignment. A clear request for a lawyer during custodial questioning requires questioning to stop. Police generally cannot restart it without counsel present; exceptions include the person initiating further discussion and validly waiving the right, or a qualifying break in custody.",
        "c3": "Consenting to a search of your person, vehicle, or home is not required in most situations. Police need a warrant or a recognized legal exception for most searches.",
        "c4": "Physical resistance to an arrest — even an unlawful one — typically carries separate criminal charges. Courts have held that the remedy for an unlawful arrest is legal challenge afterward, not resistance at the time.",
        "c5": "Anything said to police from the moment of arrest can be used as evidence, regardless of intent. Statements meant to explain the situation often complicate it.",
        "shouldDo": "What You Should Do:",
        "do1": "Stay calm and don't resist arrest",
        "do2": "Keep your hands visible",
        "do3": "Exercise your right to remain silent",
        "do4": "Ask for an attorney immediately",
        "do5": "Remember details for your lawyer later",
        "shouldNotDo": "What You Should NOT Do:",
        "dont1": "Don't run or resist physically",
        "dont2": "Don't argue with police",
        "dont3": "Don't consent to searches",
        "dont4": "Don't answer questions without a lawyer",
        "dont5": "Don't sign anything",
        "policePowers": "Police Powers During Arrest:",
        "power1": "Can search you and immediate area for weapons/evidence",
        "power2": "Can seize items in plain view",
        "power3": "Can search your vehicle if arrested during traffic stop",
        "power4": "Cannot search your phone without a warrant (in most cases)"
      },
      "court": {
        "title": "Rights in Court",
        "constitutional": "Legal Rights:",
        "right1": "Right to a fair and speedy trial",
        "right2": "Right to a fair, unbiased jury",
        "right3": "Right to confront witnesses",
        "right4": "Right to present a defense",
        "right5": "Right to appeal conviction",
        "burdenProof": "Burden of Proof:",
        "burden1": "Prosecution must prove guilt beyond reasonable doubt",
        "burden2": "You are presumed innocent until proven guilty",
        "burden3": "You don't have to prove your innocence",
        "burden4": "You have the right not to testify",
        "etiquetteTitle": "Court Etiquette:",
        "etiquetteText": "Dress appropriately, arrive on time, stand when the judge enters, and address the judge as \"Your Honor.\" Your attorney typically presents arguments and responses on your behalf during proceedings."
      },
      "prison": {
        "title": "Rights If Convicted",
        "continuing": "Continuing Rights:",
        "right1": "Right to appeal your conviction",
        "right2": "Right to legal representation for appeal",
        "right3": "Right to humane treatment in prison",
        "right4": "Right to medical care",
        "right5": "Right to practice religion",
        "right6": "Right to communicate with family (with restrictions)",
        "afterRelease": "After Release:",
        "after1": "Possible probation or parole supervision",
        "after2": "Potential employment restrictions",
        "after3": "Loss of certain civil rights (voting, firearms)",
        "after4": "Immigration consequences for non-citizens",
        "after5": "Possible record expungement or sealing",
        "collateralTitle": "Collateral Consequences:",
        "collateralText": "Criminal convictions can affect employment, housing, professional licenses, student aid, and immigration status. Discuss these with your attorney."
      }
    },
    "disclaimer": {
      "title": "Important:",
      "text": "This information is for general education only. It is not legal advice, and no attorney-client relationship is formed by using this site. Information you access here is not protected by legal privilege. Laws vary by state. Talk to a licensed attorney about your specific situation.",
      "needHelp": "Need Immediate Case Support?",
      "emergencyAid": "Emergency Legal Aid",
      "caseGuidance": "Get Case Roadmap"
    }
  },
  "immigration": {
    "common": {
      "importantLabel": "Important:"
    },
    "hero": {
      "title1": "Immigration Enforcement",
      "title2": "Know Your Rights",
      "subtitle": "Essential rights information for both citizens and non-citizens during ICE encounters and deportation proceedings",
      "nextStep": "See emergency resources"
    },
    "criticalAlert": {
      "title": "CRITICAL:",
      "text": "These rights apply to ALL persons in the United States, no matter your citizenship. You have legal protections even during immigration enforcement actions."
    },
    "aosNotice": {
      "date": "Policy Update — May 2026",
      "title": "USCIS changes how green card applications inside the US are evaluated",
      "body": "On May 22, 2026, USCIS issued policy memo PM-602-0199 indicating that adjustment of status — applying for a green card while physically inside the US — is now treated as extraordinary discretionary relief rather than a standard benefit. The default pathway is consular processing at a US Embassy or Consulate abroad. This affects people currently in the US who are eligible for a green card and were planning to apply domestically. Even applicants who meet all legal requirements may be denied under this policy.",
      "cta": "An immigration attorney can explain what this means for a specific situation."
    },
    "rapidResponse": {
      "title": "Emergency: Rapid Response Hotlines",
      "subtitle": "Call immediately if you or someone you know is being targeted by immigration enforcement",
      "selectorLabel": "Show hotlines for your area",
      "textTo": "Text",
      "languagesLabel": "Languages:",
      "verifiedLabel": "Verified",
      "nationalAlwaysTitle": "National hotlines — available everywhere",
      "fullDirectoryLink": "See full national directory (NNIRR)",
      "lastVerifiedNote": "Numbers verified June 2026. If a number appears wrong, please contact us."
    },
    "emergencyRights": {
      "title": "Immediate Rights During ICE Encounters",
      "subtitle": "These rights apply to EVERYONE - citizens, non-citizens, documented, and undocumented persons",
      "constitutionalTitle": "Your Legal Rights",
      "constitutionalRights": {
        "silent": {
          "title": "Right to Remain Silent:",
          "text": "You do NOT have to answer questions about your immigration status, nationality, or where you were born."
        },
        "refuseSearch": {
          "title": "Right to Refuse Searches:",
          "text": "You can refuse to consent to a search of yourself, belongings, car, or home."
        },
        "attorney": {
          "title": "Right to an Attorney:",
          "text": "You have the right to speak with an attorney before answering questions."
        },
        "interpreter": {
          "title": "Right to Interpreter:",
          "text": "You have the right to an interpreter during proceedings."
        }
      },
      "whatNotToDoTitle": "What can be used against you",
      "whatNotToDo": {
        "lie": {
          "title": "Lying or providing false documents:",
          "text": "This is a separate federal crime and can be used against you in immigration court."
        },
        "run": {
          "title": "Running or resisting:",
          "text": "This can lead to additional criminal charges, even if the original stop was unlawful."
        },
        "sign": {
          "title": "Signing without understanding:",
          "text": "Some documents are voluntary departure agreements. Ask to consult an attorney before signing anything."
        },
        "carryDocuments": {
          "title": "Carrying foreign documents:",
          "text": "Foreign passports or IDs can give agents information they may use in enforcement proceedings. Carry only what law requires."
        }
      }
    },
    "deportationPhases": {
      "title": "Deportation Process Phases",
      "subtitle": "Understanding each stage of immigration enforcement proceedings",
      "phase1": {
        "title": "Phase 1: Initial ICE Encounter",
        "rightsTitle": "Your Rights:",
        "rights": {
          "askLeave": "Ask if you are free to leave",
          "warrant": "Request to see a warrant before allowing entry to your home",
          "silent": "Remain silent about immigration status",
          "attorney": "Request an attorney immediately"
        },
        "expectTitle": "What to Expect:",
        "expect": {
          "approach": "ICE agents may approach at home, work, or in public",
          "documents": "They may ask for identification and immigration documents",
          "adminWarrant": "Administrative warrant ≠ judicial warrant",
          "detention": "You may be detained if they believe you're removable"
        }
      },
      "phase2": {
        "title": "Phase 2: Immigration Detention",
        "rightsTitle": "Your Rights in Detention:",
        "rights": {
          "phone": "Right to make phone calls to family and attorney",
          "consulate": "Right to contact your consulate (non-citizens)",
          "interpreter": "Right to interpreters during proceedings",
          "charges": "Right to be informed of charges against you",
          "bond": "Right to request bond hearing (in most cases)"
        },
        "importantTitle": "Important to Know:",
        "important": {
          "duration": "Detention can last weeks, months, or longer",
          "nta": "You will receive a Notice to Appear (NTA)",
          "mandatory": "Some people are subject to mandatory detention",
          "bondAmount": "Bond amounts vary widely ($1,500 - $25,000+)",
          "criminal": "Certain criminal convictions affect bond eligibility"
        }
      },
      "phase3": {
        "title": "Phase 3: Immigration Court Proceedings",
        "rightsTitle": "Court Rights:",
        "rights": {
          "attorney": "Right to an attorney (at your own expense)",
          "interpreter": "Right to an interpreter",
          "examine": "Right to examine evidence against you",
          "present": "Right to present evidence and witnesses",
          "appeal": "Right to appeal negative decisions"
        },
        "outcomesTitle": "Possible Outcomes:",
        "outcomes": {
          "relief": "Relief from removal: Asylum, cancellation, adjustment",
          "voluntary": "Voluntary departure: Leave at your own expense",
          "removal": "Removal order: Forced deportation",
          "continuances": "Continuances: Case postponed for various reasons",
          "closure": "Administrative closure: Case temporarily closed"
        }
      },
      "phase4": {
        "title": "Phase 4: Appeals and Final Removal",
        "rightsTitle": "Appeal Rights:",
        "rights": {
          "deadline": "30-day deadline to file appeal to Board of Immigration Appeals (BIA)",
          "federal": "Possible federal court review after BIA decision",
          "stay": "Stay of removal while appeal is pending (if requested)",
          "motions": "Motions to reopen/reconsider in certain circumstances"
        },
        "processTitle": "Final Removal Process:",
        "process": {
          "schedule": "ICE schedules removal date after final order",
          "period": "90-day removal period (can be extended)",
          "refusal": "Countries may refuse to accept returnees",
          "supervision": "Some individuals may be released under supervision",
          "bar": "Future entry to U.S. may be barred for years"
        }
      }
    },
    "specialProtections": {
      "title": "Special Protections",
      "subtitle": "Additional rights and protections for vulnerable populations",
      "usCitizens": {
        "title": "U.S. Citizens",
        "items": {
          "noDeportation": "Cannot be deported (constitutional protection)",
          "detained": "May be detained if identity is questioned",
          "proof": "Should carry proof of citizenship",
          "contact": "Contact family/attorney immediately if detained",
          "complaints": "File complaints if rights violated"
        }
      },
      "vulnerable": {
        "title": "Vulnerable Populations",
        "pregnant": "Pregnant women: Special custody determination",
        "nursing": "Nursing mothers: Extended family detention alternatives",
        "minors": "Minors: Special procedures and protections",
        "mentallyIll": "Mentally ill: Competency evaluations required",
        "trafficking": "Victims of trafficking: Special visa protections"
      },
      "sanctuary": {
        "title": "Sanctuary Jurisdictions",
        "items": {
          "policies": "Local policies limiting ICE cooperation",
          "notice": "Advance notice of ICE operations (some areas)",
          "know": "Know your local jurisdiction's policies",
          "canOperate": "ICE can still operate in sanctuary areas",
          "contact": "Contact local immigrant rights groups"
        }
      }
    },
    "resources": {
      "title": "Additional Resources & Contacts",
      "subtitle": "Critical phone numbers and resources for immigration emergencies",
      "hotlines": {
        "title": "National Hotlines",
        "nif": {
          "name": "National Immigration Forum",
          "number": "1-800-954-6287",
          "description": "24/7 deportation defense hotline"
        },
        "aclu": {
          "name": "ACLU",
          "number": "Text \"IMMIGRANT\" to 88823",
          "description": "Know your rights information"
        },
        "doj": {
          "name": "DOJ Executive Office for Immigration Review",
          "number": "1-800-898-7180",
          "description": "Attorney list and hearing information"
        }
      },
      "locators": {
        "title": "Locator Services",
        "iceDetainee": {
          "name": "ICE Detainee Locator",
          "url": "ice.gov/detain/ice-ero/locate-detainee",
          "description": "Find detained individuals in ICE custody"
        },
        "legalServices": {
          "name": "Immigration Advocates Network",
          "url": "immigrationadvocates.org/nonprofit/legaldirectory",
          "description": "Find free and low-cost immigration legal services"
        },
        "consulate": {
          "name": "Consulate Locator",
          "url": "state.gov/foreign-embassies",
          "description": "Find your country's consulate in the U.S."
        }
      },
      "prepareTitle": "Prepare Now",
      "prepare": {
        "plan": "Create a family emergency plan",
        "documents": "Keep important documents in a safe place",
        "attorney": "Know immigration attorney contact information",
        "redCard": "Carry an immigration \"red card\" with your rights",
        "trustee": "Designate trusted person for childcare decisions"
      }
    },
    "finalCta": {
      "title": "Get Additional Help",
      "rights": "Learn Your General Rights",
      "local": "Find Local Resources"
    },
    "hub": {
      "detailedGuides": {
        "title": "Detailed Guides",
        "subtitle": "In-depth information on specific immigration topics",
        "dacaCard": {
          "title": "DACA & TPS Information",
          "description": "Eligibility, renewal deadlines, and what to do if your status lapses"
        },
        "raidsCard": {
          "title": "Workplace Raids",
          "description": "Your rights during ICE enforcement, what employers must do"
        },
        "familyCard": {
          "title": "Mixed-Status Family Planning",
          "description": "Emergency plans, caregiver authorization, document preparation"
        },
        "bondCard": {
          "title": "Bond Hearings",
          "description": "Eligibility, hearing process, what to do if denied"
        },
        "attorneyCard": {
          "title": "Find & Verify an Attorney",
          "description": "Avoid fraud, verify credentials, find free legal help"
        },
        "findDetainedCard": {
          "title": "Find a Detained Person",
          "description": "Use the ICE Detainee Locator, understand A-Numbers, bond information, and facility contacts"
        },
        "kyrCard": {
          "title": "Know Your Rights Materials",
          "description": "Printable red cards, ICE encounter scripts, warrant recognition guides"
        },
        "raidsToolkitCard": {
          "title": "Community Raids Toolkit",
          "description": "Safety checklists, emergency contact cards, scenario-specific preparedness guides"
        }
      },
      "backButton": "Back to Immigration Hub"
    },
    "daca": {
      "badge": "Immigration Protection",
      "title": "DACA & TPS Information",
      "subtitle": "Understanding Deferred Action for Childhood Arrivals (DACA) and Temporary Protected Status (TPS) programs, eligibility requirements, and renewal processes.",
      "disclaimer": "Immigration law changes frequently. Always verify current requirements with USCIS.gov or an immigration attorney before taking action.",
      "dacaSection": {
        "title": "DACA (Deferred Action for Childhood Arrivals)",
        "whatIs": "What is DACA?",
        "whatIsText": "DACA provides temporary protection from deportation and work authorization for individuals who came to the U.S. as children. It does not provide a path to citizenship or legal permanent residence.",
        "eligibility": "Basic Eligibility Requirements (set in 2012 — these dates are fixed and do not move forward over time)",
        "req1": "Were under 31 years old as of June 15, 2012 (meaning: born after June 15, 1981)",
        "req2": "Came to the U.S. before age 16",
        "req3": "Continuously resided in U.S. since June 15, 2007",
        "req4": "Were present in U.S. on June 15, 2012",
        "req5": "Currently in school, graduated, or have GED",
        "req6": "No felony, significant misdemeanor, or 3+ misdemeanors",
        "renewal": "Renewal Timeline",
        "renewalText": "DACA is generally granted for two years and renewal is not automatic. USCIS recommends filing 120–150 days before expiration. Processing delays can create gaps in protection and work authorization. A pending DACA renewal does not automatically extend an expired work permit. Check current USCIS instructions and speak with an immigration attorney before expiration."
      },
      "tpsSection": {
        "title": "TPS (Temporary Protected Status)",
        "whatIs": "What is TPS?",
        "whatIsText": "TPS is granted to nationals of designated countries experiencing ongoing armed conflict, environmental disaster, or other extraordinary conditions. It provides temporary lawful status and work authorization.",
        "countries": "Currently Designated Countries",
        "countriesNote": "*List subject to change. Verify current designations at USCIS.gov",
        "benefits": "TPS Benefits",
        "benefit1": "Protection from deportation while TPS is valid",
        "benefit2": "Employment Authorization Document (EAD)",
        "benefit3": "May apply for travel authorization",
        "reregistration": "Re-registration",
        "reregistrationText": "TPS holders must re-register during each re-registration period announced by USCIS. Missing deadlines can result in loss of status."
      },
      "statusLapse": {
        "title": "What If Your Status Lapses?",
        "dontPanic": "Understanding a Status Lapse",
        "dontPanicText": "A lapsed status doesn't mean immediate deportation. Consult with an immigration attorney immediately to understand your options.",
        "gatherDocs": "Gather Documents",
        "gatherDocsText": "Collect all your immigration documents, proof of continuous presence, and any correspondence from USCIS. These will be crucial for any remedy.",
        "seekHelp": "Seek Legal Help",
        "seekHelpText": "Contact an accredited representative or immigration attorney. Many organizations offer free or low-cost consultations for DACA/TPS holders."
      },
      "resources": "Official Resources"
    },
    "raids": {
      "badge": "Workplace Rights",
      "title": "Workplace Raids & Your Rights",
      "subtitle": "Know your rights during ICE workplace enforcement actions. Understanding what agents can and cannot do helps protect you.",
      "criticalAlert": "If ICE is at your workplace right now:",
      "criticalAlertText": "Stay calm. You have rights. Do not run. Do not provide false documents.",
      "yourRights": {
        "title": "Your Rights During a Workplace Raid",
        "silent": "Right to Remain Silent",
        "silentText": "You don't have to answer questions about where you were born, your immigration status, or how you entered the U.S.",
        "refuse": "Right to Refuse Consent",
        "refuseText": "You may decline voluntary requests for documents. Immigration-document duties still apply: noncitizens must show immigration papers they have with them when an immigration agent requests them. Adults must carry issued registration documents. Employment verification is a separate process.",
        "attorney": "Right to an Attorney",
        "attorneyText": "You can request to speak with an attorney before answering any questions.",
        "basis": "Right to Know Basis for Detention",
        "basisText": "If detained, you can ask why and request to see the warrant or documentation."
      },
      "whatNotToDo": {
        "title": "What can be used against you",
        "run": "Running or hiding",
        "runText": "Running may be used against you in court and could result in additional charges.",
        "falseDocs": "Providing false documents",
        "falseDocsText": "Using false documents is a federal crime that can result in imprisonment and bars to future immigration relief.",
        "lie": "Lying about your identity",
        "lieText": "Giving false information to federal agents is a separate federal crime. Remaining silent is a safer option.",
        "sign": "Signing documents without understanding them",
        "signText": "Some forms are voluntary departure agreements. Ask for time to consult an attorney before signing anything."
      },
      "employer": {
        "title": "Employer Obligations",
        "mustProvide": "What Employers Must Provide",
        "must1": "Access to non-public areas only with a judicial warrant (not administrative warrant)",
        "must2": "Reasonable time for employees to consult with counsel if available",
        "must3": "For an I-9 inspection, employers generally receive at least three business days’ notice to produce forms. A warrant or subpoena can permit inspection without that notice.",
        "canDo": "What Employers Can Do",
        "can1": "Request to see the warrant and verify it's signed by a judge",
        "can2": "Contact their attorney before allowing access to non-public areas",
        "can3": "Document the raid (agents' names, badge numbers, actions taken)",
        "can4": "Post Know Your Rights information in the workplace"
      },
      "afterRaid": {
        "title": "After a Workplace Raid",
        "detained": "If You Were Detained",
        "detained1": "Memorize or write down your A-Number",
        "detained2": "Contact family to let them know your location",
        "detained3": "Request to make phone calls - you have this right",
        "detained4": "Don't sign anything without understanding it",
        "detained5": "Ask for a bond hearing if eligible",
        "notDetained": "If You Were Not Detained",
        "notDetained1": "Document everything you witnessed",
        "notDetained2": "Note badge numbers and agent names",
        "notDetained3": "Consult with an immigration attorney",
        "notDetained4": "Report civil rights violations to community organizations",
        "notDetained5": "Create an emergency family plan"
      },
      "emergency": {
        "title": "Emergency Contacts",
        "subtitle": "Keep these numbers saved in your phone",
        "nilc": "National Immigration Law Center",
        "aclu": "ACLU Immigrants' Rights"
      }
    },
    "family": {
      "badge": "Family Protection",
      "title": "Mixed-Status Family Planning",
      "subtitle": "Protect your family by planning ahead. Create emergency plans, designate caregivers, and organize important documents.",
      "planningAlert": "Planning ahead protects your family.",
      "planningAlertText": "Even if nothing happens, having a plan reduces stress and ensures your children are cared for.",
      "documents": {
        "title": "Essential Documents to Prepare",
        "poa": {
          "title": "Power of Attorney",
          "description": "Designates someone to make legal and financial decisions on your behalf if you're detained.",
          "item1": "General POA for financial matters",
          "item2": "Durable POA (survives incapacity)",
          "item3": "Typically needs to be notarized to be legally valid. Requirements vary by state."
        },
        "caregiver": {
          "title": "Caregiver Authorization",
          "description": "Allows a trusted person to care for your children and make day-to-day decisions.",
          "item1": "Authorizes school enrollment",
          "item2": "Allows medical treatment consent",
          "item3": "Duration and medical authority depend on the state and form."
        },
        "guardianship": {
          "title": "Guardianship Nomination",
          "description": "Names your preferred guardian if you can't care for your children long-term.",
          "item1": "Courts consider but don't always follow",
          "item2": "Name backup guardians too",
          "item3": "Notarization is typically required. Verify requirements in your state.",
          "item4": "In California, you may also nominate a joint guardian who shares custody with you, an option expanded by a 2026 law specifically for parents facing immigration detention or deportation."
        }
      },
      "emergencyPlan": {
        "title": "Creating Your Family Emergency Plan",
        "communication": {
          "title": "Communication Plan",
          "step1": "Memorize Key Numbers",
          "step1Text": "Have children memorize a trusted adult's phone number in case you're separated.",
          "step2": "Create a Contact Tree",
          "step2Text": "List 3-5 trusted people who can be called in an emergency. Share this list with your children's school.",
          "step3": "Code Words",
          "step3Text": "Create a family code word that trusted adults will use when picking up children."
        },
        "documentPrep": {
          "title": "Document Preparation",
          "step1": "Gather Birth Certificates",
          "step1Text": "Have copies of all family members' birth certificates, including U.S. citizen children.",
          "step2": "Passport Information",
          "step2Text": "Keep copies of all passports (home country and U.S. if applicable) in a secure location.",
          "step3": "Immigration Records",
          "step3Text": "Store copies of all immigration documents, including A-numbers for detained family members."
        }
      },
      "financial": {
        "title": "Financial & Practical Considerations",
        "bank": "Bank Access",
        "bankText": "Add a trusted person to your bank accounts or set up a joint account so bills can be paid if you're detained.",
        "property": "Property Access",
        "propertyText": "Leave a spare key with a trusted neighbor or friend. Document the location of important items in your home.",
        "medical": "Medical Information",
        "medicalText": "Keep a list of children's medications, allergies, and doctor contacts with your caregiver authorization."
      },
      "generator": {
        "title": "Caregiver authorization forms",
        "description": "Choose your state for government-issued caregiver authorization forms. These documents do not replace a guardianship nomination for long-term custody."
      },
      "freeHelp": "Free Help Available:",
      "freeHelpText": "Many immigrant advocacy organizations offer free assistance with family emergency planning. Contact your local legal aid organization or immigrant rights group for help creating these documents."
    },
    "documentChecklist": {
      "title": "Important Documents Checklist",
      "all": "All",
      "progress": "Progress",
      "privacy": "Your progress is saved only on your device. We do not send data to our servers.",
      "storageTips": "Storage Tips",
      "tip1": "Make digital copies and store in secure cloud storage",
      "tip2": "Give copies to a trusted person who doesn't live with you",
      "tip3": "Consider a bank safe deposit box for originals",
      "tip4": "Never carry all original documents at the same time",
      "printBtn": "Print Checklist",
      "printTitle": "Important Documents Checklist",
      "critical": "Critical",
      "high": "High",
      "medium": "Medium"
    },
    "bond": {
      "badge": "Detention & Release",
      "title": "Immigration Bond Hearings",
      "subtitle": "Understanding the bond process, eligibility requirements, and how to prepare for a bond hearing in immigration court.",
      "importantAlert": "Not everyone is eligible for bond. Some individuals are subject to mandatory detention. An immigration attorney can help determine eligibility.",
      "whatIsBond": {
        "title": "What is Immigration Bond?",
        "delivery": {
          "title": "Delivery Bond",
          "description": "Allows release from detention while the immigration case proceeds. The person must appear at all hearings.",
          "amount": "Typical Amount:",
          "amountValue": "$1,500 - $25,000+",
          "setter": "Who Sets It:",
          "setterValue": "ICE or Immigration Judge"
        },
        "voluntary": {
          "title": "Voluntary Departure Bond",
          "description": "Allows someone to leave the U.S. voluntarily at their own expense. The bond is refunded if they depart by the deadline.",
          "amount": "Typical Amount:",
          "amountValue": "$500 - $5,000",
          "benefit": "Benefit:",
          "benefitValue": "Avoids removal order"
        }
      },
      "eligibility": {
        "title": "Bond Eligibility",
        "mayBeEligible": "May Be Eligible",
        "eligible1": "People with no serious criminal history",
        "eligible2": "Those who are not flight risks",
        "eligible3": "Individuals with strong community ties",
        "eligible4": "People with U.S. citizen family members",
        "eligible5": "Those with steady employment history",
        "mandatoryDetention": "Mandatory detention under § 1226(c) and related statutes",
        "mandatory1": "Aggravated felony convictions",
        "mandatory2": "Certain drug offenses",
        "mandatory3": "Firearms offenses",
        "mandatory4": "Terrorism-related charges",
        "mandatory5": "The 2025 Laken Riley Act adds § 1226(c)(1)(E): specified inadmissibility grounds under § 1182(a)(6)(A), (6)(C), or (7), together with arrest, charge, conviction, or qualifying admission for burglary, theft, larceny, shoplifting, assault on law enforcement, or a crime causing death or serious bodily injury. A conviction is not always required."
      },
      "process": {
        "title": "The Bond Hearing Process",
        "step1": "Request a Bond Hearing",
        "step1Text": "You or your attorney must request a bond hearing before the immigration judge. ICE may also set an initial bond amount that can be challenged.",
        "step2": "Gather Evidence",
        "step2Text": "Prepare documents showing community ties: letters from family, proof of employment, lease agreements, utility bills, tax returns, and character letters.",
        "step3": "Attend the Hearing",
        "step3Text": "The judge will consider whether you're a flight risk or danger to the community. Having an attorney significantly improves outcomes.",
        "step4": "Pay the Bond",
        "step4Text": "If granted, bond must be paid through ICE (not the court). A family member or friend can pay on your behalf. Some organizations offer bond funds."
      },
      "denied": {
        "title": "If Bond is Denied",
        "options": "You Have Options",
        "option1": "Appeal to the Board of Immigration Appeals (BIA)",
        "option2": "Request reconsideration if circumstances change",
        "option3": "File a habeas corpus petition in federal court",
        "timeline": "Timeline",
        "time1": "BIA appeal must be filed within 30 days",
        "time2": "BIA decisions can take several months",
        "time3": "Consult an attorney immediately"
      },
      "resources": {
        "title": "Bond Fund Resources",
        "subtitle": "Can't afford bond? These organizations may be able to help:",
        "bailFund": "National Bail Fund Network",
        "bailFundText": "Directory of local bond funds that help families pay immigration bonds.",
        "raices": "RAICES Bond Fund",
        "raicesText": "RAICES, based in Texas, currently reserves its bond fund for its own detained clients who are granted bond. Contact RAICES directly about representation, service area, eligibility, and available funds; assistance is not guaranteed."
      }
    },
    "attorney": {
      "badge": "Legal Representation",
      "title": "Find & Verify an Immigration Attorney",
      "subtitle": "How to find legitimate immigration legal help and protect yourself from scams.",
      "scamWarning": "Beware of Notario Fraud!",
      "scamWarningText": "In the U.S., \"notarios\" are not authorized to provide legal advice. Only licensed attorneys and DOJ-accredited representatives can represent you in immigration court.",
      "whoCanHelp": {
        "title": "Who Can Legally Help With Immigration Cases?",
        "attorneys": {
          "title": "Licensed Attorneys",
          "description": "Attorneys licensed by any U.S. state bar can represent you in immigration matters, even if they're licensed in a different state.",
          "item1": "Can represent you in court",
          "item2": "Can file applications with USCIS",
          "item3": "Subject to ethical rules and discipline"
        },
        "accredited": {
          "title": "DOJ-Accredited Representatives",
          "description": "Non-attorneys who are trained and authorized by the Department of Justice to represent immigrants. They work at recognized organizations.",
          "item1": "Often offer free or low-cost services",
          "item2": "Can represent you in immigration court",
          "item3": "Work at non-profit organizations"
        }
      },
      "verify": {
        "title": "How to Verify an Immigration Attorney",
        "stateBar": {
          "title": "Check State Bar",
          "description": "Every state has a bar association website where you can verify if an attorney is licensed and in good standing.",
          "link": "ABA Bar Directory"
        },
        "eoir": {
          "title": "EOIR Recognition List",
          "description": "The DOJ maintains a list of recognized organizations and accredited representatives authorized to provide immigration services.",
          "link": "EOIR Roster"
        },
        "aila": {
          "title": "AILA Lawyer Search",
          "description": "The American Immigration Lawyers Association (AILA) has a directory of member attorneys who specialize in immigration law.",
          "link": "AILA Lawyer Search"
        }
      },
      "redFlags": {
        "title": "Red Flags: Signs of Immigration Fraud",
        "warnings": {
          "title": "Warning Signs",
          "item1": "Guarantees a specific outcome or approval",
          "item2": "Claims special connections to USCIS or judges",
          "item3": "Asks you to sign blank forms",
          "item4": "Won't provide a written contract",
          "item5": "Encourages you to lie on applications",
          "item6": "Keeps your original documents",
          "item7": "Uses the title \"notario\" or \"immigration consultant\""
        },
        "legitimate": {
          "title": "Signs of a Legitimate Attorney",
          "item1": "Provides a written fee agreement",
          "item2": "Explains risks and possible outcomes honestly",
          "item3": "Gives you copies of all documents filed",
          "item4": "Returns your original documents",
          "item5": "Responds to your questions and calls",
          "item6": "Is verifiable through state bar or EOIR",
          "item7": "Has you review and sign forms yourself"
        }
      },
      "freeHelp": {
        "title": "Free & Low-Cost Legal Help",
        "organizations": "Legal Aid Organizations",
        "org1": "Catholic Charities immigration services",
        "org2": "CLINIC (Catholic Legal Immigration Network)",
        "org3": "Local legal aid societies",
        "org4": "Law school immigration clinics",
        "findingHelp": "Finding Help",
        "find1": "Search ImmigrationAdvocates.org",
        "find2": "Contact your local bar association",
        "find3": "Ask community organizations"
      },
      "reportFraud": {
        "title": "Report Immigration Fraud",
        "subtitle": "If you've been a victim of immigration fraud, report it:",
        "ftc": "FTC Complaint",
        "eoir": "EOIR Complaint"
      }
    }
  },
  "courtRecords": {
    "design": {
      "viewDocket": "View docket",
      "searching": "Searching court records…",
      "fullAccess": "Results from the RECAP Archive and case law database.",
      "limitedAccess": "Full RECAP access is unavailable. Results may be limited.",
      "about": "About RECAP",
      "locator": "Find a courthouse",
      "sources": "Data sources"
    },
    "hero": {
      "title": "Court Records Search",
      "subtitle": "Search free court records from the RECAP Archive and case law database"
    },
    "freeFirstAlert": {
      "title": "Free First Policy:",
      "text1": "We search the free RECAP Archive first. If a document isn't available for free, we'll show you where to find it on PACER (which charges fees). Install the",
      "linkText": "RECAP browser extension",
      "text2": "to automatically save your PACER purchases to the free archive."
    },
    "searchParams": {
      "title": "Search Parameters",
      "description": "Enter at least one search criterion below",
      "searchTerm": "Search Term",
      "searchTermPlaceholder": "Keywords, party names...",
      "caseName": "Case Name",
      "caseNamePlaceholder": "Smith v. Jones",
      "docketNumber": "Docket Number",
      "docketNumberPlaceholder": "1:20-cv-12345",
      "searchButton": "Search Court Records",
      "semanticSearchLabel": "AI-Powered Semantic Search",
      "semanticSearchNew": "NEW",
      "semanticSearchOnDesc": "Using natural language to find cases by meaning and intent",
      "semanticSearchOffDesc": "Using keyword matching to search case names and docket numbers",
      "semanticSearchPlaceholder": "Describe what you're looking for..."
    },
    "results": {
      "title": "Search Results",
      "totalResults": "{{count}} total results",
      "noResults": "No results found",
      "searchFailed": "Search failed. Please try again or refine your search criteria.",
      "recapSection": "RECAP Archive - Federal Court Filings ({{count}})",
      "opinionsSection": "Case Law Opinions ({{count}})",
      "filed": "Filed: {{date}}",
      "decided": "Decided: {{date}}",
      "free": "FREE",
      "viewOnPacer": "View on PACER",
      "viewOpinion": "View Opinion",
      "downloadFree": "Download Free PDF",
      "natureOfSuit": "Nature of Suit:",
      "assignedTo": "Assigned to:",
      "referredTo": "Referred to:",
      "dateTerminated": "Date Terminated:",
      "citedBy": "Cited by {{count}} cases",
      "citations": "Citations:",
      "status": "Status:",
      "precedentialStatus": "Court Decision Type:"
    },
    "partialFailure": {
      "title": "Partial Search Failure:",
      "text": "Some search services are unavailable.",
      "recapFailed": "RECAP docket search failed.",
      "opinionsFailed": "Case law opinion search failed.",
      "incomplete": "Results shown may be incomplete."
    }
  },
  "statutes": {
    "feedback": {
      "emptyTitle": "No statutes were returned.",
      "emptyHint": "Try a different term or clear the search. No matches here does not mean no relevant law exists.",
      "clear": "Clear search",
      "searching": "Searching statutes…",
      "results_one": "{{count}} statute found",
      "results_other": "{{count}} statutes found",
      "source": "Source",
      "selectState": "Select a state",
      "chooseState": "Select a state to view the available statutes.",
      "citationLabel": "Statute citation",
      "lookUp": "Look up",
      "citationHint": "Enter a citation above to look for statute text from OpenLaws."
    },
    "reader": {
      "heading": "Criminal laws.",
      "accent": "Go to the source.",
      "intro": "Search federal and state criminal statutes by law name, citation, or keyword.",
      "example": "A citation points to a law",
      "title": "Title",
      "code": "United States Code",
      "section": "Section",
      "query": "Law name, citation, or keyword",
      "search": "Search",
      "federal": "Federal laws",
      "state": "State laws",
      "lookup": "Live lookup",
      "glossary": "Legal glossary",
      "counsel": "Right to counsel",
      "sources": "About our data sources",
      "official": "Official source",
      "summary": "Summary",
      "penalties": "Penalties",
      "untitled": "Untitled statute",
      "related": "Related pages"
    },
    "liveText": {
      "readLaw": "Read the Law",
      "hideStatuteText": "Hide Statute Text",
      "fetching": "Fetching statute from OpenLaws...",
      "viewOnOpenLaws": "View on OpenLaws",
      "source": "Source: OpenLaws · Live statute text",
      "unavailable": "Full statute text not available for this citation ({{citation}}). Check with your attorney for the exact statute language."
    },
    "errors": {
      "loadFailed": "Statute search is temporarily unavailable. Please try again later.",
      "retry": "Try again",
      "citationFailed": "The official-text provider is temporarily unavailable. Please try the citation lookup again later.",
      "invalidCitation": "That citation format isn't recognized. Try a standard citation format and search again.",
      "citationNotFound": "No statute found for \"{{citation}}\". Try adjusting the citation format or check that the citation is correct."
    }
  },
  "recapExtensions": {
    "hero": {
      "title": "RECAP Browser Extensions",
      "subtitle": "Free browser tools to make court records more accessible and affordable"
    },
    "disclaimer": {
      "title": "Third-Party Tool Disclaimer",
      "important": "Important:",
      "text": "RECAP browser extensions are developed and maintained by Free Law Project, an independent nonprofit organization. While we provide these links for your convenience, please note:",
      "items": {
        "security": "We are not responsible for the security, functionality, or privacy practices of the RECAP extensions",
        "risk": "Installation and use of these extensions is at your own risk",
        "availability": "We do not guarantee the availability or performance of these third-party tools",
        "review": "Please review Free Law Project's own terms of service and privacy policy before installing"
      },
      "acknowledge": "By clicking the links below, you acknowledge that you are leaving our site and accessing a third-party service."
    },
    "whatIsRecap": {
      "title": "What is RECAP?",
      "subtitle": "RECAP turns PACER around (it's PACER spelled backwards!)",
      "description1": "RECAP is a suite of browser extensions that makes federal court records free and accessible. When you use PACER (the federal court records system that charges per page), RECAP automatically saves your purchases to a free, public archive. Anyone with RECAP installed can then access those documents for free.",
      "description2": "With tens of thousands of users contributing, the RECAP Archive now contains millions of federal court documents that would otherwise cost money to access. It's a crowdsourced solution to making justice more accessible.",
      "developedBy": "Developed by Free Law Project",
      "nonprofitDesc": "RECAP is maintained by Free Law Project, a 501(c)(3) nonprofit dedicated to making legal materials more accessible through technology, data, and advocacy."
    },
    "benefits": {
      "title": "Why Use RECAP?",
      "saveMoney": "Save Money",
      "saveMoneyDesc": "Access documents others have already purchased, reducing your PACER costs",
      "helpCommunity": "Help the Community",
      "helpCommunityDesc": "Every document you buy from PACER is automatically saved to the free archive",
      "instantAccess": "Instant Access",
      "instantAccessDesc": "See which documents are free directly in PACER before you buy",
      "openSource": "Open Source & Privacy Focused",
      "openSourceDesc": "Maintained by Free Law Project, a nonprofit dedicated to legal transparency"
    },
    "howItWorks": {
      "title": "How It Works",
      "step1": "Install the RECAP extension for your browser",
      "step2": "When you search PACER, free documents from RECAP are highlighted",
      "step3": "If you purchase a document from PACER, RECAP automatically saves it to the archive",
      "step4": "Other RECAP users can then access that document for free"
    },
    "install": {
      "title": "Install RECAP",
      "subtitle": "Choose your browser to install the extension",
      "installFor": "Install for {{browser}}",
      "chromeDesc": "Chrome Web Store",
      "edgeDesc": "Via Chrome Web Store",
      "firefoxDesc": "Firefox Add-ons",
      "safariDesc": "Mac App Store",
      "afterInstalling": "After installing:",
      "afterInstallingDesc": "The extension works automatically in the background. Just use PACER normally, and RECAP will show you which documents are free and save your purchases to the archive."
    },
    "learnMore": {
      "title": "Learn More",
      "officialWebsite": "RECAP Official Website",
      "browseArchive": "Browse RECAP Archive",
      "aboutFreeLaw": "About Free Law Project",
      "searchArchive": "Search RECAP Archive"
    }
  },
  "legalGlossary": {
    "reader": {
      "heading": "Legal language.",
      "accent": "Plain explanations.",
      "intro": "Find a term from a court document, a conversation, or a guide. Search by its name or another word used for it.",
      "search": "Find a legal term",
      "topic": "Topic",
      "allTopics": "All topics",
      "all": "All",
      "guide": "Explore the related guide",
      "related": "Related resources",
      "rights": "Know Your Rights",
      "resources": "All resources",
      "guidance": "Case Guidance"
    },
    "hero": {
      "title": "Legal Glossary",
      "subtitle": "Understanding legal terms and concepts to help you navigate the criminal justice system"
    },
    "navigation": {
      "backToHome": "Back to Home",
      "termsCount": "{{count}} of {{total}} terms"
    },
    "search": {
      "placeholder": "Search legal terms, definitions, or keywords...",
      "browseByLetter": "Browse by Letter:",
      "filterByCategory": "Filter by Category:",
      "clearFilters": "Clear All Filters"
    },
    "terms": {
      "title": "Legal Terms & Definitions",
      "relatedTerms": "Related Terms:",
      "commonUsage": "Common Usage:",
      "examples": "Examples:",
      "legalContext": "Legal Context:",
      "aliases": "Also known as:",
      "categories": "Categories:"
    },
    "results": {
      "noResults": "No terms found",
      "tryDifferentSearch": "Try a different search term or clear filters"
    }
  },
  "process": {
    "hero": {
      "title": "Criminal Justice Process Timeline",
      "subtitle": "Step-by-step guide through arrest, first court appearance, trial, and sentencing"
    },
    "crossLinks": {
      "timeline": "Interactive guide — select your stage to see rights and tips",
      "quickRef": "Printable cards with your rights at every stage"
    },
    "alert": {
      "important": "Important:",
      "text": "The exact timing and steps can be different in each state and for different cases. Always talk to a real lawyer for help with your specific situation."
    },
    "steps": {
      "yourRights": "Your Rights at This Stage:",
      "whatToExpect": "What to Expect:",
      "step1": {
        "title": "Arrest",
        "description": "Law enforcement takes you into custody based on probable cause or a warrant.",
        "timeframe": "Immediate",
        "rights": [
          "Right to remain silent",
          "Right to an attorney",
          reviewedRightsCopy.phoneShort,
          "Right to be informed of charges"
        ]
      },
      "step2": {
        "title": "Booking",
        "description": "Processing at the police station including fingerprints, photos, and personal information.",
        "timeframe": "1-3 hours",
        "rights": [
          "Right to medical attention if needed",
          "Right to contact attorney or family",
          "Right to humane treatment"
        ]
      },
      "step3": {
        "title": "First Court Appearance",
        "description": "First court appearance where charges are formally read and you enter a plea.",
        "timeframe": "24-72 hours",
        "rights": [
          "Right to be informed of charges",
          "Right to have attorney present",
          "Right to request public defender",
          "Right to reasonable bail"
        ]
      },
      "step4": {
        "title": "First Hearing",
        "description": "Court determines if there's probable cause to believe you committed the crime.",
        "timeframe": "1-2 weeks",
        "rights": [
          "Right to challenge evidence",
          "Right to cross-examine witnesses",
          "Right to attorney representation"
        ]
      },
      "step5": {
        "title": "Discovery",
        "description": "Both sides exchange evidence, witness lists, and other case information.",
        "timeframe": "Weeks to months",
        "rights": [
          "Right to see prosecution's evidence",
          "Right to present defense evidence",
          "Right to expert witnesses"
        ]
      },
      "step6": {
        "title": "Trial",
        "description": "Formal presentation of evidence before a judge or jury to determine guilt or innocence.",
        "timeframe": "Varies",
        "rights": [
          "Right to jury trial",
          "Right to confront witnesses",
          "Right to remain silent",
          "Right to present defense"
        ]
      },
      "step7": {
        "title": "Sentencing",
        "description": "If convicted, the court determines the appropriate punishment.",
        "timeframe": "2-6 weeks after trial",
        "rights": [
          "Right to speak at sentencing",
          "Right to appeal",
          "Right to fair and proportional punishment"
        ]
      }
    },
    "additionalInfo": {
      "title": "Important Notes",
      "pleaBargains": {
        "title": "Plea Bargains",
        "text": "Most criminal cases are resolved through plea bargains rather than going to trial — approximately 97% in federal courts and an estimated 94–97% in state courts. This happens during the discovery phase when prosecutors and defense attorneys negotiate reduced charges or sentencing in exchange for a guilty plea. (Source: U.S. Sentencing Commission, 2024 Sourcebook of Federal Sentencing Statistics; BJS, Felony Defendants in Large Urban Counties, 2009)"
      },
      "speedyTrial": {
        "title": "Speedy Trial Rights",
        "text": "The law guarantees your right to a quick trial. Federal cases must usually start within 70 days of being charged or your first court appearance. State rules vary, often ranging from 60 to 180 days."
      },
      "publicDefender": {
        "title": "Getting a Public Defender",
        "text": "If you can't pay for a lawyer, you have the legal right to one. Public defenders are assigned when you first go to court. You may need to fill out a form to show you can't afford a lawyer."
      },
      "bondBail": {
        "title": "Bond and Bail",
        "text": "Bail is money paid to the court to ensure you return for trial. If you can't afford bail, you may remain in custody or request a bail hearing. Some jurisdictions offer release on recognizance (ROR) for low-risk defendants."
      }
    },
    "guides": {
      "title": "Understanding Key Legal Processes",
      "subtitle": "Learn about important decisions you may face during your case. Click each section to expand and learn more.",
      "bail": {
        "title": "Cash Bail",
        "intro": "Bail is money held by the court to make sure you come back for your court dates. Here's what you need to know as a defendant. Note: bail law is changing rapidly across the United States. Some states have ended or restricted cash bail; others have expanded the power to hold defendants without bail. The information below reflects general principles — ask your attorney what applies in your jurisdiction. (Sources: Pretrial Justice Institute; Arnold Foundation Pretrial Research, 2013; Bail Reform Act of 1984, 18 U.S.C. § 3142)",
        "whatIs": {
          "title": "What is bail?",
          "description": "Bail is a way to get out of jail while waiting for your case to be finished. You pay money (or someone pays for you), and the court holds it until your case ends.",
          "points": [
            "Bail is not a fine or punishment - it's like a deposit",
            "If you go to all your court dates, you get the money back (minus any fees)",
            "The purpose is to make sure you don't run away before trial"
          ]
        },
        "howSet": {
          "title": "How bail amounts are set",
          "description": "A judge decides your bail amount based on several things:",
          "factors": [
            "How serious your charges are",
            "Your criminal history (if any)",
            "Whether you have strong ties to the community (job, family, home)",
            "Whether you're considered a flight risk",
            "Your ability to pay",
            "Public safety concerns"
          ]
        },
        "options": {
          "title": "Your bail options",
          "types": [
            {
              "name": "Cash Bail",
              "description": "You pay the full bail amount to the court. You get it all back when the case ends (if you showed up to court)."
            },
            {
              "name": "Bail Bond (through a bondsman)",
              "description": "You pay a bail bondsman about 10-15% of the bail amount. They pay the full bail. You do not get that fee back under any circumstances — not if your charges are dropped, not if you are found not guilty. It is gone the moment you pay it."
            },
            {
              "name": "Property Bond",
              "description": "You use property (like a house) as collateral instead of cash. If you don't show up, the court can take the property."
            },
            {
              "name": "Release on Recognizance (ROR)",
              "description": "You're released with just a promise to return - no money required. This is for lower-risk defendants with strong community ties."
            },
            {
              "name": "Unsecured Bond (Signature Bond)",
              "description": "You sign a promise to pay a set amount if you fail to appear. No money is paid upfront. Unlike release on recognizance (ROR), an unsecured bond has a monetary amount attached. Availability and conditions vary by jurisdiction."
            }
          ]
        },
        "cantAfford": {
          "title": "What if you can't afford bail?",
          "description": "Don't lose hope. There are steps you can take:",
          "options": [
            "Ask your lawyer to request a bail reduction hearing",
            "Gather evidence of community ties (job letter, family support, lease)",
            "Look into bail funds - nonprofit organizations that help pay bail",
            "Ask family or friends if they can help with a bail bond",
            "In some areas, there are pretrial services programs as alternatives"
          ]
        },
        "conditions": {
          "title": "Conditions of release",
          "description": "Even if you post bail, the judge may set rules you must follow while out:",
          "examples": [
            "Check in with a pretrial officer regularly",
            "Stay in the area (no travel without permission)",
            "Avoid contact with certain people (like witnesses or victims)",
            "No alcohol or drugs, possibly with testing",
            "Wear an ankle monitor",
            "Keep or find a job",
            "Obey a curfew"
          ]
        },
        "missCourt": {
          "title": "What happens if you miss court?",
          "description": "Missing a court date is serious. Here's what can happen:",
          "consequences": [
            "The court will typically issue a warrant for your arrest if you miss a required court appearance",
            "You'll lose your bail money (or the bondsman will look for you)",
            "You could face additional criminal charges for failure to appear",
            "It will be much harder to get bail again",
            "The judge may view you as less trustworthy when deciding your case"
          ]
        },
        "preventiveDetention": {
          "title": "Can the judge deny bail entirely?",
          "description": "Yes. A judge can order you held until trial with no option for bail. This is called preventive detention. It happens when the judge decides that no bail amount would make it safe to release you, or that you are very likely to flee.",
          "points": [
            "Federal courts and many states allow judges to deny bail for serious charges like violent felonies, drug trafficking, and certain weapons offenses",
            "Some states have expanded preventive detention in recent years — others have limited it",
            "Being detained before trial does not mean you are guilty — you are still legally presumed innocent",
            "Your attorney can request a detention hearing to challenge the decision",
            "Even if bail is denied at first, your attorney may be able to ask again if your circumstances change"
          ]
        },
        "schedule": {
          "title": "What is a bail schedule, and can it be changed?",
          "description": "A bail schedule is a list set by the court that assigns a standard bail amount to each type of charge. It allows people to post bail quickly — sometimes before even seeing a judge.",
          "points": [
            "Bail schedules are common for misdemeanors and lower-level felonies",
            "The scheduled amount may not reflect your ability to pay or your personal situation",
            "You have the right to ask for a bail hearing before a judge, who can lower, raise, or remove the scheduled amount",
            "Bail schedules are being challenged in courts across the country — some judges have ruled they are unconstitutional if they don't account for what the defendant can actually afford",
            "Your attorney can request a bail hearing and argue for a lower amount or for release on recognizance"
          ]
        },
        "landscape": {
          "title": "The changing law around bail",
          "description": "Bail law is one of the fastest-changing areas in criminal justice right now. What is true in one state may not be true in another — and laws that were in effect last year may have changed.",
          "points": [
            "Several states (including New Jersey, Illinois, and others) have largely ended cash bail — defendants are released based on risk, not how much money they have",
            "Other states have expanded the power to detain defendants without bail",
            "Courts are actively debating whether bail schedules that ignore ability to pay are constitutional",
            "Federal bail law (the Bail Reform Act of 1984) has its own rules that differ from state law",
            "The safest approach: ask your attorney what the current rules are in your specific jurisdiction"
          ]
        },
        "riskAssessment": {
          "title": "Risk assessment tools and what they mean for you",
          "description": "Many courts now use software tools to help judges decide whether to release a defendant. These tools are called pretrial risk assessment instruments.",
          "points": [
            "They use factors like your age, charge type, and criminal history to predict the likelihood of missing court or re-arrest",
            "The tool gives the judge a score or recommendation — but the judge is not required to follow it",
            "These tools have been criticized for racial and economic bias, and their accuracy is disputed",
            "If a risk assessment is used in your case, ask your attorney to explain what it said and whether it can be challenged",
            "Being labeled \"high risk\" by a tool does not mean bail must be denied — it is one factor among many"
          ]
        }
      },
      "plea": {
        "title": "Plea Bargains",
        "intro": "Approximately 97–98% of criminal convictions are resolved through guilty pleas rather than trials. Understanding this process helps you make informed decisions. (Source: U.S. Sentencing Commission, FY 2024; ABA Plea Bargain Task Force Report, 2023)",
        "whatIs": {
          "title": "What is a plea bargain?",
          "description": "A plea bargain is an agreement between you (the defendant) and the prosecutor. You agree to plead guilty to a charge, and in return, you get something - usually a lighter sentence or fewer charges.",
          "points": [
            "It's a negotiation - your lawyer bargains on your behalf",
            "The judge must approve the agreement",
            "You give up your right to a trial when you accept",
            "Once accepted, it's very hard to take back"
          ]
        },
        "types": {
          "title": "Types of plea deals",
          "deals": [
            {
              "name": "Charge Bargaining",
              "description": "You plead guilty to a less serious charge. For example, a felony might be reduced to a misdemeanor."
            },
            {
              "name": "Sentence Bargaining",
              "description": "You plead guilty to the original charge, but the prosecutor recommends a lighter sentence to the judge."
            },
            {
              "name": "Count Bargaining",
              "description": "If you face multiple charges, some are dropped in exchange for pleading guilty to others."
            },
            {
              "name": "Fact Bargaining",
              "description": "Certain facts are left out of the case, which can affect sentencing (less common)."
            }
          ]
        },
        "rights": {
          "title": "Your rights during plea negotiations",
          "description": "Remember, you have important rights in this process:",
          "list": [
            "You can ALWAYS reject any plea offer - nobody can force you to accept",
            "You have the right to go to trial instead",
            "You must be told about immigration consequences before pleading (if applicable)",
            "You can ask for time to think about an offer",
            "You should always talk to a lawyer before deciding"
          ]
        },
        "questions": {
          "title": "Questions to ask before accepting",
          "description": "Before you agree to any plea deal, make sure you understand:",
          "list": [
            "Exactly what am I pleading guilty to?",
            "What is the maximum sentence I could get?",
            "What sentence is the prosecutor recommending?",
            "Is the judge required to follow the recommendation?",
            "Will I have a criminal record? Can it ever be expunged?",
            "How will this affect my immigration status (if applicable)?",
            "Will I be able to own firearms?",
            "Will I have to register as a sex offender (if applicable)?",
            "What happens if I violate probation?"
          ]
        },
        "collateral": {
          "title": "Collateral consequences",
          "description": "Pleading guilty can affect your life beyond the sentence. These are called 'collateral consequences':",
          "consequences": [
            "Immigration: Can lead to deportation, denial of citizenship, or visa problems",
            "Employment: Some jobs require background checks; certain professions may be off-limits",
            "Housing: Public housing and some landlords may reject you",
            "Education: May affect financial aid or admission to schools",
            "Voting: In some states, felons lose voting rights",
            "Gun rights: Felonies and some misdemeanors prevent gun ownership",
            "Professional licenses: Some convictions prevent becoming a nurse, teacher, etc.",
            "Child custody: May be considered in family court decisions"
          ]
        },
        "decide": {
          "title": "Accept the deal or go to trial?",
          "description": "This is one of the most important decisions in your case. Here are factors to consider:",
          "acceptTitle": "Consider accepting if:",
          "acceptReasons": [
            "The evidence against you is strong",
            "The deal significantly reduces your potential sentence",
            "Going to trial could result in much worse consequences",
            "The deal allows you to avoid certain charges with serious collateral consequences",
            "Your lawyer strongly recommends it"
          ],
          "trialTitle": "Consider going to trial if:",
          "trialReasons": [
            "You are truly innocent",
            "The evidence against you is weak",
            "Your constitutional rights were violated (illegal search, coerced confession)",
            "The plea offer isn't much better than what you'd get at trial",
            "You're willing to accept the risk for a chance at acquittal"
          ]
        }
      }
    },
    "legalDisclaimer": {
      "title": "Legal Disclaimer:",
      "text": "This information is for educational purposes only and does not constitute legal advice. Laws and procedures vary by state and federal jurisdiction. Always consult with a qualified attorney for advice specific to your situation."
    }
  },
  "counselDesign": {
    "label": "Right to Counsel",
    "heading": "A lawyer’s role.",
    "accent": "Your right to one.",
    "subtitle": "Understand when the right to counsel applies, what it covers, and why questioning and criminal proceedings involve different protections.",
    "explore": "Start with your question.",
    "sectionsLabel": "Page sections",
    "related": "Related guides",
    "help": "Find legal help.",
    "findHelp": "Public defenders & legal aid"
  },
  "standaloneGuides": {
    "bail": {
      "heading": "Bail &",
      "subtitle": "Understand release options, costs, conditions, and the questions to raise with your attorney.",
      "support": "Support with finances and court costs",
      "accent": "pretrial release."
    },
    "plea": {
      "heading": "Plea agreements.",
      "subtitle": "Explore what an agreement can mean, the rights involved, and its possible effects on your life.",
      "support": "Immigration information and support",
      "accent": "Know what you’re considering."
    },
    "orientation": "Understand bail & release.",
    "immediate": "Cost, conditions, and court dates.",
    "rules": "How the rules are applied.",
    "agreement": "What a plea can involve.",
    "effects": "The wider effects of a decision.",
    "context": "About this guide.",
    "related": "Related resources",
    "help": "Need help understanding your options?",
    "findHelp": "Find legal help",
    "sources": "Sources"
  },
  "caseTimeline": {
    "design": {
      "feesTitle": "Court fines and fees are set at sentencing",
      "feesDescription": "Fines, probation fees, restitution, and surcharges are typically ordered here. Many courts offer fee waivers and payment plans for those who qualify.",
      "feesLink": "Learn about managing court costs",
      "reentryTitle": "Planning for what comes after sentencing?",
      "reentryDescription": "The Re-entry Resources hub covers ID restoration, housing, employment with a record, and voting rights, with direct action steps and verified resources.",
      "reentryLink": "Go to Re-entry Resources",

      "heading": "Understand the process. One stage at a time.",
      "count": "Stage {{step}} of {{total}}",
      "previous": "Previous stage",
      "next": "Next stage",
      "state": "See rules for your state (optional)",
      "bailLink": "How bail works: types, options if you can't pay, and conditions"
    },
    "title": "Case Timeline & Process",
    "subtitle": "Follow the stages of a criminal case from start to finish. Select your current stage to see what to expect and your rights.",
    "nextStep": "Choose your current stage",
    "selectStage": "Select a stage to learn what happens and what your rights are",
    "yourRights": "Your Rights",
    "whatToKnow": "What to Know",
    "viewQuickRef": "Quick-Reference Card",
    "disclaimer": {
      "title": "Important:",
      "text": "Every case is different. The stages shown are a general guide for a typical criminal case. Your case may have additional or fewer steps. Always consult with your attorney about your specific situation.",
      "deadlines": "Dates and timeframes may be estimates, can change by jurisdiction or court order, and must be verified with your attorney and the current official rule."
    },
    "stages": {
      "arrest": {
        "title": "Arrest",
        "timeframe": "Minutes to hours",
        "description": "An arrest happens when police take you into custody. You may be handcuffed and taken to a police station. This can happen with or without a warrant. Officers must have probable cause to believe you committed a crime.",
        "rights": [
          "You have the right to remain silent",
          "You have the right to an attorney",
          "You do not have to consent to a search",
          "You have the right to know why you are being arrested"
        ],
        "tips": [
          "Resistance during arrest typically leads to additional criminal charges, even when the arrest feels unlawful",
          "If you want to invoke your right to remain silent, courts recognize language like: 'I am exercising my right to remain silent'",
          "To invoke your right to counsel, courts recognize language like: 'I want a lawyer'",
          "Note officer badge numbers, patrol car numbers, and any witnesses if you can",
          "Signing documents during or after an arrest can have lasting legal consequences. Your attorney should review anything before you sign"
        ]
      },
      "booking": {
        "title": "Booking",
        "timeframe": "1-4 hours",
        "description": "After arrest, you are taken to a jail or police station for booking. This is the administrative process of recording your information. Your personal belongings will be taken and stored.",
        "rights": [
          "You still have the right to remain silent",
          reviewedRightsCopy.phoneShort,
          "You can request medical attention if needed",
          "Your belongings must be returned when you are released"
        ],
        "tips": [
          "You will be fingerprinted, photographed, and have personal property inventoried",
          reviewedRightsCopy.callsShort,
          "Conversations in the holding area are not protected by any privilege. Other detainees or staff may repeat what they hear",
          "Demeanor during booking is documented and can affect how subsequent proceedings unfold",
          "Ask when you will see a judge so you understand the timeline"
        ]
      },
      "firstAppearance": {
        "title": "First Appearance",
        "timeframe": "24-72 hours after arrest",
        "description": "Your first time before a judge. The charges are formally read, and the judge decides about bail. If you cannot afford an attorney, you can request a public defender at this stage.",
        "rights": [
          "Right to be informed of the charges",
          "Right to an attorney (public defender if you can't afford one)",
          "Right to request reasonable bail",
          "Right to plead not guilty"
        ],
        "tips": [
          "Plea options arise at this hearing. The right choice depends on the specific facts of your case and requires attorney guidance",
          "Request a public defender if you cannot afford a lawyer",
          "Dress appropriately and address the judge as 'Your Honor'",
          "Statements made in open court are on the record. Save case discussions for private conversations with your attorney",
          "Judges consider community ties — family, employment, length of residence — when making bail decisions"
        ]
      },
      "pretrial": {
        "title": "Pretrial",
        "timeframe": "Weeks to months",
        "description": "The period between your first appearance and trial. Your attorney reviews evidence, files motions, and may negotiate with the prosecutor. Plea bargain discussions often happen during this phase.",
        "rights": [
          "Right to see all evidence the prosecution has (discovery)",
          "Right to a speedy trial",
          "Right to have your attorney file motions on your behalf",
          "Right to reject any plea deal offered"
        ],
        "tips": [
          "Stay in close contact with your attorney",
          "Attend every court date — missing one leads to a bench warrant",
          "Bail violations, including accidental ones, typically result in immediate re-arrest",
          "Social media posts about active cases can be obtained by prosecutors and used as evidence. Many attorneys advise against public case discussion",
          "Approximately 97–98% of convictions result from guilty pleas, not trials (USSC, 2024)"
        ]
      },
      "discovery": {
        "title": "Discovery",
        "timeframe": "Part of pretrial phase",
        "description": "Both sides exchange evidence. The prosecution must share all evidence with your defense attorney, including anything that might help prove your innocence (this is called the Brady Rule).",
        "rights": [
          "Right to see all evidence against you",
          "Right to evidence that could prove your innocence (Brady material)",
          "Right to challenge evidence through motions",
          "Right to have your attorney review all discovery materials"
        ],
        "tips": [
          "Attorney-client privilege protects communications with your attorney — this is why attorneys need a complete factual picture",
          "Help your attorney identify potential witnesses",
          "Documents and records relevant to your case may be important to your defense. Your attorney will advise what to collect and preserve",
          "Your attorney may file motions to suppress improperly obtained evidence",
          "Keep notes of anything you remember about the incident while memory is fresh"
        ]
      },
      "trial": {
        "title": "Trial",
        "timeframe": "Days to weeks",
        "description": "If your case goes to trial, both sides present their case before a judge or jury. The prosecution must prove your guilt beyond a reasonable doubt. You have the right to testify or remain silent.",
        "rights": [
          "Right to a trial by jury (for most criminal cases)",
          "Right to confront and cross-examine witnesses",
          "Right to present your own evidence and witnesses",
          "Right to testify or to remain silent (cannot be held against you)",
          "Presumption of innocence until proven guilty"
        ],
        "tips": [
          "Trial strategy is developed by your attorney based on the specific facts and applicable law in your case",
          "Dress professionally and be respectful in court",
          "How defendants present themselves in court can influence how judges and juries perceive the proceedings",
          "Whether to testify carries significant legal consequences either way. Your attorney must advise on this based on your specific situation",
          "The burden of proof is on the prosecution, not on you"
        ]
      },
      "sentencing": {
        "title": "Sentencing",
        "timeframe": "Immediately or weeks after verdict",
        "description": "If found guilty, the judge determines your punishment based on sentencing guidelines, the severity of the crime, your criminal history, and other factors. You have the right to speak before sentencing.",
        "rights": [
          "Right to speak at your sentencing (allocution)",
          "Right to have your attorney present mitigating factors",
          "Right to appeal the conviction or sentence",
          "Right to fair and proportional punishment (8th Amendment)"
        ],
        "tips": [
          "Judges commonly weigh whether a defendant has demonstrated accountability for the offense as a mitigating factor",
          "Rehabilitation efforts — counseling, employment, education — are factors courts regularly consider at sentencing",
          "Letters from family and community members can be submitted as mitigating evidence. Your attorney can advise on their preparation and use",
          "Ask your attorney about sentencing alternatives such as probation or community service",
          "The right to appeal has strict deadlines. Your attorney should advise on this immediately after sentencing"
        ]
      }
    }
  },
  "quickRef": {
    "reader": {
      "title": "Know your rights.",
      "accent": "At a glance.",
      "rights": "Know your rights",
      "timeline": "Case timeline",
      "consequences": "Hidden consequences of a conviction",
      "pleaNote": "A plea can have consequences beyond jail time, including effects on housing, work and immigration."
    },
    "title": "Quick-Reference Cards",
    "subtitle": "Compact, printable guides for your rights at every stage. Save them to your phone or print them out.",
    "printAll": "Print All Cards",
    "tabs": {
      "police": "Police Encounters",
      "court": "Court Stages",
      "all": "All Cards"
    },
    "disclaimer": {
      "title": "Important:",
      "text": "These cards provide general information about your rights. Laws vary by state and situation. This is not legal advice. Always consult with an attorney about your specific case."
    },
    "police": {
      "title": "If You Are Stopped by Police",
      "stay": "Rights and questions",
      "stay1": "A person who chooses to invoke the right to remain silent can say clearly: “I am invoking my right to remain silent.” Silence alone may not be enough; identification duties can still apply.",
      "stay2": "A person who chooses to decline consent can say: “I do not consent to a search.” This does not prevent a search supported by another lawful basis.",
      "stay3": "Whether a person is free to leave depends on whether the encounter is voluntary or a lawful detention.",
      "stay4": "During custodial questioning, a person who chooses to request counsel can say clearly: “I want a lawyer present before answering questions.” An unclear reference to a lawyer may not invoke that right.",
      "doHeading": "Encounter details",
      "do1": "Officers may give instructions concerning hands and movement during a stop.",
      "do2": "Name and identification duties vary by state and by the type of encounter, including traffic stops.",
      "do3": "Language, hearing or other communication needs can affect the encounter.",
      "do4": "Officer names, badge numbers and patrol-car numbers can help identify who was present.",
      "do5": "Dates, locations and contemporaneous notes can help a lawyer understand what occurred.",
      "dontHeading": "Legal considerations",
      "dont1": "Physical resistance can create safety risks and additional allegations, even when an arrest is disputed.",
      "dont2": "The legality of police conduct can be reviewed later through legal proceedings or complaint processes.",
      "dont3": "Whether a search is lawful depends on its legal basis and circumstances, not consent alone.",
      "dont4": "Statements to police may become evidence. Questions about answering are matters for case-specific legal advice.",
      "dont5": "Documents can contain waivers, admissions or conditions with legal consequences.",
      "ifArrested": "If You Are Arrested",
      "arrested1": "During custodial questioning, a clear request for a lawyer can require questioning to stop under the applicable rules.",
      "arrested2": reviewedRightsCopy.phoneShort,
      "arrested3": "Conversations with others about a case may not be confidential and may become evidence.",
      "arrested4": reviewedRightsCopy.timingShort
    },
    "arraignment": {
      "title": "Arraignment",
      "expect": "What to Expect",
      "expect1": "The judge reads the charges against you",
      "expect2": "You enter a plea; available options vary by jurisdiction",
      "expect3": "Bail amount may be set or modified",
      "expect4": "The court considers requests for appointed counsel under applicable eligibility rules.",
      "say": "Common courtroom topics",
      "say1": reviewedRightsCopy.pleaShort,
      "say2": "Requests for appointed counsel can involve questions about financial eligibility.",
      "say3": "The judge may ask whether the charge and the hearing process are understood.",
      "dontSay": "Things to be aware of",
      "dontSay1": "Statements made in open court are on the record and can be used in subsequent proceedings",
      "dontSay2": "Entering a plea before speaking with an attorney means making a decision with permanent legal effects without knowing all options",
      "dontSay3": "Arguing with the judge or prosecutor at arraignment does not help your case and can affect how future proceedings unfold",
      "rights": "Your Rights",
      "right1": "Right to counsel and, when legally eligible, appointed counsel",
      "right2": "Right to know the charges against you",
      "right3": "Right to request reasonable bail",
      "right4": "Right to a speedy trial"
    },
    "bail": {
      "title": "Bail Hearing",
      "expect": "What to Expect",
      "expect1": "Judge decides whether to grant bail and how much",
      "expect2": "Factors: severity of charge, flight risk, community ties, criminal history",
      "expect3": "You or your attorney can argue for lower bail or release",
      "expect4": "Conditions of release may be set (curfew, no contact orders, etc.)",
      "say": "What courts typically consider",
      "say1": "Judges consider community ties — family, employment, and length of residence — when assessing flight risk",
      "say2": "A history of appearing for court dates and complying with legal obligations is relevant to bail decisions",
      "say3": "Courts may consider alternatives to cash bail, such as electronic monitoring or regular check-ins, when standard bail presents hardship",
      "dontSay": "Things to be aware of",
      "dontSay1": "Statements about the underlying case at a bail hearing are on the record and can affect the prosecution",
      "dontSay2": "Commitments made to the court at a bail hearing that are not met can result in bail revocation",
      "dontSay3": "How defendants present themselves before the court can affect judicial impressions throughout the case",
      "rights": "Your Rights",
      "right1": "Protection against excessive bail; release is not guaranteed",
      "right2": "Applicable procedures for a release hearing",
      "right3": "Available procedures to seek review of a bail decision"
    },
    "pretrial": {
      "title": "Pretrial / Discovery",
      "expect": "What to Expect",
      "expect1": "Both sides exchange evidence (discovery process)",
      "expect2": "Your attorney may file motions to suppress evidence or dismiss charges",
      "expect3": "Plea bargain negotiations often happen during this phase",
      "expect4": "This phase can take weeks to months",
      "say": "Common pretrial topics",
      "do1": "Communication with counsel concerns hearing dates, evidence and case-specific decisions.",
      "do2": "Missing a court date can lead to a warrant or bail forfeiture, depending on the applicable rules and court decision.",
      "do3": "An alleged release-condition violation can lead to a hearing, changed conditions or revocation; the process and findings matter.",
      "do4": "Documents, records, and potential witnesses may be relevant to your defense. Your attorney will guide what to gather",
      "dontSay": "Things to be aware of",
      "dont1": "Social media posts about active cases can be obtained by prosecutors and used as evidence",
      "dont2": "Contact with witnesses or alleged victims during an active case can raise obstruction concerns. Your attorney should advise before any such contact",
      "dont3": "Plea agreements have permanent legal effects, including collateral consequences on housing, employment, and immigration. Your attorney must walk through all implications",
      "rights": "Your Rights",
      "right1": "Right to see all evidence against you (Brady Rule)",
      "right2": "Right to a speedy trial",
      "right3": "Right to present your own evidence and witnesses"
    },
    "plea": {
      "title": "Plea Hearing",
      "expect": "What to Expect",
      "expect1": "The judge asks if you understand the plea and its consequences",
      "expect2": "You must confirm the plea is voluntary and not coerced",
      "expect3": "The judge explains the maximum possible sentence",
      "expect4": "Sentencing may happen immediately or be scheduled later",
      "say": "How the hearing typically proceeds",
      "say1": "The judge will ask whether you understand the plea terms and its consequences",
      "say2": "The judge will ask whether your plea is voluntary and not the result of threats or promises",
      "say3": "You have the right to ask your attorney to explain anything before responding",
      "dontSay": "Things to be aware of",
      "dontSay1": "Stating 'I didn't do it' while entering a guilty plea typically leads the judge to reject the plea, since courts require a factual basis",
      "dontSay2": "Plea agreements carry collateral consequences beyond the sentence itself — including effects on immigration, housing, and employment. These must be understood before agreeing",
      "dontSay3": "You have the right to ask for more time before entering a plea. Rushing into a plea agreement has permanent legal effects",
      "rights": "Your Rights",
      "right1": "Right to withdraw a guilty plea in certain circumstances",
      "right2": "Right to know the full consequences before pleading",
      "right3": "Right to reject any plea deal and go to trial"
    },
    "sentencing": {
      "title": "Sentencing",
      "expect": "What to Expect",
      "expect1": "The judge considers sentencing guidelines, victim impact statements, and your background",
      "expect2": "Your attorney can present mitigating factors (first offense, employment, family responsibilities)",
      "expect3": "Possible outcomes: fines, probation, community service, imprisonment, or combination",
      "expect4": "You may have the opportunity to address the court",
      "say": "What courts typically weigh",
      "say1": "Judges commonly consider whether a defendant has demonstrated genuine accountability for the offense as a mitigating factor",
      "say2": "Rehabilitation efforts taken since the offense — counseling, classes, employment — are factors courts regularly weigh",
      "say3": "Family responsibilities and community ties are factors courts may consider when determining the type and length of sentence",
      "dontSay": "Things to be aware of",
      "dontSay1": "Statements that minimize the offense or shift responsibility to others can affect how a judge views the case",
      "dontSay2": "Arguing with the judge's questions at sentencing can affect judicial impressions",
      "dontSay3": "How a defendant presents at sentencing is one factor courts weigh. Your attorney can advise on what is appropriate to your situation",
      "rights": "Your Rights",
      "right1": "Right to speak at your sentencing (allocution)",
      "right2": "Right to appeal the sentence",
      "right3": "Right to fair and proportional punishment (8th Amendment)",
      "right4": "Right to have your attorney present"
    }
  },
  "diversionPrograms": {
    "directory": {
      "lookupUnavailable": "ZIP code lookup unavailable",
      "lookupHelp": "We could not identify the state for this ZIP code. Try again, or clear the ZIP code and choose a state. This does not mean there are no programs in your area.",
      "retry": "Try ZIP lookup again",
      "title": "Explore diversion.",
      "accent": "Understand your options.",
      "intro": "Find diversion and alternative sentencing programs by location and program type. Review the details with your lawyer to understand what may apply to your case.",
      "location": "City, county, state, or ZIP code",
      "details": "Eligibility and contact details",
      "notice": "Availability, eligibility, requirements, and outcomes vary. Confirm the current details with your lawyer and the program before making a decision.",
      "related": "Related pages"
    },
    "hero": {
      "title": "Diversion Programs",
      "subtitle": "Find treatment, community service, and supervision programs that may resolve charges outside of traditional prosecution"
    },
    "navigation": {
      "backToHome": "Back to Home",
      "programsCount": "{{count}} of {{total}} programs",
      "totalPrograms": "{{total}} programs available"
    },
    "search": {
      "placeholder": "Enter your zip code, county, or city...",
      "filterByState": "Filter by State:",
      "allStates": "All states",
      "federalPrograms": "Federal Programs",
      "filterByProgramType": "Filter by Program Type:",
      "allProgramTypes": "All program types",
      "clearAllFilters": "Clear All Filters",
      "searching": "Searching for programs near you..."
    },
    "initialState": {
      "title": "Search for Diversion Programs",
      "description": "Enter your city, county, or state above to find diversion programs in your area.",
      "programCount": "We have {{count}} programs across multiple states ready to help."
    },
    "expandedSearch": {
      "message": "Showing all {{count}} programs in {{state}} for ZIP code {{zipCode}}. These programs may be available to you or accept referrals from your area."
    },
    "infoBanner": {
      "title": "What are Diversion Programs?",
      "description": "Diversion programs allow eligible defendants to avoid traditional prosecution by completing treatment, community service, or other requirements. Successful completion often results in dismissed charges or reduced penalties.",
      "disclaimer": "This directory lists programs and their eligibility criteria as reported by the programs themselves. Program availability and terms vary by jurisdiction. Whether a specific program is appropriate for your situation is a decision for you and your attorney. This page does not form an attorney-client relationship."
    },
    "programCard": {
      "location": "Location",
      "county": "County",
      "moreLocations": "+{{count}} more",
      "programTypes": "Program Types",
      "eligibility": "Eligibility",
      "contactInformation": "Contact Information",
      "visitWebsite": "Visit Website"
    },
    "emptyState": {
      "title": "No programs found in this area",
      "description": "We have programs listed for all 50 states and DC, but local metro-area coverage may be limited in some regions. Try searching by state name, or use the NDAA National Diversion Directory below for a more detailed local search.",
      "clearFilters": "Clear Filters",
      "ndaaLink": "Search NDAA National Directory"
    },
    "quickNav": {
      "legalGuidanceTitle": "Understand Your Charges",
      "legalGuidanceDesc": "Get a plain-language overview of what to expect based on your charges and state.",
      "legalGuidanceButton": "View Case Roadmap",
      "recordClearingTitle": "Learn About Record Clearing",
      "recordClearingDesc": "Check if you're eligible to expunge or seal your criminal record.",
      "recordClearingButton": "Check Eligibility"
    }
  },
  "recordExpungement": {
    "hero": {
      "title": "Record Expungement",
      "subtitle": "Check if you're eligible to clear your criminal record and get a fresh start"
    },
    "navigation": {
      "backToHome": "Back to Home"
    },
    "infoBanner": {
      "title": "What is Record Expungement?",
      "description": "Expungement removes or seals criminal records from public view, helping you move forward without the burden of past convictions affecting employment, housing, or other opportunities.",
      "stateNote": "Each state has different rules, waiting periods, and eligibility requirements."
    },
    "eligibilityForm": {
      "title": "Check Your Eligibility",
      "stateQuestion": "Which state was your conviction in?",
      "statePlaceholder": "Select your state...",
      "federalCourt": "Federal Court",
      "offenseTypeQuestion": "What type of offense was it?",
      "misdemeanor": "Misdemeanor",
      "felony": "Felony",
      "completionDateQuestion": "When did you complete your sentence/probation?",
      "offenseCategoryQuestion": "What type of offense was it? (e.g., drug possession, DUI, theft, assault)",
      "offenseCategoryPlaceholder": "e.g., drug possession, theft, DUI, assault",
      "multipleConvictions": "I have multiple convictions on my record",
      "checkEligibility": "Check Eligibility",
      "reset": "Reset"
    },
    "eligibilityResult": {
      "likelyEligible": "Likely Eligible",
      "possiblyEligible": "Possibly Eligible",
      "unlikelyEligible": "Unlikely Eligible",
      "nextSteps": "Next Steps",
      "stateInfo": "{{state}} Expungement Information",
      "overview": "Overview",
      "commonExclusions": "Common Exclusions",
      "moreExclusions": "+{{count}} more",
      "legalSources": "Legal Sources",
      "disclaimerTitle": "Important:",
      "disclaimerText": "This is a preliminary assessment only. Eligibility depends on many factors including specific circumstances, local rules, and judicial discretion. Consult with a qualified attorney for definitive legal advice about your situation."
    },
    "quickNav": {
      "legalHelpTitle": "Need Case Support?",
      "legalHelpDesc": "Get personalized case support for your specific situation.",
      "legalHelpButton": "Get Case Support",
      "diversionProgramsTitle": "Find Diversion Programs",
      "diversionProgramsDesc": "Explore alternative programs that may help avoid conviction.",
      "diversionProgramsButton": "Explore Options"
    }
  },
  "friendsFamily": {
    "hero": {
      "title": "Helping an Arrested Friend or Family Member",
      "subtitle": "Practical steps you can take to support someone who has been arrested or detained"
    },
    "criticalAlert": {
      "title": "First 24 Hours Are Critical:",
      "text": "Quick action can make a significant difference in helping your loved one. Focus on gathering information, securing legal representation, and providing support."
    },
    "sectionTitle": "Step-by-Step Action Plan",
    "step1": {
      "title": "Find Out Where They Are Being Held",
      "description": "The first step is locating which facility is holding your loved one.",
      "howToFindTitle": "How to Find Them:",
      "howToFind1": "Call local police station or county jail",
      "howToFind2": "Check online inmate locator (county sheriff website)",
      "howToFind3": "Call the court clerk's office",
      "howToFind4": "For federal arrests: call Federal Bureau of Prisons",
      "infoToProvideTitle": "Information to Provide:",
      "infoToProvide1": "Full legal name",
      "infoToProvide2": "Date of birth",
      "infoToProvide3": "Approximate date/time of arrest",
      "infoToProvide4": "Location where arrested (if known)"
    },
    "step2": {
      "title": "Secure Legal Representation",
      "description": "Getting a lawyer involved early is one of the most important things you can do.",
      "alertTitle": "Important:",
      "alertText": "If they can't afford a lawyer, they have the right to a public defender. The request happens at their first court appearance — the sooner legal representation is in place, the better.",
      "publicDefenderTitle": "Public Defender",
      "publicDefenderDesc": "The court appoints a public defender at no cost for those who qualify. Tell the judge at the first court appearance that you cannot afford an attorney.",
      "publicDefenderLink": "Learn about your right to a public defender",
      "legalAidTitle": "Legal Aid Organizations",
      "legalAidDesc": "Free or low-cost legal services for qualifying individuals.",
      "legalAidLink": "Find legal aid organizations near you",
      "privateAttorneyTitle": "Private Attorney",
      "privateAttorneyDesc": "Hired representation. Can be expensive but may offer more personalized attention.",
      "alternativeCounselTitle": "If the public defender's office isn't available",
      "alternativeCounselText": "When a public defender has a conflict of interest or the office is at capacity, the court appoints a private attorney from a local panel instead. The person still receives free representation. The process is the same.",
      "alternativeCounselCheck": "Check the court's website for an \"assigned counsel\" or \"appointment panel\" section.",
      "alternativeCounselAsk": "Ask the court clerk directly. They administer the panel and know who is on it.",
      "bailPreparationTitle": "Preparing for the bail hearing",
      "bailPreparationText": "The bail hearing often happens within 24 to 48 hours of arrest. Gathering information before it starts can help the attorney argue for release. Employment records, proof of housing, names of family members in the area, and character references all factor in.",
      "bailPreparationLink": "Bail Preparation Checklist and Templates",
      "drugCaseTitle": "If this is a drug-related case",
      "drugCaseText": "Courts in drug cases often consider whether the defendant has already enrolled in a treatment program when deciding between incarceration and alternatives. Enrolling before the first court appearance can matter. A letter from the program confirming enrollment is something the attorney can present.",
      "drugCaseLink": "Treatment Connection Guide: How to Enroll and Document It"
    },
    "step3": {
      "title": "Gather Important Information",
      "description": "Collect details that will help their attorney and prepare for court proceedings.",
      "keyInfoTitle": "Key Information to Document:",
      "keyInfo1": "Booking number/inmate number",
      "keyInfo2": "Charges filed against them",
      "keyInfo3": "Court date and time",
      "keyInfo4": "Bail amount (if set)",
      "keyInfo5": "Names of arresting officers",
      "keyInfo6": "Case number",
      "keyInfo7": "Name of assigned public defender (if applicable)",
      "keyInfo8": "Witness contact information",
      "keyInfo9": "Which office filed charges (not the police — see below)",
      "prosecutorNote": "The office that filed charges is not the police department. Look at the top of any paperwork for a name like 'Office of the District Attorney,' 'City Attorney,' or 'United States Attorney.' This tells you which court the case is in and which programs may be available — information their attorney will need.",
      "prosecutorCta": "See glossary: Prosecutor",
      "toolkitPromptTitle": "Ready to collect this information?",
      "toolkitPromptText": "The Family Toolkit has a fillable Contact Info Kit, a court record lookup, and more.",
      "toolkitPromptButton": "Open toolkit"
    },
    "step4": {
      "title": "Understand Bail and Bonding",
      "description": "Bail allows temporary release from jail while awaiting trial.",
      "bailOptionsTitle": "Bail Options:",
      "cashBailTitle": "Cash Bail:",
      "cashBailDesc": "Pay full amount to court (refunded after case ends)",
      "bailBondTitle": "Bail Bond:",
      "bailBondDesc": "Pay 10-15% to bondsman (non-refundable)",
      "propertyBondTitle": "Property Bond:",
      "propertyBondDesc": "Use property as collateral",
      "rorTitle": "Release on Recognizance:",
      "rorDesc": "Released without payment (low flight risk)",
      "warningTitle": "Bail Bondsman Warning:",
      "warningText": "If you use a bondsman, you're responsible if the person doesn't appear in court. You could lose your collateral or be required to pay the full bail amount."
    },
    "step5": {
      "title": "Provide Ongoing Support",
      "description": "Being arrested is stressful. Here's how you can help throughout the process.",
      "practicalHelpTitle": "Practical Help:",
      "practicalHelp1": "Attend court hearings for support",
      "practicalHelp2": "Help gather character references",
      "practicalHelp3": "Collect employment records",
      "practicalHelp4": "Secure important documents",
      "practicalHelp5": "Manage their affairs while detained",
      "practicalHelp6": "Deposit money for commissary/phone calls",
      "reentryLead": "Start planning for re-entry now:",
      "reentryLink": "ID, housing, employment, and voting rights",
      "emotionalSupportTitle": "Emotional Support:",
      "emotionalSupport1": "Stay in contact through approved channels",
      "emotionalSupport2": "Write letters if visits aren't possible",
      "emotionalSupport3": "Remain positive and encouraging",
      "emotionalSupport4": "Don't discuss case details on monitored calls",
      "emotionalSupport5": "Help them stay connected with family",
      "emotionalSupport6": "Support mental health needs"
    },
    "warnings": {
      "title": "Important Reminders",
      "jailCallsTitle": "Jail calls are recorded:",
      "jailCallsText": reviewedRightsCopy.callsDetail,
      "interferenceTitle": "Witness contact and interference:",
      "interferenceText": "Contacting witnesses, tampering with evidence, or interfering with an active investigation can result in obstruction charges — for you as well as your loved one. Avoid any action that could be seen as attempting to influence the case."
    },
    "disclaimer": {
      "title": "Legal Disclaimer:",
      "text": "This information is for educational purposes only and does not constitute legal advice. Every situation is different. Consult with a qualified attorney for guidance specific to your loved one's case."
    },
    "orientation": {
      "heading": "What this site can do for you right now",
      "subheading": "You're in the right place. These are the three most useful parts of this site for someone in your situation.",
      "first24h": {
        "title": "First 24 Hours Guide",
        "desc": "A step-by-step walkthrough of what's happening right now — arrest, booking, bail, and how to communicate with your loved one.",
        "cta": "Open the guide"
      },
      "lifeSupport": {
        "title": "Life Support Resources",
        "desc": "An arrest affects more than the legal case. Housing, benefits, employment, and family care — find practical help for each.",
        "cta": "Browse resources"
      },
      "guidance": {
        "title": "Get Guidance for Your Situation",
        "desc": "Once you know the charges, this tool explains what to expect at each stage and what typically matters for this type of case.",
        "cta": "Get guidance"
      }
    },
    "followingCase": {
      "sectionTitle": "Following the Case After Arraignment",
      "sectionSubtitle": "Once the immediate crisis is handled, the case continues for weeks or months. Here is how to stay informed.",
      "courtDocketTitle": "Find the court docket",
      "courtDocketText": "The docket is the official record of everything filed in the case: charges, scheduled hearings, motions, and court orders. Most state courts have a public case search tool on the court's website. Search by the defendant's full legal name and county. The docket updates as events happen.",
      "hearingDatesTitle": "Court dates and continuances",
      "hearingDatesText": "Upcoming hearings appear as scheduled events on the docket. If a hearing is postponed (called a continuance), the new date appears there. Continuances are common. They do not mean something is wrong. Check the docket regularly rather than relying on what was said at the last hearing.",
      "federalTitle": "Federal cases",
      "federalText": "Federal cases are on PACER (pacer.gov). Many documents are also available free through CourtListener, which is integrated into our court records tool. Federal case numbers have a distinctive format; for example, 2:24-CR-00123. If you see a format like that, the case is federal.",
      "vineTitle": "Custody status notifications",
      "vineText": "VINELink (vinelink.com) is a free government service that sends automatic notifications when a detained person's custody status changes, including transfers, scheduled releases, and unexpected releases. Register online or by phone.",
      "continuanceNote": "A continuance is a postponement. Cases routinely have several before a resolution. It is a normal part of the process."
    },
    "probationParole": {
      "sectionTitle": "If your family member is on probation or parole",
      "sectionSubtitle": "An arrest during active supervision is a more complicated situation. Here is what families need to know.",
      "holdTitle": "Posting bail may not release them",
      "holdText": "A supervision hold is separate from bail on the new charges. Even if you pay full bail, a probation or parole hold can keep them in custody. You cannot pay your way out of a supervision hold. Ask the attorney whether both holds need to be addressed.",
      "facilityTitle": "They may be in a different facility than you expect",
      "facilityText": "People on parole who are re-arrested may be transferred to a state correctional facility rather than staying in the local county jail. This is why the county inmate locator may not find them. Search the state Department of Corrections inmate database as well.",
      "parallelTitle": "There are now two separate legal proceedings",
      "parallelText": "The new criminal case and a revocation hearing run at the same time in separate proceedings. These may be in different courts, move on different timelines, and may need different attorneys. A revocation can result in your family member serving the rest of their original sentence — even if the new charges are later dropped.",
      "poTitle": "The probation or parole officer already knows",
      "poText": "The PO is typically notified of an arrest within hours of it appearing in the system. You do not need to call the PO on your family member's behalf.",
      "disclaimer": "Outcomes vary widely by jurisdiction, the nature of the new offense, supervision history, and PO discretion. Getting an attorney who understands both proceedings is the most important step."
    },
    "privacyBanner": {
      "title": "Privacy First:",
      "text": "OpenDefender uses an essential session cookie and temporary in-memory records. See the Privacy Policy."
    },
    "atRisk": {
      "sectionTitle": "What else may be at risk",
      "sectionSubtitle": "A conviction can trigger consequences that go far beyond the sentence itself. These are called collateral consequences — and they can affect your family member's job, housing, benefits, immigration status, and more. The most important time to raise these with an attorney is before any plea decision.",
      "employment": {
        "title": "Employment and professional licenses",
        "text": "A conviction can result in job loss, background-check failures, or automatic suspension of a professional license (nursing, teaching, commercial driver's license, contractor, etc.). These consequences can happen even before sentencing is complete."
      },
      "housing": {
        "title": "Public and subsidized housing",
        "text": "Evidence of qualifying conduct can affect a federally assisted tenancy. An arrest record alone does not establish that conduct. Admission screening and terminating a tenancy have different rules."
      },
      "benefits": {
        "title": "Government benefits (SNAP, SSI, Medicaid)",
        "text": "Some drug felony convictions affect the individual’s SNAP or TANF eligibility under state rules. Other household members may remain eligible. Incarceration can affect SSI, SSDI and Medicaid under separate rules."
      },
      "immigration": {
        "title": "Immigration status",
        "text": "Even a misdemeanor conviction can trigger deportation, denial of citizenship, or loss of visa eligibility for non-citizens. This risk can apply to a guilty plea even before trial. An immigration attorney should review the case early."
      },
      "custody": {
        "title": "Child custody and family court",
        "text": "Charges involving violence, drugs, or children can trigger CPS involvement or be used as grounds to modify custody in family court. These proceedings can run parallel to the criminal case with their own deadlines."
      },
      "firearms": {
        "title": "Firearms, voting, and civil rights",
        "text": "A felony conviction typically results in loss of the right to own or possess a firearm under federal law. In many states, voting rights are temporarily suspended during incarceration or parole. Some states restore these rights automatically; others require a separate application."
      },
      "warningStrong": "These consequences are sometimes called \"invisible punishments\"",
      "warningText": " — they are not announced in court and the attorney handling the criminal case may not raise them unless asked. The best time to address them is before any plea decision is made.",
      "warningCta": "Learn more on our Collateral Consequences page."
    },
    "longTerm": {
      "sectionTitle": "If Your Family Member Has Been in Custody for a While",
      "sectionSubtitle": "The first 48 hours pass. The case continues for weeks or months. Here is how to support someone in custody over a longer period and how to plan for what comes next.",
      "contact": {
        "title": "Staying in contact",
        "item1": "Jail phone calls are recorded and can be monitored. Do not discuss the case, evidence, or anything that could be used in court.",
        "item2": "Mail is typically read by facility staff. Apply the same caution to written letters.",
        "item3": "In-person visitation rules vary by facility. Call the jail to understand scheduling, approved visitor lists, and ID requirements.",
        "item4": "Keeping contact consistent matters for the person's mental health and for demonstrating family support to the court."
      },
      "financial": {
        "title": "Financial support while in custody",
        "item1": "Most facilities have a commissary account system. You can typically deposit money online, by phone, or by money order. The person can use these funds for phone calls, food items, and hygiene products.",
        "item2": "Phone call costs from jail are often high. Services like Securus and ICSolutions are common providers — you can set up a prepaid account to reduce per-call costs.",
        "item3": "A commissary deposit does not give access to outside accounts. Family relationship alone is insufficient. Check joint ownership, the bank’s authorized-signer rules, a financial power of attorney or a court appointment before managing money or changing an address."
      },
      "caseSupport": {
        "title": "Supporting their case from the outside",
        "item1": "Stay in contact with their attorney or public defender. They can update you on court dates and what documentation or character references they need.",
        "item2": "Gather character references from employers, community members, teachers, or religious leaders. Written letters from people who know the person well can be submitted to the court.",
        "item3": "In drug-related cases, helping them enroll in a treatment program — even from custody — can affect sentencing outcomes. Ask the attorney what programs are available."
      },
      "release": {
        "title": "Planning for release",
        "item1": "People leaving custody often need ID documents, a place to stay, and a plan for employment immediately on release. Starting this planning early matters.",
        "item2": "Some release conditions (probation, reporting, treatment programs) begin on the day of release. Knowing the conditions in advance helps avoid violations.",
        "item3": "Our Re-entry Resources page covers ID restoration, housing with a record, and employment rights in detail.",
        "linkText": "Re-entry Resources"
      },
      "selfCare": {
        "title": "Taking care of yourself",
        "text": "Supporting someone through a long legal case is exhausting and stressful. Many families experience anxiety, financial strain, and relationship pressure during this time. The mental health resources on this site are for family members too — not just defendants. Reaching out for support is not a sign of giving up.",
        "linkText": "Mental Health & Treatment Resources"
      }
    },
    "toolkitCta": {
      "title": "Now use the Family Toolkit",
      "text": "Collect contact information, look up court records, and track what needs certified mail, all in one place.",
      "button": "Open toolkit"
    }
  },
  "courtLocator": {
    "design": {
      "zip": "ZIP code",
      "before": "Before you go",
      "notice": "A nearby courthouse may not be the court handling your case. Confirm the address, courtroom, date and time on your court notice or by contacting the court.",
      "federal": "Find a federal court",
      "prepare": "Prepare for your court date",
      "unavailable": "The courthouse search is unavailable. Try again or use the federal court finder.",
      "nearby": "Nearby court locations",
      "website": "Court website"
    },
    "hero": {
      "title": "Find a courthouse.",
      "subtitle": "Search by ZIP code for nearby courthouses and location details."
    },
    "search": {
      "inputPlaceholder": "Enter ZIP code",
      "searchButton": "Find courthouses",
      "searching": "Searching...",
      "error": "Please enter a valid 5-digit ZIP code",
      "errorGeneral": "Unable to search for offices. Please try again or contact your local court for information."
    },
    "results": {
      "title": "Court Search Results",
      "foundCourts": "Found {{count}} courthouse{{plural}} in your area",
      "noCourts": "No courts found",
      "tryDifferent": "Try searching with a different ZIP code"
    },
    "sections": {
      "stateTitle": "State & Local Courts ({{count}})",
      "stateDesc": "Courts organized by county, with same-county courts listed first",
      "federalTitle": "Federal Courts ({{count}})",
      "federalDesc": "Federal courts handle federal crimes and civil cases"
    },
    "courtTypes": {
      "federal": "Federal Court",
      "state": "State Court",
      "municipal": "Municipal Court",
      "traffic": "Traffic Court",
      "bankruptcy": "Bankruptcy Court",
      "court": "Court"
    },
    "courtCard": {
      "phone": "Phone",
      "hours": "Hours",
      "services": "Services",
      "directions": "Get Directions",
      "milesAway": "{{distance}} mi away",
      "distance": "Distance",
      "address": "Address",
      "county": "{{county}} County",
      "miles": "mi"
    },
    "info": {
      "title": "Understanding Court Types",
      "subtitle": "Different courts handle different types of cases. Here's what you need to know.",
      "federal": {
        "title": "Federal Courts",
        "desc": "Handle violations of federal law, including federal crimes, bankruptcy, and cases involving federal agencies or constitutional questions.",
        "examples": "Bank robbery, drug trafficking across state lines, federal tax evasion, immigration violations"
      },
      "state": {
        "title": "State Courts",
        "desc": "Handle most criminal and civil cases, including felonies, misdemeanors, family law, and state law violations.",
        "examples": "Assault, theft, DUI, domestic violence, probate, family court matters"
      },
      "municipal": {
        "title": "Municipal Courts",
        "desc": "Handle local ordinance violations and minor offenses within city limits.",
        "examples": "Noise complaints, zoning violations, minor traffic offenses, city code violations"
      }
    },
    "faq": {
      "title": "Frequently Asked Questions",
      "q1": "How do I know which court handles my case?",
      "a1": "The type of charge determines which court has jurisdiction. Federal crimes go to federal court, state crimes to state court. Check your court summons or contact the court clerk if you're unsure.",
      "q2": "Can I visit the courthouse before my court date?",
      "a2": "Yes, most courthouses are open to the public during business hours. This can help you find the correct courtroom and feel more comfortable on your actual court date.",
      "q3": "What should I bring to court?",
      "a3": "Bring your court summons, valid ID, any relevant documents related to your case, and a pen and paper to take notes. Dress professionally and arrive early."
    },
    "courtInformation": {
      "title": "Important Court Information",
      "courtTypesCard": {
        "title": "Court Types",
        "description": "Different courts handle different types of cases. Federal courts handle federal crimes, state courts handle most criminal cases, and municipal courts handle local violations."
      },
      "courtHoursCard": {
        "title": "Court Hours",
        "description": "Most courts operate Monday through Friday during business hours. Some courts have extended hours or weekend sessions for certain matters."
      },
      "dataSourcesCard": {
        "title": "Data Sources",
        "description": "Local results come from OpenStreetMap. Coverage and contact details vary. Call ahead to confirm hours and procedures."
      }
    }
  },
  "developmentRoadmap": {
    "hero": {
      "title": "Development Roadmap",
      "subtitle": "Our Vision for the Future",
      "description": "Track our progress as we build the most comprehensive free legal assistance platform. This roadmap is transparent, data-driven, and focused on expanding access to justice.",
      "progressTitle": "Development Progress"
    },
    "mission": {
      "title": "Our Mission & Principles",
      "accessToJustice": {
        "title": "Access to Justice",
        "description": "Making case support accessible to everyone, regardless of economic status or location"
      },
      "privacyFirst": {
        "title": "Privacy First",
        "description": "Protecting privacy through data minimization, temporary in-memory records, and disclosed retention"
      },
      "continuousImprovement": {
        "title": "Continuous Improvement",
        "description": "Iterating based on user feedback and evolving legal landscape"
      }
    },
    "stats": {
      "completed": "Completed",
      "inProgress": "In Progress",
      "planned": "Planned",
      "researching": "Researching"
    },
    "categories": {
      "all": "All Categories",
      "data": "Data Sources",
      "features": "Features",
      "infrastructure": "Infrastructure",
      "ai": "AI & Machine Learning",
      "legal": "Legal Content"
    },
    "filters": {
      "title": "Filter by Category",
      "viewAll": "View All"
    },
    "progress": {
      "overall": "Overall Progress",
      "completion": "{{percent}}% Complete"
    },
    "status": {
      "completed": "Completed",
      "inProgress": "In Progress",
      "planned": "Planned",
      "researching": "Researching"
    },
    "priority": {
      "critical": "Critical",
      "high": "High",
      "medium": "Medium",
      "low": "Low"
    },
    "roadmapItem": {
      "estimatedCompletion": "Est. Completion",
      "dependencies": "Dependencies",
      "challenges": "Challenges",
      "impact": "Impact",
      "progress": "Progress"
    },
    "items": {
      "attorneyTools": {
        "title": "Attorney Tools Portal",
        "description": "Dedicated section for licensed attorneys with court records lookup, document resources, and professional tools. Foundation for attorney-specific features.",
        "impact": "Enables specialized features for legal professionals while maintaining shared access to core resources"
      },
      "courtlistener": {
        "title": "CourtListener API Integration",
        "description": "Complete integration with Free Law Project's CourtListener API for 8.4+ million court opinions and federal dockets",
        "impact": "Provides foundational access to federal case law and court records"
      },
      "pacer": {
        "title": "PACER Authentication & Data Access",
        "description": "Implement PACER authentication API and cost-effective document retrieval system",
        "impact": "Access to 500M+ federal court documents and real-time case updates",
        "challenges": {
          "cost": "Cost management for $0.10/page",
          "rateLimit": "Rate limiting compliance",
          "bulk": "Bulk data optimization"
        }
      },
      "stateStatutes": {
        "title": "State Laws Database",
        "description": "Complete 50-state + DC coverage with 5,956 criminal statutes across all offense categories including homicide, assault, theft, fraud, drug offenses, and more. All 51 jurisdictions linked to official legislature websites.",
        "impact": "Full nationwide coverage of state criminal statutes"
      },
      "aiGuidance": {
        "title": "AI Case Support Engine",
        "description": "Advanced AI system for generating personalized case support based on case parameters. Currently powered by Claude Sonnet 4.6 with jurisdiction-aware prompting.",
        "impact": "Core functionality for personalized legal assistance",
        "challenges": {
          "accuracy": "Legal accuracy validation",
          "bias": "Bias detection and mitigation",
          "jurisdiction": "Jurisdiction-specific nuances"
        }
      },
      "attorneyDocGen": {
        "title": "Attorney Document Generation",
        "description": "28 AI-powered document templates for licensed attorneys: 17 criminal motions (all 50 states + DC, by county/ward) and 11 immigration motions (EOIR format, by district/division). Covers all case phases from initial filings through post-sentencing.",
        "impact": "Reduces time burden on public defenders and legal aid attorneys handling high caseloads"
      },
      "publicApiV1": {
        "title": "Public REST API v1",
        "description": "Open API providing third-party access to legal content, criminal charges, diversion programs, glossary terms, and expungement rules. Includes OpenAPI specification, embeddable widgets, CORS support, and rate limiting.",
        "impact": "Enables legal aid organizations and developers to integrate our data into their own tools"
      },
      "securityAudit": {
        "title": "Security & Code Audit",
        "description": "Comprehensive security hardening: removed PII from AI prompts, moved API keys from URLs to secure headers, structured production-safe logging, removed 1,400+ lines of dead code, and uninstalled unused dependencies.",
        "impact": "Stronger data privacy protections and a cleaner, more maintainable codebase"
      },
      "bilingualSupport": {
        "title": "Trilingual English/Spanish/Chinese Support",
        "description": "Full trilingual support across the entire platform including case guidance, rights information, criminal charges, glossary terms, immigration guidance, case timeline, quick-reference cards, and site-wide search. Over 3,150 translation keys in each language.",
        "impact": "Accessible legal information for Spanish-speaking and Chinese-speaking communities navigating the justice system"
      },
      "additionalLanguages": {
        "title": "Additional Language Support",
        "description": "Expand beyond English, Spanish, and Chinese to include Vietnamese, Korean, Tagalog, and other languages common in immigrant communities.",
        "impact": "Broader access for non-English speaking individuals navigating the justice system"
      },
      "expandedJurisdictions": {
        "title": "Expanded Jurisdiction Coverage",
        "description": "Add court-specific rules, local procedures, and jurisdiction-specific guidance for additional states and counties.",
        "impact": "More accurate, locally-relevant guidance for users across the country"
      },
      "judgeAnalytics": {
        "title": "Judge & Court Analytics",
        "description": "Statistical analysis of sentencing patterns, plea agreements, and judicial decision-making",
        "impact": "Predictive insights for case strategy and outcomes",
        "challenges": {
          "privacy": "Data privacy concerns",
          "significance": "Statistical significance",
          "historicalBias": "Bias in historical data"
        }
      },
      "mobileApp": {
        "title": "Mobile Application",
        "description": "Native mobile apps for iOS and Android with offline capabilities for emergency situations",
        "impact": "Accessibility during arrest and emergency situations"
      },
      "privacyEncryption": {
        "title": "Advanced Privacy & Encryption",
        "description": "Complete privacy protection: NLP-based PII detection, anonymous consent tracking, transport encryption (HTTPS), encryption at rest (database), and session-based ephemerality with user-controlled data deletion.",
        "impact": "Maximum privacy protection for vulnerable users"
      },
      "clientE2E": {
        "title": "Client-Side End-to-End Encryption",
        "description": "Advanced future feature: Browser-based encryption where user data is encrypted before leaving the device, ensuring zero-knowledge architecture.",
        "impact": "Ultimate privacy for extremely sensitive consultations",
        "challenges": {
          "keyManagement": "Secure key generation and storage in browser without server access",
          "aiCompatibility": "AI processing requires plaintext - trade-off between encryption and guidance quality"
        }
      }
    },
    "badges": {
      "quickWin": "Quick Win"
    },
    "getInvolved": {
      "title": "Get Involved",
      "subtitle": "This is a community-driven project. Here's how you can contribute:",
      "contribute": {
        "title": "Contribute on GitHub",
        "description": "Submit code, report bugs, or suggest improvements"
      },
      "feedback": {
        "title": "Share Feedback",
        "description": "Tell us what features would help you most"
      },
      "spread": {
        "title": "Spread the Word",
        "description": "Share this tool with those who need legal assistance"
      }
    },
    "featureRequest": {
      "modalTitle": "Request a Feature",
      "description": "Have an idea for how we can better serve individuals navigating the legal system? We'd love to hear from you.",
      "nameLabel": "Your Name",
      "namePlaceholder": "Enter your name",
      "emailLabel": "Email Address",
      "emailPlaceholder": "Enter your email",
      "descriptionLabel": "Feature Description",
      "descriptionPlaceholder": "Describe the feature you'd like to see...",
      "submitButton": "Submit Request",
      "cancelButton": "Cancel",
      "requestButton": "Request a Feature",
      "validationName": "Missing Information",
      "validationNameDesc": "Please fill out all fields.",
      "validationEmail": "Invalid Email",
      "validationEmailDesc": "Please enter a valid email address.",
      "successTitle": "Email Client Opened",
      "successDesc": "Your default email client should open. Please send the email to submit your request.",
      "disclaimer": "By submitting a feature request, you consent to us contacting you about your suggestion. We respect your privacy and will not share your information."
    },
    "transparency": {
      "title": "Commitment to Transparency",
      "description": "We believe in open development. All progress, challenges, and decisions are shared publicly to maintain accountability and build trust with the communities we serve."
    }
  },
  "missionStatement": {
    "reader": {
      "title": "Legal information.",
      "accent": "Open to everyone.",
      "intro": "Free, accessible information and practical support for people facing the U.S. criminal justice or immigration enforcement systems, and the people beside them.",
      "technology": "Technology as a public resource",
      "role": "Our role",
      "privacy": "How we handle information",
      "sources": "Sources and transparency",
      "notice": "Notice & Disclaimers",
      "explore": "Explore what’s here for you",
      "directory": "Browse the resource directory"
    },
    "hero": {
      "title": "Mission Statement",
      "subtitle1": "Public defense in America is underfunded and overstretched. Public defenders and their allies are asked to do the impossible with almost nothing. The gap between what people need and what the system provides is structural, and has gone unaddressed for too long. If you can afford a private attorney or advisors, you already know how the system works differently for you. If, like most people, you can't, you've been left to figure it out on your own. OpenDefender was built to change that.",
      "subtitle2": "OpenDefender is a public good dedicated to providing timely, useful, and accessible assistance to individuals facing the US criminal justice or immigration enforcement systems on their own. The site is free to use. Our code is open source under the MIT License."
    },
    "publicGood": {
      "text": "Free to use · No account required · No paywall · No data sold, ever"
    },
    "goals": {
      "title": "Our Primary Goals",
      "expandAccess": {
        "title": "Expand Access to Justice",
        "description": "Deliver preliminary case support, timely action plans, and practical guidance to anyone in need, at no cost. The people who need this most are the ones who have always been expected to figure it out on their own, in the most frightening hours of their lives."
      },
      "supportDefenders": {
        "title": "Support Client Advocate Workflows",
        "description": "Equip public defenders, legal aid attorneys, and community advocates with fast access to aggregated data, procedural tools, and support resources, so more of their time goes directly to the people they serve, both inside and outside the courtroom."
      },
      "empowerDecisions": {
        "title": "Empower Informed Decision-Making",
        "description": "Enable people to better understand their rights, options, and immediate next steps, through clear, plain-language explanations grounded in reliable data. Everyone deserves the opportunity to protect the life they have worked to build."
      },
      "increaseFairness": {
        "title": "Increase Efficiency and Fairness",
        "description": "Surface public legal data, procedural rules, and advocacy resources so that attorneys, advocates, and informed family members can quickly find what they need, without spending hours searching for it."
      }
    },
    "philosophy": {
      "title": "Why We Built This",
      "opening": "Most legal technology is built for powerful governments, law firms, and the clients they represent. We built OpenDefender for the people.",
      "body": "Tech doesn't have to be extractive and profit driven. Modern tech, including AI, has the potential to be a genuine public resource. It can create public goods that are free, accessible, and actually useful. No gimmicks. Not data harvesting dressed up as a public service. For working people who have spent years navigating a complex legal system weighed against them with little to no help in their corner, that potential matters."
    },
    "principles": {
      "title": "Guiding Principles",
      "description": "This project is guided by the principles of fairness, transparency, data privacy, and compliance with applicable laws and ethical guidelines governing legal practice.",
      "disclaimer": "OpenDefender is not a substitute for a licensed attorney. It is an orientation tool, designed to help you understand what is happening, what your options are, and where to find the right support, whether that is legal, logistical, or personal."
    }
  },
  "errorRecovery": {"title": "Something went wrong", "description": "An unexpected error occurred. You can reload this page or return to the homepage.", "warning": "Reloading or leaving this page may lose unsaved input. Temporary server records expire as described in the Privacy Policy.", "reload": "Reload page", "home": "Go to homepage", "privacy": "Privacy Policy"},
  "missingPage": {"title": "We couldn’t find this page", "description": "The page you’re looking for may have moved, or the link may be incorrect.", "home": "Go to homepage", "resources": "Browse resources"},
  "privacyPolicy": {
    "reader": {"contents": "On this page · {{count}} categories", "index": "Privacy policy contents", "sources": "Data Sources"},
    "hero": {
      "title": "Privacy Policy",
      "subtitle": "We are committed to protecting your privacy. This policy explains how we handle your information.",
      "lastUpdated": "Last Updated: December 3, 2026"
    },
    "notice": {
      "title": "Privacy-First Platform:",
      "description": "We minimize data, use an essential session cookie, and keep case records in temporary server memory rather than a permanent case database."
    },
    "principles": {
      "title": "Our Privacy Principles",
      "noPersonalData": {
        "title": "Data Minimization",
        "description": "Public guidance does not require a name, email address, or phone number. We use an essential six-hour session cookie for security and record ownership. Case records are held in temporary server memory and expire after about six hours, or sooner on service restart."
      },
      "anonymizedData": {
        "title": "Anonymized Data Only",
        "description": "We may collect anonymized, aggregated data for the following purposes:",
        "usage": {
          "metrics": "Understanding how our platform is used to improve user experience",
          "improvements": "Identifying features and resources that are most helpful",
          "integrations": "Providing anonymized insights to third parties who wish to integrate our services into their platforms"
        }
      },
      "noSharing": {
        "title": "No Sale of Personal Data",
        "description": "We do not sell personal data. Hosting, security, mapping, and legal-data providers may process limited request information. AI inputs are sent to Anthropic only when an AI-assisted feature is used."
      }
    },
    "caseData": {
      "title": "How We Handle Case Roadmap and AI Tool Data",
      "summary": "How information is handled depends on the tool. Some tools keep your answers in your browser; AI-assisted tools send information for processing. The distinctions below explain what leaves your device.",
      "memoryOnly": {
        "title": "What is stored — and what is not",
        "description": "Case inputs and generated guidance are held in temporary server memory rather than a persistent public case database. AI features process the fields or document text needed for the request. Free-text fields and chat messages can contain identifying or sensitive case details. Automated redaction is an additional safeguard and may miss those details."
      },
      "piiRedaction": {
        "title": "Additional safeguard: automated redaction before AI processing",
        "description": "Before AI processing, we attempt to redact common identifiers such as phone numbers, email addresses, and Social Security numbers. Automated redaction may miss sensitive details, so it is a safeguard, not a guarantee. AI inputs are processed by Anthropic."
      },
      "autoDelete": {
        "title": "Short-lived case records",
        "description": "Case, feedback and related consent records normally expire from server memory after about six hours or sooner on restart. We use temporary coded identifiers in a shared database to coordinate deletion across servers. These identifiers contain no case details. Some consent, audit and security metadata may stay in memory until the service restarts. Operational logs and provider records follow separate retention schedules."
      },
      "serverRestart": {
        "title": "Forms and tools that work in your browser",
        "description": "The record-clearance and collateral-consequences screeners process answers in your browser. Our caregiver-form selector links to official documents without collecting your family’s form answers. Intake materials, support-page letter editors, and the Mitigation Memo Builder’s core form and export do not send their contents for AI processing. The Letter Generator assembles drafts in your browser without sending letter details to Anthropic. Optional Mitigation AI Polish sends entered information for processing. Ordinary website requests, essential cookies and technical logs still apply."
      }
    },
    "documentSummarizer": {
      "title": "Document Summarizer Privacy",
      "summary": "The Document Summarizer sends extracted document text to Anthropic for summaries. The safeguards and limits below apply.",
      "noStorage": {
        "title": "Temporary document processing",
        "description": "Uploaded document bytes and extracted text are processed in temporary server memory rather than saved to a persistent document database. A service restart may clear them earlier."
      },
      "aiProcessing": {
        "title": "AI processing by Anthropic",
        "description": "Document text is sent to Anthropic to generate summaries. Automated redaction may miss sensitive details. Anthropic generally deletes API inputs and outputs within 30 days, with exceptions for safety and legal requirements."
      },
      "summaryNotStored": {
        "title": "Downloaded and shared copies",
        "description": "OpenDefender does not maintain a permanent public document or summary library. Downloaded files, printed copies, clipboard contents and copies you share are separate from our temporary records. Clearing OpenDefender records does not delete those copies. This also applies to letters, intake materials and mitigation documents."
      },
      "security": {
        "title": "Security and consent",
        "description": "Processing uses encrypted connections. Upload only documents you are authorized to use, remove unnecessary sensitive information, and review every AI-generated summary against the original."
      },
      "supportedFiles": {
        "title": "What You Can Upload",
        "description": "We support text-based PDF, DOCX, TXT and clear images of printed text within the limits shown in the upload tool. Remove unnecessary personal information before uploading."
      },
      "tool": {
        "title": "Document Summarizer",
        "description": "Get an AI-generated plain-language summary of a legal document",
        "close": "Close",
        "consentHeading": "Before you upload a document, please understand:",
        "memoryProcessing": "OpenDefender does not write your document to a persistent document database. It is processed in temporary server memory while the summary is generated.",
        "summaryLibrary": "OpenDefender does not create a permanent summary library. The result is returned to this browser; download a copy if you want to keep one.",
        "aiProcessing": "Your document will be analyzed by Claude, an AI service from Anthropic.",
        "providerRetention": "OpenDefender sends document text, including text read from images, to Anthropic for summarization. Anthropic may keep that text and the summary for up to 30 days, and sometimes longer under its terms.",
        "courtProceedings": "If you are involved in a legal case, you might be asked in court about resources you used to understand legal documents, including this tool.",
        "notLegalAdvice": "This tool provides informational summaries, not legal advice. AI can make mistakes or miss important details. Have an attorney review important legal documents.",
        "reviewLinks": "Review:",
        "privacyLink": "Privacy Policy",
        "termsLink": "Terms of Service",
        "disclosureLink": "Full disclosure",
        "consentAgreement": "I understand how my document will be used and agree to send its text to Anthropic. I understand the summary is not legal advice.",
        "continue": "Continue to Upload Document",
        "chooseDifferent": "Choose Different File",
        "dropHere": "Drop your file here",
        "release": "Release to upload",
        "clickOrDrag": "Click to upload or drag and drop",
        "fileTypes": "PDF/DOCX up to 10 MB; TXT up to 1 MB; PNG, JPEG or WebP up to 5 MB.",
        "imageTextNote": "Images are read as text before summarization. Use a clear image of printed text. Handwriting, diagrams and layout may not be captured; check the summary against the original.",
        "documentType": "Document Type (helps improve summary accuracy)",
        "documentTypes": {
          "contract": "Contract/Agreement",
          "courtFiling": "Court Filing/Motion",
          "evidence": "Evidence Document",
          "general": "General Legal Document",
          "policeReport": "Police Report"
        },
        "supported": "Supported:",
        "back": "Back",
        "summarize": "Summarize Document",
        "analyzing": "Analyzing your document...",
        "processingTime": "This may take up to a minute for larger documents",
        "qnaTitle": "Ask Questions About This Document",
        "qnaDescription": "Ask follow-up questions about the document. Answers use the document text and direct quotations. Each question sends the document text to Anthropic; standard API retention may be up to 30 days.",
        "disclaimerTitle": "Disclaimer",
        "disclaimerBody": "This AI-generated summary is for information only, not legal advice. It may contain mistakes or miss important details. Ask an attorney to review the original document.",
        "privacyTitle": "Privacy and retention",
        "privacyBody": "OpenDefender sends document text, including text read from images, to Anthropic for summarization. Anthropic may keep that text and the summary for up to 30 days, and sometimes longer under its terms.",
        "downloadSummary": "Download Summary",
        "another": "Summarize Another Document"
      }
    },
    "noDataTools": {
      "title": "Browser-based tools",
      "description": "The record-clearance and collateral-consequences screeners process answers in your browser. Intake materials and the Mitigation Memo Builder’s core form and export do not send their contents for AI processing. Optional AI Polish sends entered information for processing. Downloaded copies remain on your device; ordinary website requests and technical logs still apply."
    },
    "technical": {
      "title": "Technical Details",
      "sessions": {
        "title": "Session Data and Cookies",
        "description": "OpenDefender uses an essential od.sid session cookie, normally valid for six hours, for security and record ownership. Browser storage also remembers settings such as language and theme and some tool-usage limits. We do not use advertising cookies or cross-site tracking pixels. If Case Guidance is interrupted, this tab may temporarily save your answers for recovery. They expire after six hours. In a suspended tab, saved answers may remain beyond six hours until the tab resumes."
      },
      "logs": {
        "title": "Server Logs",
        "description": "Our web servers may temporarily collect standard technical information such as IP addresses, browser type, and access times for security and troubleshooting purposes. These logs are retained for a limited time and are not used to identify individual users."
      },
      "external": {
        "title": "External Data Sources",
        "description": "Our platform accesses public legal databases and services to provide you with information:",
        "services": {
          "anthropic": "Anthropic Claude Sonnet 4.6: used for case guidance, document summaries, attorney drafting and summarization, and optional Mitigation AI Polish. Automated redaction before AI processing may miss sensitive details. API inputs and outputs are generally deleted within 30 days, with exceptions for safety and legal requirements, and are not used for model training by default. See ",
          "anthropicTermsLink": "Anthropic’s commercial API terms",
          "anthropicTermsSuffix": " for more details about their data retention.",
          "govInfo": "GovInfo.gov API - for federal criminal statutes (Title 18 USC)",
          "courtListener": "CourtListener API - for case law and court data",
          "recap": "RECAP Archive - for federal court documents",
          "cornell": "Cornell Legal Information Institute - for legal statutes",
          "openLaws": "OpenLaws API - for state statute text and legal data",
          "legiScan": "LegiScan API - for tracking legislative bill changes and statute updates across jurisdictions",
          "bjs": "Bureau of Justice Statistics (BJS) API - for crime statistics and victimization trends",
          "lsc": "Legal Services Corporation (LSC) - for locating civil legal aid organizations near you",
          "eoir": "EOIR.gov - for finding immigration legal service providers in your area",
          "nominatim": "OpenStreetMap Nominatim - for locating nearby courthouses and public defender offices based on your ZIP code. Your location query is sent to this free, open-source mapping service."
        },
        "note": "When you use our platform to search these databases, your queries may be transmitted to those services. We attempt to redact common identifiers before AI processing, but automated redaction may miss sensitive details. Review provider privacy policies and avoid submitting unnecessary personal information."
      },
      "captcha": {
        "title": "CAPTCHA Verification",
        "description": "We use Cloudflare Turnstile to protect our AI-powered features from automated abuse. When you submit a request for legal guidance, Turnstile may collect limited browser information (such as browser type and interaction patterns) to verify you are a real person. This data is processed by Cloudflare and is subject to their privacy policy. We do not receive or store any personal data from this process."
      }
    },
    "rights": {
      "title": "Your Privacy Rights",
      "description": "OpenDefender minimizes data and does not maintain user accounts for public guidance. The following practices apply:",
      "list": {
        "noDataStored": "No permanent public case database; case and feedback records expire from server memory after about six hours",
        "sessionControl": "Closing the browser does not immediately erase server records; expiry or service restart clears temporary case records",
        "noTracking": "No advertising cookies or cross-site tracking; an essential six-hour session cookie is used"
      }
    },
    "changes": {
      "title": "Changes to This Policy",
      "description": "We may update this privacy policy from time to time. The date of the last update is shown at the top of this page. Continued use of our platform after changes constitutes acceptance of the updated policy."
    },
    "contact": {
      "title": "Questions About Privacy?",
      "description": "If you have questions about how we protect your privacy, please reach out through our public GitHub repository or community channels."
    }
  },
  "documentLibrary": {
    "reader": {
      "heading": "Make sense of the paperwork.",
      "search": "Find a document",
      "clear": "Clear filters",
      "note": "These guides explain documents. Names, layouts and requirements can vary. For a copy of your own paperwork, check with the issuing office.",
      "help": "Still working through a document?",
      "helpText": "The AI assistant can explain general terms. A lawyer can help with questions about your case or a deadline.",
      "chat": "Open AI assistant"
    },
    "title": "Case Documents Library",
    "subtitle": "Understand the documents you may receive during your case. Each section is explained in plain language.",
    "importance": {
      "critical": "Critical",
      "important": "Important",
      "informational": "Informational"
    },
    "card": {
      "purpose": "Purpose",
      "whatToDo": "What To Do With This Document",
      "sections": "Document Sections"
    },
    "filter": {
      "label": "Filter by:",
      "phase": "Case Phase",
      "category": "Category",
      "allPhases": "All Phases",
      "allCategories": "All Categories",
      "criminal": "Criminal Justice",
      "immigration": "Immigration",
      "showing": "{{count}} documents"
    },
    "tabs": {
      "criminal": "Criminal Justice",
      "immigration": "Immigration"
    },
    "noDocuments": "No documents match your filters.",
    "cta": {
      "title": "Need Personalized Guidance?",
      "description": "Our AI assistant can help you understand which documents you should have for your specific situation.",
      "button": "Get Guidance"
    }
  },
  "documents": {
    "citationTicket": {
      "title": "Citation / Ticket",
      "description": "A written notice given for minor offenses instead of a physical arrest.",
      "purpose": "This document officially notifies you of the charges against you and tells you when and where to appear in court. It serves as your summons to court.",
      "whatToDo": "Keep this document safe! Note the court date and case number. Failing to appear on the listed date can result in a warrant for your arrest.",
      "sections": {
        "charges": { "label": "Offense/Charges Listed", "explanation": "This section shows what you are accused of doing. It references specific laws or codes you allegedly violated." },
        "courtDate": { "label": "Court Appearance Date", "explanation": "This is the date and time you MUST appear in court. Missing this date can result in additional charges and an arrest warrant." },
        "caseNumber": { "label": "Case/Citation Number", "explanation": "A unique identifier for your case. You'll need this number to look up your case online or when calling the court." },
        "bailAmount": { "label": "Bail/Bond Amount", "explanation": "The amount of money you may need to pay to be released or to avoid jail. Not all citations include this." }
      }
    },
    "arrestWarrant": {
      "title": "Arrest Warrant",
      "description": "A court order authorizing police to arrest you.",
      "purpose": "This document, signed by a judge, gives police legal authority to arrest you. It means a judge found enough evidence (probable cause) to believe you committed a crime.",
      "whatToDo": "If you're shown a warrant, don't resist. Ask for a copy and note the judge's name and charges listed. Contact an attorney immediately.",
      "sections": {
        "probableCause": { "label": "Statement of Probable Cause", "explanation": "This explains why the judge believes you may have committed a crime. It summarizes the evidence or allegations against you." },
        "judgeSignature": { "label": "Judge's Signature", "explanation": "A valid arrest warrant must be signed by a judge or magistrate. Without this signature, the warrant may not be valid." },
        "chargesListed": { "label": "Charges Listed", "explanation": "The specific crimes you are accused of. This determines how serious your case is and what penalties you might face." }
      }
    },
    "propertyVoucher": {
      "title": "Property Voucher",
      "description": "A receipt listing all personal items taken from you during arrest.",
      "purpose": "This is your proof of what belongings police took when you were arrested. You'll need this to get your property back after your case is resolved.",
      "whatToDo": "Keep this document! Check that all items are listed correctly. You'll need the voucher number to reclaim your property. Report any missing items immediately.",
      "sections": {
        "itemsList": { "label": "Items Listed", "explanation": "A detailed list of everything taken from you - wallet, phone, jewelry, cash amounts, etc. Verify this is accurate before signing." },
        "voucherNumber": { "label": "Voucher Number", "explanation": "The unique number you'll need to get your property back. Write this down separately in case you lose the paper." },
        "officerInfo": { "label": "Officer Information", "explanation": "The name and badge number of the officer who took your property. This helps if there are disputes about your belongings." }
      }
    },
    "bookingPapers": {
      "title": "Booking Papers",
      "description": "Documents created when you are processed into jail.",
      "purpose": "These papers record your arrest information, the charges against you, and your personal information. They become part of your arrest record.",
      "whatToDo": "Review for accuracy. Errors in booking papers can cause problems later. Note your booking number - family can use this to locate you or post bail.",
      "sections": {
        "personalInfo": { "label": "Personal Information", "explanation": "Your name, address, date of birth, and physical description. Make sure this is accurate to avoid identity issues." },
        "arrestDetails": { "label": "Arrest Details", "explanation": "When, where, and why you were arrested. This information will be important for your defense." },
        "bookingNumber": { "label": "Booking Number", "explanation": "A unique identifier for your jail stay. Family members can use this to find you in the jail system or arrange bail." }
      }
    },
    "mirandaAcknowledgment": {
      "title": "Miranda Rights Acknowledgment",
      "description": "A form documenting that you were informed of your rights.",
      "purpose": "This documents that police told you about your right to remain silent and your right to an attorney before questioning you.",
      "whatToDo": "You don't have to sign this. If you do, it doesn't mean you're giving up your rights - you can still remain silent and ask for a lawyer at any time.",
      "sections": {
        "rightsListed": { "label": "Rights Listed", "explanation": "Your Miranda rights: right to remain silent, anything you say can be used against you, right to an attorney, right to a free attorney if you can't afford one." },
        "waiverSection": { "label": "Waiver Section", "explanation": "This asks if you voluntarily give up these rights. You do NOT have to sign this. Even if you do, you can invoke your rights at any time during questioning." }
      }
    },
    "criminalComplaint": {
      "title": "Criminal Complaint",
      "description": "The formal document that officially charges you with a crime.",
      "purpose": "This is the prosecutor's official statement of what crimes you're accused of and the basic facts they claim prove you're guilty. It starts your criminal case.",
      "whatToDo": "Read this carefully with your attorney. It tells you exactly what you're being charged with. Your defense strategy will be built around responding to these allegations.",
      "sections": {
        "charges": { "label": "Criminal Charges", "explanation": "The specific crimes you're accused of, including the degree (misdemeanor vs. felony). Each charge has different potential penalties." },
        "factsAlleged": { "label": "Statement of Facts", "explanation": "The prosecutor's version of what happened. This is what they will try to prove at trial. Your attorney will look for weaknesses in this story." },
        "statuteCitations": { "label": "Statute Citations", "explanation": "The specific laws you allegedly broke. These code sections define what the prosecutor must prove to convict you." }
      }
    },
    "arraignmentNotice": {
      "title": "Arraignment Notice",
      "description": "Notice of your first court appearance after arrest.",
      "purpose": "This tells you when and where you must appear for your arraignment - the hearing where you'll be formally told the charges and asked to enter a plea.",
      "whatToDo": "Do not miss this date. Arrive early. The judge will ask you to enter a plea — your attorney must advise you on which to choose. If you do not yet have one, tell the judge at this hearing.",
      "sections": {
        "courtLocation": { "label": "Court Location", "explanation": "The specific courthouse, room number, and address where you must appear. Arrive early to go through security and find the right courtroom." },
        "dateTime": { "label": "Date and Time", "explanation": "Exactly when you must appear. Missing this date will likely result in a bench warrant for your arrest." },
        "caseNumber": { "label": "Case Number", "explanation": "Your unique case identifier. Use this to check in with the court clerk when you arrive." }
      }
    },
    "bailBondOrder": {
      "title": "Bail/Bond Order",
      "description": "The court's decision on bail and conditions for your release.",
      "purpose": "This document explains how much bail you owe, any conditions you must follow while released, and the consequences of violating those conditions.",
      "whatToDo": "Follow ALL conditions strictly. Violations can result in re-arrest and bail being revoked. Keep this document - it lists your next court date.",
      "sections": {
        "bailAmount": { "label": "Bail Amount", "explanation": "The money required for your release. You may pay the full amount (refunded after case ends) or use a bail bondsman (typically 10–15% non-refundable fee, varies by state)." },
        "conditions": { "label": "Release Conditions", "explanation": "Rules you must follow while out on bail - like not contacting certain people, not leaving the state, or drug testing. Breaking these can send you back to jail." },
        "nextCourtDate": { "label": "Next Court Date", "explanation": "Your next required court appearance. Missing this date forfeits your bail money and results in an arrest warrant." }
      }
    },
    "discoveryDocuments": {
      "title": "Discovery Documents",
      "description": "Evidence the prosecution must share with your defense.",
      "purpose": "These are all the materials the prosecutor plans to use against you at trial. Your attorney has the right to see this evidence so they can prepare your defense.",
      "whatToDo": "Review these carefully with your attorney. Discovery can reveal weaknesses in the prosecution's case or evidence that supports your innocence.",
      "sections": {
        "policeReports": { "label": "Police Reports", "explanation": "Officers' written accounts of what happened. These often contain details that can be challenged or contradicted by other evidence." },
        "witnessStatements": { "label": "Witness Statements", "explanation": "What witnesses told police. Your attorney will analyze these for inconsistencies and prepare for cross-examination." },
        "evidenceList": { "label": "Evidence List", "explanation": "Physical evidence, videos, photos, lab results, etc. Your attorney can challenge how this evidence was collected or interpreted." }
      }
    },
    "pleaOffer": {
      "title": "Plea Offer",
      "description": "A written offer from the prosecutor to resolve your case without trial.",
      "purpose": "This proposes a deal: plead guilty to certain charges in exchange for reduced penalties or dropped charges. About 90% of cases are resolved through plea bargains.",
      "whatToDo": "Discuss this carefully with your attorney before responding. Consider the strength of the evidence, potential trial outcomes, and personal circumstances. You don't have to accept.",
      "sections": {
        "offeredCharges": { "label": "Charges You'd Plead To", "explanation": "The specific charges you would admit guilt to. These may be less serious than your original charges." },
        "recommendedSentence": { "label": "Recommended Sentence", "explanation": "What punishment the prosecutor recommends. Note: The judge doesn't have to follow this recommendation." },
        "deadline": { "label": "Offer Deadline", "explanation": "How long you have to accept this deal. After the deadline, the offer may be withdrawn or become less favorable." }
      }
    },
    "subpoena": {
      "title": "Subpoena",
      "description": "A court order requiring you to appear in court or provide documents.",
      "purpose": "This legally compels you to testify as a witness or produce documents/records. Ignoring a subpoena can result in contempt of court charges.",
      "whatToDo": "Take this seriously! Contact an attorney if you have concerns about testifying. You must appear on the date listed unless a judge excuses you.",
      "sections": {
        "appearanceRequired": { "label": "Appearance Details", "explanation": "When and where you must appear. This is not optional - failure to appear can result in arrest." },
        "documentsRequested": { "label": "Documents Requested", "explanation": "Specific records or items you must bring. A 'subpoena duces tecum' requires you to produce documents." }
      }
    },
    "sentencingOrder": {
      "title": "Sentencing Order / Judgment",
      "description": "The official document stating your sentence after conviction.",
      "purpose": "This is the court's final decision on your punishment - jail time, fines, probation, community service, etc. It becomes part of your permanent record.",
      "whatToDo": "Review for accuracy. Understand all conditions you must follow. Know your appeal deadline (usually 30 days). Keep this document for your records.",
      "sections": {
        "sentenceImposed": { "label": "Sentence Imposed", "explanation": "Your specific punishment - jail/prison time, whether it's suspended, and how it will be served (straight time vs. work release, etc.)." },
        "finesRestitution": { "label": "Fines and Restitution", "explanation": "Money you owe - court fees, fines, and payments to victims. These are legally enforceable debts." },
        "probationTerms": { "label": "Probation Terms", "explanation": "Rules you must follow during probation - reporting to a probation officer, drug testing, travel restrictions, etc. Violations can mean jail time." },
        "appealRights": { "label": "Appeal Rights", "explanation": "Information about your right to appeal the conviction or sentence. You typically have 30 days to file an appeal." }
      }
    },
    "noticeToAppearI862": {
      "title": "Notice to Appear (NTA)",
      "description": "The main charging document that starts deportation proceedings.",
      "purpose": "This is ICE's formal notice that they want to deport you. It orders you to appear before an immigration judge and lists the reasons they claim you can be removed from the US.",
      "whatToDo": "Get an immigration attorney IMMEDIATELY. Note your A-number and hearing date. Check the free legal services list provided. Never miss your hearing - it results in automatic deportation order.",
      "sections": {
        "aNumber": { "label": "Alien Registration Number (A-Number)", "explanation": "Your unique 9-digit identifier in the immigration system. You need this to check your case status online or by phone." },
        "charges": { "label": "Immigration Charges", "explanation": "The legal reasons ICE claims you can be deported - overstayed visa, entered without inspection, criminal conviction, etc." },
        "hearingInfo": { "label": "Hearing Information", "explanation": "Date, time, and location of your immigration court hearing. Sometimes says 'TBD' and you'll get a separate notice later." },
        "legalServices": { "label": "Free Legal Services List", "explanation": "Contact information for free or low-cost immigration attorneys in your area. Call these immediately." }
      }
    },
    "recordDeportableAlienI213": {
      "title": "Record of Deportable/Inadmissible Alien",
      "description": "ICE's record of your arrest and the reasons for detention.",
      "purpose": "This documents how and why you were arrested by immigration officers, including any statements you made. It's often used as evidence against you.",
      "whatToDo": "Review this carefully with an attorney. Check for errors in the facts. Any statements you made can be challenged if you weren't properly informed of your rights.",
      "sections": {
        "arrestCircumstances": { "label": "Arrest Circumstances", "explanation": "How, when, and where ICE arrested you. This may include whether they had a proper warrant." },
        "statementsRecorded": { "label": "Statements Recorded", "explanation": "What ICE says you told them during arrest. These statements can be used against you, so verify their accuracy with your attorney." }
      }
    },
    "bondHearingNotice": {
      "title": "Bond Hearing Notice",
      "description": "Notice of your hearing to request release from immigration detention.",
      "purpose": "This tells you when you can ask an immigration judge to set bond so you can be released from detention while your case proceeds.",
      "whatToDo": "Prepare evidence that you're not a flight risk or danger - community ties, employment, family in the US, etc. An attorney can significantly improve your chances.",
      "sections": {
        "hearingDate": { "label": "Hearing Date", "explanation": "When you can present your case for release. Missing this means you stay detained until your removal hearing." },
        "eligibilityInfo": { "label": "Eligibility Information", "explanation": "Some people aren't eligible for bond due to criminal history or other factors. An attorney can explain your specific situation." }
      }
    },
    "warrantOfRemovalI205": {
      "title": "Warrant of Removal/Deportation",
      "description": "The order authorizing ICE to physically deport you.",
      "purpose": "This means an immigration judge has ordered your removal and ICE can now carry out the deportation. This is issued after you've lost your case or given up the right to fight it.",
      "whatToDo": "Contact an attorney immediately about appeal options. You may have limited time (30 days for BIA appeal). Check if you qualify for any relief or protection.",
      "sections": {
        "removalOrder": { "label": "Removal Order", "explanation": "The official order that you must leave the United States. It includes the legal basis for your removal." },
        "appealDeadline": { "label": "Appeal Deadline", "explanation": "How long you have to challenge this order. Missing this deadline may eliminate your options to stay and fight." }
      }
    },
    "orderOfSupervisionI220B": {
      "title": "Order of Supervision",
      "description": "Conditions for release when you have a removal order but can't be immediately deported.",
      "purpose": "If you have a final deportation order but your home country won't accept you or there are other barriers, ICE may release you under supervision with strict conditions.",
      "whatToDo": "Follow ALL conditions strictly. Report as required. Violations can result in re-detention. Continue working with an attorney on options.",
      "sections": {
        "reportingRequirements": { "label": "Reporting Requirements", "explanation": "How often and where you must check in with ICE. Missing a check-in can result in immediate detention." },
        "travelRestrictions": { "label": "Travel Restrictions", "explanation": "Limits on where you can travel. You typically cannot leave the area without permission and definitely cannot leave the US." }
      }
    },
    "expeditedRemovalI860": {
      "title": "Notice of Expedited Removal",
      "description": "An order for quick deportation without a court hearing.",
      "purpose": "This is used when someone is caught at or near the border without valid entry documents. It allows deportation without seeing an immigration judge.",
      "whatToDo": "If you fear persecution in your home country, you MUST tell the officer immediately. Say 'I am afraid to return to my country.' This triggers a credible fear interview.",
      "sections": {
        "removalGrounds": { "label": "Grounds for Removal", "explanation": "Why ICE claims you can be quickly removed - usually entering without inspection or with fraudulent documents." },
        "fearClaim": { "label": "Fear of Return", "explanation": "If you're afraid to go back to your country (fear of violence, persecution, etc.), you MUST express this fear to get a hearing. This is your only chance to avoid immediate removal." }
      }
    },
    "guidance": {
      "documentsSection": {
        "title": "Documents You Should Have",
        "description": "Based on your case stage, you should have received these important documents. Click any document to learn more.",
        "noneFound": "No specific documents expected at this stage.",
        "learnMore": "Learn More",
        "viewLibrary": "View All Documents"
      }
    }
  },
  "guidance": {
    "ohioSavedChargeNotice": "Charge selection needs to be confirmed. The saved roadmap is hidden because its guidance may depend on a charge we could not verify. A new session allows a fresh charge selection; the intake also has an option for people who do not know their charges.",
    "checkOhioCharges": "Check current Ohio charges again",
    "yourCharges": {
      "pendingReviewWarning": {
        "title": "Not yet attorney-reviewed.",
        "body": "This explanation is a general starting point only. Verify specifics with a licensed criminal defense attorney before relying on it."
      },
      "jurisdictionCoverageWarning": {
        "title": "State-specific detail not yet verified.",
        "body": "This is general charge information. We do not have verified state-specific detail for this charge yet. Ask a licensed attorney to confirm the rule, deadlines, and penalties for your case."
      }
    },
    "validation": {
      "sourcePending": "Core guidance is ready. Optional source checks are still running.",
      "sourceComplete": "Core guidance is ready. Optional source checks are included where available.",
      "sourceUnavailable": "Some optional verification details are unavailable right now; the main roadmap is unaffected."
    }
  },
  "chat": {
  "openChat": "Open case support chat",
  "progress": {
    "step": "Step {{current}} of {{total}}",
    "safety": "Safety",
    "safetyDesc": "Checking if you need immediate help",
    "location": "Location",
    "locationDesc": "Tell us where your case is",
    "charges": "Charges",
    "chargesDesc": "Select the charges you're facing",
    "situation": "Situation",
    "situationDesc": "Your case stage and current status",
    "details": "Details",
    "detailsDesc": "Describe what happened for personalized guidance"
  },
  "concerns": {
    "employment": "Employment Impact",
    "childcare": "Childcare",
    "familyCare": "Family Care",
    "housing": "Housing",
    "finances": "Finances",
    "transportation": "Transportation",
    "mentalHealth": "Mental Health & Treatment",
    "personalHealth": "Personal Health",
    "immigration": "Immigration Status",
    "reputation": "Reputation",
    "courtLogistics": "Court Logistics",
    "done": "Continue",
    "selectPrompt": "Tap all that apply, then Continue",
    "selected": "selected",
    "none": "None selected"
  },
  "messages": {
    "welcome": "Hi! I'm an AI assistant that provides general educational information. A session cookie and temporary in-memory records support this chat; Anthropic processes AI messages as disclosed.\n\nAre you in an urgent situation right now?",
    "emergencyAdviceFull": "🚨 **During an Arrest or Detention**\n\n**Physical resistance:** Physical resistance, even to an unlawful arrest, can put you in physical danger and result in additional charges. The appropriate avenue to challenge an unlawful arrest is through the legal process after the fact, not at the moment of encounter.\n\n**Right to remain silent:** The Fifth Amendment protects against self-incrimination. This right is exercised by stating clearly that you are invoking it. Courts have held that police must stop questioning once this right is clearly invoked. Questions about where you are going, what you are doing, or where you live do not have to be answered.\n\n**Right to counsel:** Miranda safeguards during custodial questioning include the right to remain silent and to request a lawyer; these protections do not depend on formal charges. The Sixth Amendment right to counsel begins when formal criminal proceedings start, not merely upon arrest. This includes an initial appearance before a judicial officer where the charge is explained and liberty is restricted, even before an indictment or formal arraignment.\n\nA clear request for a lawyer during custodial questioning requires questioning to stop. Police generally cannot restart it without counsel present; exceptions include the person initiating further discussion and validly waiving the right, or a qualifying break in custody. People who cannot afford a lawyer can receive court-appointed counsel in qualifying criminal cases. Eligibility and appointment procedures depend on the charge and jurisdiction. Miranda also provides for a lawyer before custodial questioning for someone who cannot afford one and wants counsel; authorities may instead refrain from questioning.\n\n**Consent to searches:** Clearly refusing consent to a search preserves certain rights and protections for your case, even if officers still conduct a search.\n\n**Documentation:** Information such as officer badge numbers, car numbers, and the identities of witnesses present during an encounter is typically useful to an attorney reviewing the incident.\n\n---\n**What would you like to do next?**",
    "mainMenu": "What can I help you with?",
    "stateQuestion": "Let's build your Case Roadmap. First, what state is your case in?",
    "chargeQuestion": "Got it, {{state}}. What charges are you facing? Select all that apply.",
    "stageQuestion": "What stage is your case in?",
    "custodyQuestion": "Are you currently in custody or have you been released?",
    "attorneyQuestion": "Do you have an attorney or public defender?",
    "descriptionPrompt": "Thanks for that information. Now, briefly describe what happened - this helps me give you more relevant guidance.\n\n(Your information is analyzed by AI. We attempt to redact common identifiers, but redaction may miss details. Avoid unnecessary sensitive information. Temporary records and Anthropic retention are described in the Privacy Policy.)",
    "descriptionPromptWithWarning": "Thanks for that. Let me put together some information for you based on your situation.\n\n**Important:** This is general legal information, not legal advice. No attorney-client relationship is formed. Messages in this chat are processed by Anthropic and are generally deleted within 30 days, with safety and legal exceptions. This chat is not protected by attorney-client privilege.",
    "privilegeWarning": "Thanks for that. Let me put together some information for you based on your situation.\n\n**Important:** This is general legal information, not legal advice. No attorney-client relationship is formed. Messages in this chat are processed by Anthropic and are generally deleted within 30 days, with safety and legal exceptions. This chat is not protected by attorney-client privilege.",
    "privilegeAcknowledged": "Understood. Go ahead — take your time.",
    "concernsQuestion": "What are you most worried about? Select all that apply:",
    "generating": "Thank you. I'm now reviewing your situation and preparing your personalized guidance. This may take a moment...",
    "stillWorking": "Still working on your guidance... Complex legal situations require careful analysis. Thank you for your patience.",
    "guidanceReady": "Your case support summary is ready! I've put together a summary of your situation, important deadlines, your rights, and recommended next steps.\n\nYou can export this to keep for your records.",
    "error": "I'm sorry, I encountered an issue generating your guidance. Please try again or contact support if the problem continues.",
    "captchaRequired": "Please complete the verification below, then tap Retry.",
    "immigrationSummary": "**Immigration Enforcement Information**\n\nIf you are concerned about immigration enforcement, here is what matters legally.\n\n**Right to remain silent:** This right applies to questions about immigration status. People are not required to answer questions about where they were born, how they entered the country, or their immigration status.\n\n**Right to an attorney:** This right exists in immigration proceedings. Speaking with an attorney before answering questions or signing documents is generally advisable.\n\n**Home entry:** Immigration officers typically require a judicial warrant signed by a judge to enter a home. An ICE administrative warrant (Form I-200) does not carry the same authority.\n\n**Documents:** Signing documents without legal review can waive rights. People in this situation typically benefit from speaking with an attorney before signing anything.\n\nFor comprehensive immigration guidance, visit our full [Immigration Guidance](/immigration-guidance) page.\n\n**What else can I help you with?**",
    "immigrationMenu": "How can we help with immigration?",
    "immigrationSituation": "I can help you with immigration-related questions. **What best describes your situation?**",
    "immigrationUrgent": {
      "reminder": "🚨 **Immediate Rights Information:**\n\n• Remaining calm helps preserve safety and options for later legal challenge.\n• The right to remain silent applies. Questions about immigration status do not have to be answered.\n• Asking whether you are free to leave is a recognized way to determine whether you are being detained.\n• Signing documents without understanding them can waive rights.\n• The right to speak with an attorney applies.\n\n**Where is this happening?**",
      "atHome": "🏠 **Your Rights at Home:**\n\n• A judicial warrant signed by a judge is required for entry into a home. An ICE administrative warrant (Form I-200) does not carry the same authority.\n• Stating at the door that you do not consent to entry is a legally recognized assertion of rights.\n• If officers enter without a judicial warrant, that is relevant to any later legal challenge.\n• Information such as officer names and badge numbers is typically useful to an attorney reviewing the incident.\n\n📞 **Emergency Contacts:**\n• National Immigration Forum: 1-800-954-6287\n• ACLU: Text \"IMMIGRANT\" to 88823\n\n**Connect with an immigration attorney immediately:**",
      "atWork": "💼 **Your Rights at Work:**\n\n• The right to remain silent applies in workplace encounters with immigration authorities.\n• A warrant should specify the location and the names of individuals it covers. Reading it carefully is important.\n• Statements made during the encounter can be used in immigration proceedings.\n• Questions about immigration status do not have to be answered.\n• An attorney can be present during questioning.\n\n📋 Your employer cannot retaliate against you for exercising your rights.\n\n**Learn more about workplace raids and employer responsibilities:**",
      "inPublic": "🚶 **Your Rights in Public/at Checkpoints:**\n\n• The right to remain silent about immigration status applies in public encounters.\n• At immigration checkpoints, questions about citizenship may be asked. This right to silence still applies.\n• Remaining calm helps preserve safety and options for later legal challenge.\n• If detained, the right to speak with an attorney applies.\n\n📞 **Emergency Contacts:**\n• National Immigration Forum: 1-800-954-6287\n• DOJ Immigration Review: 1-800-898-7180\n\n**Connect with an immigration attorney:**"
    },
    "immigrationPlanning": {
      "question": "**Who are you planning for?**\n\nWe have resources to help you prepare:",
      "myself": "For personal planning, consider:\n\n• **Know your rights** before any encounter\n• **Prepare an emergency contact card** with attorney information\n• **Keep important documents** in a safe, accessible place\n• **Create a family communication plan**\n\nIf you have DACA, TPS, or other protected status, stay informed about renewals and deadlines:",
      "family": "**Family Planning Resources:**\n\nPreparing your family for potential immigration enforcement:\n\n• Designate a trusted person for childcare decisions\n• Prepare power of attorney documents\n• Keep copies of important documents accessible\n• Create a family emergency plan\n• Know your children's rights at school\n\nAccess our comprehensive family planning guide:",
      "workplace": "**Workplace Preparation:**\n\nPrepare your workplace for potential ICE enforcement:\n\n• Know the difference between judicial and administrative warrants\n• Understand employer and employee rights\n• Create a workplace response plan\n• Know where to get legal help\n\nAccess our workplace raids guide:"
    },
    "immigrationDetained": {
      "question": "**What is the current detention situation?**",
      "iceDetention": "**If in ICE Detention:**\n\n📞 **Your Rights in Detention:**\n• Right to make phone calls to family and attorney\n• Right to contact your consulate\n• Right to request a bond hearing (in most cases)\n• Right to an interpreter\n\n💰 **Bond Information:**\n• Bond amounts typically range from $1,500 to $25,000+\n• Certain criminal convictions may make you ineligible for bond\n• A judge will consider ties to community, flight risk, and danger\n\n**Learn about bond hearings and how to prepare:**",
      "countyJail": "**If in County Jail on Immigration Hold:**\n\n📋 **What This Means:**\n• ICE has requested the jail hold you for up to 48 hours after your criminal case\n• The hold is a REQUEST, not an order (in many states)\n• Some jails refuse to honor these detainers\n\n⚖️ **Your Rights:**\n• You can still request bond in your criminal case\n• Ask your criminal defense attorney about immigration consequences\n• You have the right to speak with an immigration attorney\n\n**Learn about bond hearings:",
      "portOfEntry": "**At a Port of Entry (Airport/Border):**\n\n🛂 **Key Information:**\n• Customs and Border Protection (CBP) has broader authority at ports of entry than in other settings. Different rules apply than those that govern interior enforcement.\n• The right to speak with an attorney still applies.\n• Signing documents without fully understanding them can waive rights.\n\n📞 **For U.S. Citizens and Green Card Holders:**\nEntry cannot be denied, though delays and additional questioning may occur.\n\n**Connect with an immigration attorney immediately:**",
      "result": "**Important:** Immigration law is complex. An experienced immigration attorney can make a significant difference in your case.\n\n📍 **Find verified immigration attorneys:**"
    },
    "rightsMenu": "Which rights topic would you like to learn about?",
    "rightsInfo": "**Your Key Constitutional Rights:**\n\n🛡️ **Right to Remain Silent** (5th Amendment)\nYou cannot be forced to testify against yourself. Anything you say can be used against you in court.\n\n⚖️ **Right to an Attorney** (6th Amendment)\nYou have the right to a lawyer. If you can't afford one, the court will appoint a public defender.\n\n📞 **Right to a Phone Call**\nMost states allow at least one phone call after booking to contact family or an attorney.\n\n📜 **Right to Know the Charges**\nYou must be told what crimes you're accused of.\n\n---\nFor more detailed information, visit our [Know Your Rights](/rights-info) page.\n\n**What would you like to do next?**",
    "processInfo": "**The Criminal Justice Process:**\n\n**1. Arrest & Booking** (0-48 hours)\nYou're taken into custody, fingerprinted, and photographed. You may be held until arraignment.\n\n**2. Arraignment** (24-72 hours after arrest)\nFirst court appearance where charges are read, you enter a plea, and bail is set.\n\n**3. Pre-Trial** (Weeks to months)\nDiscovery of evidence, plea negotiations, and motions are filed.\n\n**4. Trial** (If no plea deal)\nEvidence is presented before a judge or jury who decides guilt.\n\n**5. Sentencing** (If convicted)\nJudge determines punishment based on guidelines and circumstances.\n\n**6. Appeal** (Optional)\nYou can challenge the verdict or sentence through higher courts.\n\n---\nFor a complete guide, visit our [Criminal Justice Process](/process) page.\n\n**What would you like to do next?**",
    "resourcesCategoryMenu": "What type of resource are you looking for?",
    "resourcesMenu": "What type of resource are you looking for?",
    "lawsMenu": "What would you like to search?",
    "enterZipPD": "Please enter your ZIP code to find Public Defender offices near you:",
    "enterZipLegalAid": "Please enter your ZIP code to find Legal Aid organizations near you:",
    "invalidZip": "Please enter a valid 5-digit ZIP code.",
    "noPDFound": "I couldn't find Public Defender offices near {{zip}}. Try a different ZIP code or visit our [Resources page](/diversion-programs) for more options.\n\n**What else can I help you with?**",
    "noLegalAidFound": "I couldn't find Legal Aid organizations near {{zip}}. Try a different ZIP code or visit our [Resources page](/diversion-programs) for more options.\n\n**What else can I help you with?**",
    "pdResults": "Here are Public Defender offices near {{zip}}:\n\n{{results}}\n\n**What else can I help you with?**",
    "legalAidResults": "Here are Legal Aid organizations near {{zip}}:\n\n{{results}}\n\n**What else can I help you with?**",
    "searchError": "I had trouble searching. You can try again or explore other options.",
    "whatElse": "What else can I help you with?",
    "exportedWhatElse": "Your PDF has been downloaded.\n\n**What else can I help you with?**",
    "followUpResponse": "That's a great question. Based on what you've told me, here's what I'd suggest...",
    "whatToDoNow": "**What would you like to do next?**",
    "verifiedAgainst": "✓ Verified against {{state}} criminal statutes",
    "verifiedGeneric": "✓ Verified against official criminal statutes",
    "askFollowUpPrompt": "You can now type any follow-up questions below.",
    "pathwayMenu": "What would you like help with?",
    "first24HoursInfo": "**The First 24 Hours After Arrest**\n\nThe decisions made in the first 24 hours typically shape the rest of the case. Here is what usually happens and what matters legally at each stage.\n\n**Right to remain silent:** This right is invoked by stating it clearly. For example: \"I am invoking my right to remain silent. I want a lawyer.\" Once invoked, police are generally required by law to stop questioning. Statements made before invoking this right can typically be used in court.\n\n**At booking:** Standard processing includes photographing, fingerprinting, and a phone call. This call is typically the first opportunity to reach an attorney or a trusted family member.\n\n**Right to counsel:** People who cannot afford an attorney are entitled to a court-appointed one. This right is exercised by informing the court at first appearance.\n\n**Jail calls:** Calls from jail facilities are recorded and may be monitored. Statements made on these calls can be subpoenaed and used in court. Family members who receive such calls may also be required to testify about them.\n\n**Bail hearing:** Typically occurs within 24 to 72 hours. A judge determines release conditions and sets bail. An attorney can present arguments at this hearing.\n\n**Arraignment:** This is when formal charges are read and a plea is entered. Attorneys generally advise clients not to speak in court without counsel present, as statements made at arraignment are part of the court record.\n\n---\nThe full guide walks through all 7 steps: arrest, booking, phone call, bail, attorney, arraignment, and probation/parole.",
    "lifeFamilyMenu": "A legal case affects more than just the courtroom. What area do you need help with?",
    "resourcesDirectoryMenu": "Browse our full resource library. Select a category:",
    "dirGetHelpMenu": "Get Help. Select a tool:",
    "dirKnowRightsMenu": "Know Your Rights. Select a topic:",
    "dirLegalSupportMenu": "Legal Support Services. Select a resource:",
    "dirLifeFamilyMenu": "Life & Family. Select an area:",
    "dirReferenceMenu": "Reference. Select a resource:",
    "dirAttorneyToolsMenu": "Attorney Tools:",
    "concernsQuestionEarly": "Before we look at the charges, what are you most worried about right now? Select all that apply, then continue.",
    "helpingFamilyInfo": "**Helping Someone Who Was Arrested**\n\nHere is what to focus on in the next few hours.\n\n**Finding them:** Call the county jail or use an online inmate locator. You will need their full legal name and date of birth. Many counties have a search tool on the county sheriff's website.\n\n**Legal representation:** The public defender's office in the county where they were arrested can provide free representation for people who qualify. Reaching out before the bail hearing is important.\n\n**The bail hearing:** Bail hearings typically occur within 24 to 72 hours of arrest. The jail can confirm the scheduled time. This is when release conditions and bail amounts are determined.\n\n**Jail calls:** Calls from jail facilities are recorded and may be monitored by prosecutors. Statements made on those calls, and statements made by the person receiving the call, can be subpoenaed as evidence. Most attorneys advise keeping calls to brief expressions of support and avoiding any discussion of the incident.\n\nOur full Friends & Family guide covers inmate locators, bail, communication, and more:"
  },
  "replies": {
    "urgentYes": "Yes, I need help right now",
    "urgentNo": "No, I have time to talk",
    "getHelp": "Get Help with My Case",
    "knowRights": "Know My Rights",
    "findResources": "Find Resources",
    "legalAidResources": "Legal Aid Resources & Support",
    "lifeSupportResources": "Life Support (Job, Finances, Mental Health)",
    "personalizedGuidance": "Personalized Guidance",
    "immigrationEnforcement": "Immigration Enforcement",
    "rightsInfo": "Rights Info",
    "resources": "Resources",
    "lawsRecords": "Laws & Documents",
    "attorneyTools": "Attorney Tools",
    "myRights": "My Rights",
    "criminalJusticeProcess": "Criminal Justice Process",
    "constitutionalRights": "Constitutional Rights",
    "justiceProcess": "Justice Process",
    "searchSeizure": "Search & Seizure",
    "helpingFamily": "Helping Family",
    "legalGlossary": "Legal Glossary",
    "findPublicDefender": "Find Public Defender",
    "legalAidOrgs": "Legal Aid Orgs",
    "diversionPrograms": "Diversion Programs",
    "recordExpungement": "Record Expungement",
    "documentSummarizer": "Document Summarizer",
    "courtRecords": "Court Records Search",
    "statutesSearch": "Statutes Search",
    "documentLibrary": "Document Library",
    "stageArrest": "Just arrested / under investigation",
    "stageArraignment": "Arraignment coming up",
    "stagePretrial": "Pre-trial proceedings",
    "stageTrial": "Trial scheduled/ongoing",
    "stageSentencing": "Sentencing phase",
    "stageUnsure": "I'm not sure",
    "inCustody": "Yes, in custody",
    "onBail": "Out on bail/bond",
    "ownRecognizance": "Released on my own",
    "notInCustody": "Not in custody",
    "hasAttorney": "Yes, I have representation",
    "noAttorney": "No, I need to find one",
    "privilegeContinue": "I understand — add details",
    "privilegeSkip": "Get guidance without details",
    "viewGuidance": "View My Guidance",
    "exportPdf": "Export as PDF",
    "saveGuidance": "Save This Guidance",
    "findPublicDefenderAction": "Find a Public Defender",
    "findLegalAidAction": "Find Legal Aid Near Me",
    "askFollowUp": "Ask a Follow-Up Question",
    "moreOptions": "Explore Other Topics",
    "retry": "Try Again",
    "tryAgain": "Try Another ZIP Code",
    "immUrgent": "Active encounter right now",
    "immPlanning": "Planning/preparing",
    "immDetained": "Already detained/in proceedings",
    "immGeneralInfo": "Just want general info",
    "immAtHome": "At home",
    "immAtWork": "At work",
    "immInPublic": "In public / checkpoint",
    "immMyself": "Myself",
    "immFamily": "My family",
    "immWorkplace": "My workplace",
    "immIceDetention": "In ICE detention",
    "immCountyJail": "In county jail on immigration hold",
    "immPortOfEntry": "At a port of entry",
    "immFindAttorney": "Find Immigration Attorney",
    "immDacaTps": "DACA/TPS Information",
    "immFamilyPlanning": "Family Planning Guide",
    "immWorkplaceRaids": "Workplace Raids Guide",
    "immBondHearings": "Bond Hearings Info",
    "immBackToHub": "Back to Immigration Hub",
    "immGeneralHub": "General Information",
    "immSituationalGuides": "Situational Guides",
    "immKnowYourRights": "Know Your Rights",
    "immFindDetained": "Find a Detained Person",
    "immFindLawyer": "Find a Lawyer",
    "first24Hours": "First 24 Hours",
    "caseRoadmap": "Case Roadmap",
    "lifeFamilyNav": "Life & Family",
    "resourcesDirectory": "Browse Resources",
    "viewFirst24Hours": "View Full First 24 Hours Guide →",
    "dirGetHelp": "Get Help",
    "dirKnowRights": "Know Your Rights",
    "dirLegalSupport": "Legal Support Services",
    "dirLifeFamily": "Life & Family",
    "dirReference": "Reference",
    "dirAttorneyTools": "Attorney Tools",
    "dirCaseRoadmap": "Case Roadmap",
    "dirAiChat": "AI Chat",
    "dirDocumentSummarizer": "Document Summarizer",
    "dirLetterGenerator": "Letter Generator",
    "dirFirst24HoursGuide": "First 24 Hours Guide",
    "dirConstitutionalRights": "Constitutional Rights",
    "dirCaseTimeline": "Case Timeline",
    "dirFriendsFamily": "Friends & Family",
    "dirWarrants": "Warrants",
    "dirRightToCounsel": "Right to Counsel",
    "dirMockQA": "Practice Q&A",
    "dirPublicDefenders": "Public Defenders & Legal Aid",
    "dirDiversionPrograms": "Diversion Programs",
    "dirRecordExpungement": "Record Expungement",
    "dirImmigrationHelp": "Immigration Help",
    "dirSupportHub": "Life & Family Hub (All Areas)",
    "dirEmployment": "Employment Rights",
    "dirHousing": "Housing",
    "dirFinances": "Finances & Benefits",
    "dirFamilyCare": "Family Care",
    "dirMentalHealth": "Mental Health",
    "dirTransportation": "Transportation",
    "dirReentry": "Re-Entry",
    "dirLegalGlossary": "Legal Glossary",
    "dirCourtLocator": "Court Locator",
    "dirStatuteLookup": "Statute Lookup",
    "dirDocumentLibrary": "Document Library",
    "dirAttorneyPortal": "Attorney Portal",
    "dirCourtRecords": "Court Records",
    "helpingFamilyMember": "Helping someone who was arrested",
    "viewFriendsFamily": "View Friends & Family Guide →"
  },
  "header": {
    "title": "Case Support Chat",
    "subtitle": "Private and secure"
  },
  "input": {
    "placeholder": "Ask a follow-up question...",
    "selectOption": "Select an option above to continue",
    "answering": "Complete the current step to continue",
    "descriptionPlaceholder": "Describe what happened...",
    "concernsPlaceholder": "What worries you most about your situation?",
    "zipPlaceholder": "Enter your 5-digit ZIP code..."
  },
  "voice": {
    "listening": "Listening...",
    "startListening": "Start voice input",
    "stopListening": "Stop listening",
    "recordingHint": "Speak now... Tap the microphone again when done.",
    "notSupported": "Voice input not supported",
    "notSupportedDesc": "Your browser does not support voice input. Please use a modern browser like Chrome, Edge, or Safari.",
    "permissionDenied": "Microphone access denied",
    "permissionDeniedDesc": "Please allow microphone access in your browser settings to use voice input.",
    "networkError": "Voice input unavailable",
    "networkErrorDesc": "Voice recognition requires an internet connection. Please type your message instead.",
    "error": "Voice input error",
    "errorDesc": "There was an error with voice input. Please try again."
  },
  "footer": {
    "privacy": "Case records are held temporarily in server memory and generally expire within 6 hours"
  },
  "exitWarning": {
    "title": "You have guidance that hasn't been exported",
    "description": "Your guidance will be lost if you leave without exporting."
  },
  "export": {
    "noData": "No guidance to export",
    "success": "PDF downloaded successfully",
    "error": "Failed to export PDF"
  },
  "stateSelector": {
    "placeholder": "Search for your state...",
    "noResults": "No states found"
  },
  "chargeSelector": {
    "title": "Select Charges",
    "selected": "selected",
    "available": "available",
    "ohioCoverageNotice": "Ohio’s charge list is still being populated. Many offenses may be missing. If your charge is not listed, do not select a different offense as a substitute.",
    "floridaCoverageNotice": "Florida’s charge list is still being populated. Many offenses may be missing. If your charge is not listed, do not select a different offense as a substitute.",
    "searchPlaceholder": "Search all charges...",
    "loading": "Loading charges...",
    "noResults": "No charges found matching your search",
    "noCharges": "No charges available",
    "authorityUnavailable": "Current authority is unavailable. No charges can be selected until the official source is verified.",
    "selectAtLeast": "Select at least one charge",
    "continue": "Continue with {{count}} charge(s)",
    "unavailableCharge": "{{name}} is unavailable",
    "provenance": {
      "show": "View current source details",
      "hide": "Hide current source details",
      "loading": "Loading current source details…",
      "error": "Current source details could not be loaded. Please try again.",
      "unavailable": "Current source unavailable. This charge cannot be selected until current authority is restored.",
      "unavailableShort": "Unavailable",
      "officialTitle": "Official title",
      "citation": "Official citation",
      "currentness": "Currentness",
      "current": "Current",
      "openSource": "Open official source",
      "opensNewTab": "opens in a new tab",
      "retrieved": "Retrieved",
      "imported": "Manifest imported",
      "content": "Source content",
      "contentAvailable": "Available",
      "contentUnavailable": "Not available",
      "hash": "Content hash",
      "notAvailable": "Not available",
      "unknownDate": "Unknown",
      "present": "Present"
    },
    "categories": {
      "all": "All",
      "felony": "Felony",
      "misdemeanor": "Misdemeanor",
      "infraction": "Infraction"
    },
    "allGroups": "All crime types",
    "groups": {
      "All Groups": "All crime types",
      "Violent Crimes": "Violent Crimes",
      "Assault Crimes": "Assault Crimes",
      "Homicide Crimes": "Homicide Crimes",
      "Sexual Offenses": "Sexual Offenses",
      "Theft & Property": "Theft & Property",
      "Burglary Crimes": "Burglary Crimes",
      "Robbery Crimes": "Robbery Crimes",
      "Drug Offenses": "Drug Offenses",
      "Weapons": "Weapons",
      "Fraud": "Fraud",
      "Public Order": "Public Order",
      "DUI & Traffic": "DUI & Traffic",
      "Other": "Other"
    }
  },
  "casePanel": {
    "title": "Your Case Info",
    "state": "State",
    "charges": "Charges",
    "stage": "Stage",
    "custody": "Custody",
    "attorney": "Attorney",
    "hasAttorney": "Yes",
    "noAttorney": "No",
    "urgentSituation": "Urgent Situation",
    "stages": {
      "arrest": "Investigation/Arrest",
      "arraignment": "Arraignment",
      "pretrial": "Pre-trial",
      "trial": "Trial",
      "sentencing": "Sentencing",
      "appeal": "Appeal",
      "unsure": "Unknown"
    },
    "custody_status": {
      "yes": "In Custody",
      "bail": "Out on Bail",
      "recognizance": "Own Recognizance",
      "no": "Not in Custody"
    }
  }
},
"exportWarning": {
  "title": "Important: Before You Export",
  "intro": "This document contains details about your legal situation that you provided. Please be aware:",
  "notLegalAdvice": "This is not legal advice",
  "notLegalAdviceDesc": "It's general legal information only",
  "notPrivileged": "Not protected by attorney-client privilege",
  "notPrivilegedDesc": "Documents you create and share may be requested by opposing parties in legal proceedings",
  "shareWithAttorney": "Share only with your attorney",
  "shareWithAttorneyDesc": "If you have a lawyer, share this with them first before anyone else",
  "recommendation": "We recommend discussing this guidance with a licensed attorney before taking any action.",
  "confirmButton": "I Understand, Export PDF"
},
"attorneyPortal": {
  "hero": {
    "title": "Attorney Tools",
    "subtitle": "Resources and tools for licensed attorneys representing clients in criminal and immigration matters."
  },
  "disclaimer": "These tools are designed for licensed attorneys. Document generation features require attestation of bar membership.",
  "comingSoon": "Coming Soon",
  "documentGeneration": {
    "title": "Document Generation",
    "description": "AI-powered drafting for common criminal and immigration filings. Generate motions, notices, and other documents tailored to your client's case.",
    "feature1": "Motions to Continue, Discovery, Bail Reduction",
    "feature2": "Immigration court filings (EOIR-28, Bond Memos)",
    "feature3": "Jurisdiction-specific formatting",
    "getStarted": "Get Started",
    "button": "Coming Soon"
  },
  "courtRecords": {
    "title": "Court Records Lookup",
    "description": "Search federal court records through PACER and access free documents via RECAP. Research case history, docket entries, and filed documents.",
    "feature1": "PACER integration for federal courts",
    "feature2": "Free access via RECAP archive",
    "feature3": "Docket search and document retrieval",
    "button": "Search Court Records"
  },
  "sharedResources": {
    "title": "Shared Resources",
    "description": "These resources are available to everyone and may be useful for your practice.",
    "statutes": "Statute Lookup",
    "statutesDesc": "Search state and federal laws",
    "documents": "Document Library",
    "documentsDesc": "Legal forms and templates",
    "glossary": "Legal Glossary",
    "glossaryDesc": "Legal term definitions",
    "courts": "Court Locator",
    "courtsDesc": "Find court locations"
  },
  "guidanceNote": {
    "title": "Personalized Guidance",
    "description": "Our AI-powered guidance chat is also available for attorneys to quickly understand a client's situation or research rights and procedures.",
    "button": "Get Guidance"
  },
  "verify": {
    "title": "Attorney Verification",
    "subtitle": "Please verify your bar membership to access document generation tools.",
    "backToPortal": "Back to Attorney Portal",
    "formTitle": "Attorney Verification",
    "formDescription": "Confirm the required attestations to access attorney document tools.",
    "attestationsTitle": "Required Attestations",
    "attestation1": "I am a licensed attorney in good standing with my state bar association, and I am accessing these tools on behalf of a client I represent.",
    "attestation2": "I am accessing these tools on behalf of a client I represent.",
    "attestation3": "I understand that attorney-client privilege protections depend on proper use of these tools.",
    "privacyNotice": "Attorney-session records are held in server memory and normally expire after 1 hour or on service restart. AI-provider retention is described in the Privacy Policy.",
    "verifying": "Verifying...",
    "submit": "Verify and Continue"
  },
  "session": {
    "expiresIn": "Session expires in",
    "checking": "Checking session...",
    "redirecting": "Redirecting to verification..."
  },
  "documents": {
    "title": "Document Generation",
    "subtitle": "AI-powered document drafting for criminal and immigration matters.",
    "barState": "Bar State",
    "criminal": "Criminal",
    "immigration": "Immigration",
    "sessionNote": "Your session will automatically end after 1 hour of inactivity.",
    "endSession": "End Session",
    "comingSoonTitle": "No Templates Found",
    "criminalComingSoon": "No criminal law templates match the current filter. Try selecting a different category or clearing your search.",
    "immigrationComingSoon": "No immigration templates match the current filter. Try selecting a different category or clearing your search."
  },
  "playbooks": {
    "title": "Case Playbooks",
    "subtitle": "Stage-by-stage strategic roadmaps for criminal and immigration defense.",
    "feature1": "Stage-by-stage case roadmaps",
    "feature2": "Criminal & immigration defense",
    "feature3": "Jurisdiction variation callouts",
    "button": "Browse Playbooks"
  }
},
"attorney": {
  "playbooks": {
    "criminal": "Criminal",
    "immigration": "Immigration",
    "back": "Back to Playbooks",
    "timeline": "Typical Timeline",
    "difficulty": "Difficulty",
    "keyConsiderations": "Key Considerations",
    "stage": "Stage",
    "actions": "Key Actions",
    "templates": "Relevant Templates",
    "clientGuidance": "Client Guidance",
    "pitfalls": "Common Pitfalls",
    "jurisdictionNotes": "Jurisdiction Notes",
    "openTemplate": "Open Template"
  }
},
  "first24Hours": {
    "title": "Your First 24 Hours",
    "subtitle": "From arrest through your first court appearance. Decisions made early in a case can have lasting consequences.",
    "nextStep": "Start with the first step",
    "alert": "One rule applies to every step below: Do not discuss the facts of your case with anyone except your attorney. Not police, not family, not cellmates, and not on the jail phone.",
    "relatedGuides": "Related guides",
    "disclaimer": "This guide provides general legal information only. It is not legal advice, and no attorney-client relationship is formed by using it. Information here is not protected by attorney-client privilege. Laws and procedures vary by state. Consult a licensed attorney about your specific situation.",
    "deepDiveTitle": "Go deeper",
    "deepDiveSubtitle": "Important topics that affect how you navigate the first 24 hours. Click any section to expand.",
    "accordion": {
      "counselTitle": "When does your right to a lawyer actually begin?",
      "counselIntro": "The right to a lawyer is actually two separate rights under two different amendments. They kick in at different moments.",
      "counselFifthTitle": "Fifth Amendment right: during interrogation",
      "counselFifthBody": "A clear request for a lawyer during custodial questioning requires questioning to stop. Police generally cannot restart it without counsel present; exceptions include the person initiating further discussion and validly waiving the right, or a qualifying break in custody. People who cannot afford a lawyer can receive court-appointed counsel in qualifying criminal cases. Eligibility and appointment procedures depend on the charge and jurisdiction. Miranda also provides for a lawyer before custodial questioning for someone who cannot afford one and wants counsel; authorities may instead refrain from questioning.",
      "counselSixthTitle": "Sixth Amendment right: at formal proceedings",
      "counselSixthBody": "Miranda safeguards during custodial questioning include the right to remain silent and to request a lawyer; these protections do not depend on formal charges. The Sixth Amendment right to counsel begins when formal criminal proceedings start, not merely upon arrest. This includes an initial appearance before a judicial officer where the charge is explained and liberty is restricted, even before an indictment or formal arraignment.",
      "counselGapTitle": "Questioning and formal proceedings",
      "counselGapBody": "Miranda safeguards concern custodial questioning. The Sixth Amendment right concerns formal criminal proceedings and can attach at an initial judicial appearance before indictment or formal arraignment. Arrest and booking labels alone do not determine which protections apply.",
      "counselGapWarning": "Attachment does not mean a lawyer is immediately present. Appointment must occur in time for adequate representation at critical stages.",
      "probationTitle": "If you're on probation or parole",
      "probationAlert": "If you are on probation or parole, a new arrest is a more serious situation. You are not just facing new charges. You are also likely facing a violation proceeding on your existing supervision. The two tracks run in parallel.",
      "probationImmediateTitle": "What happens immediately",
      "probationRightsTitle": "Rights that still apply",
      "probationWhatToDoTitle": "What to do first",
      "firstAppearanceTitle": "Your first appearance before a magistrate: what to expect",
      "firstAppearanceIntro": "Before your formal arraignment, most jurisdictions require a brief first appearance before a magistrate or duty judge, often within 24–48 hours of arrest.",
      "firstAppearanceDecidesTitle": "What the magistrate decides",
      "firstAppearanceNotTitle": "What the magistrate does NOT decide",
      "firstAppearanceNotBody": "Guilt or innocence. This is not a mini-trial. You will not be asked to explain what happened, and you should not volunteer anything.",
      "firstAppearanceHowTitle": "What to do at your first appearance",
      "counselVariationsTitle": "How this varies by state",
      "counselCtaButton": "Full Right-to-Counsel Guide",
      "probationImmediate1": "A probation or parole hold may be placed on you, meaning even if you make bail on the new charges, you may remain detained on the violation hold.",
      "probationImmediate2": "Your probation or parole officer will be notified, usually within hours of your arrest appearing in the system.",
      "probationImmediate3": "An arrest alone can trigger a violation, even if you are never convicted of the new charge. The standard of proof for a violation hearing (preponderance of evidence) is much lower than for a criminal conviction.",
      "probationRights1": "You have the right to remain silent on the new charges. Exercise it.",
      "probationRights2": "You have the right to a revocation hearing before your supervision is formally revoked. This must include written notice of the alleged violation, disclosure of the evidence against you, the opportunity to be heard, and a neutral hearing officer.",
      "probationRights3": "You have the right to counsel at a revocation hearing if revocation could result in incarceration, which it typically does.",
      "probationStep1": "Tell your attorney about your supervision status immediately. It affects strategy for both the new case and the violation proceeding.",
      "probationStep2": "Contacting your PO directly without attorney guidance is generally inadvisable — statements to your PO may not carry the same legal protections.",
      "probationStep3": "Ask your attorney specifically: will bail on the new case release me, or is there a separate supervision hold? Are these the same attorney or do I need two?",
      "probationStep4": "Check whether your probation terms require self-reporting. Your attorney can help you decide if and how to respond.",
      "probationDisclaimer": "Violation outcomes vary widely by jurisdiction, the nature of the new offense, your supervision history, and your PO's discretion. An attorney who understands both tracks is essential.",
      "firstAppearanceDecides1": "Identity: confirming you are the person named in the arrest report",
      "firstAppearanceDecides2": "Probable cause: in some jurisdictions, whether there was a legal basis for arrest",
      "firstAppearanceDecides3": "Bail/release conditions: setting or denying bail, often without a full hearing (that comes later)",
      "firstAppearanceDecides4": "Right to counsel: informing you of your right to an attorney and appointing one if you qualify",
      "firstAppearanceVariationsTitle": "How it works by jurisdiction",
      "firstAppearanceHow1": "State your name. Confirm your identity. Nothing more unless your attorney instructs otherwise.",
      "firstAppearanceHow2": "If you don't have an attorney, ask for a public defender immediately. The magistrate is required to inform you of this right and facilitate appointment.",
      "firstAppearanceHow3": "If asked about bail, briefly mention community ties (family, job, residence). Do not discuss the charges.",
      "firstAppearanceHow4": "If you are on probation or parole, your attorney needs to know before this hearing. It affects the bail calculus.",
      "counselStateCA": "Police must stop questioning immediately upon any invocation. CA also requires arraignment within 48 hours of arrest (excl. weekends/holidays). Post-Humphrey (2021): courts must consider your ability to pay before setting money bail.",
      "counselStateNY": "NY courts interpret the right to counsel broadly. Once you retain or request an attorney, police must contact that attorney before questioning. This protection is stronger than federal law.",
      "counselStateTX": "In Texas, the Sixth Amendment right attaches at an Article 15.17 magistration where the accusation is explained and liberty is restricted, if it has not attached earlier. It does not wait for a later arraignment. Attachment and the timing of appointment are separate questions.",
      "counselStateFL": "First appearance before a magistrate within 24 hours for a first-appearance hearing. Arraignment is typically 21–33 days after filing.",
      "counselStateFed": "Must appear before a magistrate 'without unnecessary delay.' Courts interpret this as within 48 hours. Federal rules are strictly applied.",
      "firstAppearanceStateCA": "First appearance typically within 48 hours (excl. weekends/holidays). Post-Humphrey (2021): courts must consider your ability to pay before setting money bail.",
      "firstAppearanceStateNY": "Arraignment serves as first appearance in NY, typically within 24 hours in NYC and 24–48 hours upstate. Bail reform (2020): most misdemeanors and many non-violent felonies are non-bailable.",
      "firstAppearanceStateTX": "Magistration must occur within 48 hours. A magistrate sets initial bail per statutory factors (Tex. Code Crim. Proc. Art. 17.15).",
      "firstAppearanceStateFL": "First appearance before a county judge within 24 hours. Judge must inform you of charges, set bail, and appoint counsel.",
      "firstAppearanceStateFed": "Initial appearance before a federal magistrate judge 'without unnecessary delay.' Courts interpret this as within 48 hours."
    },
    "phoneCall": {
      "warningTitle": "Ordinary jail calls may be recorded.",
      "warningBody": reviewedRightsCopy.callsDetail,
      "scriptTitle": "Sample script for your first call:",
      "neverSayTitle": "What never to say on any jail call",
      "neverSay": {
        "factsTitle": "Facts about the incident",
        "factsDetail": "\"I didn't do it,\" \"I wasn't there,\" \"It was self-defense.\" These all open the door to cross-examination and can be twisted out of context.",
        "alibiTitle": "Alibi information",
        "alibiDetail": "Don't say where you were or who you were with. Share that only with your attorney.",
        "codefTitle": "Other people involved",
        "codefDetail": "Don't mention co-defendants, witnesses, or anyone else who may have been present.",
        "evidenceTitle": "Evidence",
        "evidenceDetail": "Don't ask anyone to find, move, or hold onto any item related to the incident.",
        "victimTitle": "Contact with the alleged victim",
        "victimDetail": "Never ask someone to pass along a message, apology, or explanation to the alleged victim or their family.",
        "frustrationTitle": "Frustration about the case",
        "frustrationDetail": "\"The police lied,\" \"They don't have real evidence.\" Prosecutors can use statements like these to establish consciousness of guilt."
      }
    },
    "facilityLookup": {
      "title": "Find who to call: locate a detained person",
      "subtitle": "Enter a ZIP code to find your county's official inmate locator, or select a state for state-level search.",
      "zipPlaceholder": "Enter ZIP code (e.g. 90001)",
      "zipLabel": "ZIP code",
      "countyFound": "County found:",
      "goToLocator": "Go to inmate locator",
      "stateSelect": "Or select a state",
      "stateGoButton": "Go to state locator",
      "fallbackNote": "Can't find them? Call the county sheriff's office directly or search \"[county name] sheriff inmate lookup.\"",
      "zipNotFound": "ZIP not in our database. Select a state below for a state-level search, or call the county sheriff's office directly.",
      "urlNote": "Note",
      "statewideLocatorSuffix": "statewide inmate locator (VINELink)",
      "countyLocatorSuffix": "inmate locator"
    },
    "juvenile": {
      "title": "If the person arrested is under 18",
      "intro": "The juvenile justice system works differently in important ways:",
      "bullet1": "Some states require police to notify a parent or guardian when a juvenile is taken into custody, but this is not required everywhere. If you are a minor, you can ask for your parent immediately. Their presence can help, but whether police must wait for them depends on the law and circumstances. Asking for a parent is not the same as asking for a lawyer.",
      "bullet2": "You may be held in a juvenile facility rather than an adult jail, depending on the charges and your age.",
      "bullet3": "Juvenile court is separate from adult criminal court. The process, rights, and outcomes differ significantly.",
      "bullet4": "Do not waive your rights. Juveniles are especially vulnerable during interrogation. Invoke your right to remain silent and ask for your parent and an attorney before answering any questions.",
      "bullet5": "If charges are serious, prosecutors may seek to try you as an adult. Your attorney must fight this."
    },
    "links": {
      "rightToCounsel": "Right to an Attorney",
      "warrants": "Learn about Warrants",
      "howBailWorks": "How Bail Works",
      "fullCounselGuide": "Full Right-to-Counsel Guide",
      "caseTimeline": "Full Case Timeline",
      "getGuidance": "Case Roadmap",
      "findDefender": "Find a Public Defender",
      "courtLogistics": "Court & Legal in Life Support",
      "lifeSupport": "Life Support"
    },
    "script": {
      "line1": "\"Hey, it's me. I'm okay, but I've been arrested.\"",
      "line2": "\"I'm at [facility name]. My booking number is [number].\"",
      "line3": "\"I've been charged with [charge, if known].\"",
      "line4": "\"I need you to find a lawyer. If cost is a problem, contact the public defender's office in [county] to ask about the court-appointment process. A lawyer is appointed by the judge at my first court appearance, not by calling the office.\"",
      "line5": "\"Don't talk to any police or detectives until there's a lawyer involved. I can't say anything else right now.\"",
      "line6": "\"I love you. I'll be okay. Go make those calls.\""
    },
    "tagline": "Begin your defense here",
    "calmIntro": "You're in the right place. The single most important thing right now: say nothing to police, and make one phone call to a family member or attorney. Everything else on this page explains what comes next.",
    "stageSelector": {
      "prompt": "Where are you right now?",
      "detail": "Pick your situation and we'll highlight the steps that matter most. You can still read everything.",
      "custody": "Still in custody",
      "custodyDesc": "Recently arrested, not yet released",
      "released": "Released on bail or OR",
      "releasedDesc": "Out, waiting for a court date",
      "arraignment": "Court date coming soon",
      "arraignmentDesc": "Arraignment in the next few days",
      "priorityLabel": "Priority for your situation",
      "clear": "Show all steps equally",
      "preArrestNote": "Not arrested yet? See below for what to do if police want to speak with you."
    },
    "guidanceCta": {
      "title": "Want to understand your charges and case process?",
      "body": "Once you have a sense of the process, the Case Roadmap walks you through what to expect based on your charges and state.",
      "button": "View Case Roadmap"
    },
    "familyCallout": {
      "title": "Are you here to help a family member?",
      "task1": "Find out where they're being held",
      "task2": "Help them get legal representation: private attorney, or request court-appointed counsel at their first appearance",
      "task3": "Learn what to say, and what not to say, on jail calls",
      "fullGuide": "Full family guide",
      "jailCallGuide": "Jail call guide",
      "findDefender": "Find public defender offices"
    },
    "beforeArrest": {
      "heading": "Before You're Arrested",
      "subheading": "If police want to speak with you, you are under investigation, or you know a warrant has been issued. Read this first.",
      "policeWantToTalkTitle": "Police want to question you",
      "policeWantToTalkC1Title": "Voluntary Interviews",
      "policeWantToTalkC1": "You are generally not required to answer police questions beyond providing identification in most states. Agreeing to a voluntary interview, even one described as routine, creates a record that can be used in future proceedings.",
      "policeWantToTalkC2Title": "Invoking Your Rights",
      "policeWantToTalkC2": "You can invoke your right to remain silent by stating: 'I would like an attorney before speaking with you.' Police must stop questioning once you clearly state this.",
      "policeWantToTalkC3Title": "If You Decide to Speak",
      "policeWantToTalkC3": "If you decide to speak with investigators, consulting with an attorney who knows your situation beforehand typically leads to better outcomes.",
      "policeWantToTalkContext": "You have no obligation to answer questions beyond identifying yourself in most states. Many people who speak to police to \"clear things up\" unintentionally give investigators exactly what they need.",
      "policeWantToTalkDo1": "Say: \"I would like a lawyer before speaking with you.\" Then stop talking.",
      "policeWantToTalkDo2": "Call a criminal defense attorney before any voluntary interview, even one described as routine.",
      "policeWantToTalkDo3": "Remain calm and polite while exercising your rights.",
      "policeWantToTalkDont1": "Don't explain, provide context, or try to help investigators. Everything is being recorded.",
      "policeWantToTalkDont2": "Don't agree to a voluntary interview at the station, even if told you're not a suspect.",
      "policeWantToTalkDont3": "Don't assume staying silent makes you look guilty. It doesn't. It's your right.",
      "targetLetterTitle": "You received a target letter or think you're under investigation",
      "targetLetterC1Title": "What It Means",
      "targetLetterC1": "A target letter means a grand jury is investigating you as a likely defendant. Legal options exist at this stage that may not be available after charges are filed. Timing matters.",
      "targetLetterC2Title": "Statements",
      "targetLetterC2": "Statements made to prosecutors or investigators become part of the official record and can be used in any future prosecution.",
      "targetLetterC3Title": "Document Destruction",
      "targetLetterC3": "Deleting or destroying materials related to the investigation, even informally, can itself be charged as obstruction, separately from the underlying matter.",
      "targetLetterContext": "A target letter means a grand jury is investigating you as a likely defendant. You have more options now than after charges are filed. The window is closing.",
      "targetLetterDo1": "Contact a criminal defense attorney immediately. Do not wait.",
      "targetLetterDo2": "Stop discussing the subject matter with anyone: friends, family, or colleagues.",
      "targetLetterDont1": "Don't contact the prosecutor or investigators directly.",
      "targetLetterDont2": "Don't destroy or delete anything related to the investigation. That can be charged separately as obstruction.",
      "targetLetterDont3": "Don't assume retaining counsel makes you look guilty. It is your right and your best protection.",
      "warrantTitle": "There is a warrant for your arrest",
      "warrantC1Title": "Options Remain",
      "warrantC1": "If you know a warrant exists, legal options remain. An attorney can sometimes arrange a coordinated surrender that allows for a bail hearing the same day, which is typically a better outcome than an unexpected arrest.",
      "warrantC2Title": "Evasion",
      "warrantC2": "Continuing to evade an active warrant typically results in additional charges and makes bail harder to obtain when arrest eventually occurs.",
      "warrantC3Title": "Research First",
      "warrantC3": "The nature of the charges, the issuing court, and likely bail amount can all be researched by an attorney before surrender, which can significantly affect how the process unfolds.",
      "warrantContext": "If you know a warrant exists, you still have options. Turning yourself in on your own terms, with an attorney, typically produces better outcomes than being arrested unexpectedly.",
      "warrantDo1": "Contact a criminal defense attorney before doing anything.",
      "warrantDo2": "Ask your attorney to arrange a coordinated surrender. This often allows for a bail argument the same day.",
      "warrantDo3": "Gather information: what the charges are, which court issued the warrant, what bail is likely.",
      "warrantDont1": "Don't flee or evade the warrant. It compounds charges and makes bail much harder.",
      "warrantDont2": "Don't go to the police station alone without an attorney.",
      "warrantDont3": "Don't discuss the underlying matter with anyone until you have legal counsel.",
      "detainedTitle": "You're being stopped or detained but not yet arrested",
      "detainedC1Title": "Detention vs. Arrest",
      "detainedC1": "Detention is different from arrest. Asking 'Am I free to go?' establishes which is happening. If yes, you may leave calmly. If no, you are being detained and can invoke your right to remain silent.",
      "detainedC2Title": "Your Right to Silence",
      "detainedC2": "You are not required to answer questions about your whereabouts, who you were with, or what you were doing. This applies during detention as well as arrest.",
      "detainedC3Title": "Physical Resistance",
      "detainedC3": "Physically resisting a stop or detention, even one you believe is unlawful, carries its own legal consequences. The appropriate challenge is through the courts.",
      "detainedContext": "Detention is not arrest. You have rights at both stages, but they work differently.",
      "detainedDo1": "Ask clearly: \"Am I free to go?\" If yes, calmly leave.",
      "detainedDo2": "If not free to go: \"I am invoking my right to remain silent\" and \"I want a lawyer.\"",
      "detainedDo3": "Comply physically with lawful orders. Do not resist. Challenge the stop in court later.",
      "detainedDont1": "Don't answer questions about your whereabouts, who you were with, or what you were doing.",
      "detainedDont2": "Don't consent to a search of your person, vehicle, or belongings.",
      "detainedDont3": "Don't physically resist, even if you believe the stop is unlawful.",
      "probationParoleTitle": "You're already on probation or parole",
      "probationParoleC1Title": "Two Parallel Proceedings",
      "probationParoleC1": "A new arrest while on probation or parole typically triggers two parallel proceedings: the new charges and a separate violation proceeding. These run simultaneously and may be in different courts.",
      "probationParoleC2Title": "Supervision Hold",
      "probationParoleC2": "A supervision hold can keep you in custody even after bail is set on the new charges. These are two separate holds requiring separate resolution.",
      "probationParoleC3Title": "Violation Standard",
      "probationParoleC3": "An arrest alone can trigger a violation hearing. A conviction on the new charges is not required. The standard of proof at a violation hearing is lower than at a criminal trial.",
      "probationParoleC4Title": "Statements to Your PO",
      "probationParoleC4": "Statements to a probation or parole officer may not carry the same legal protections as statements to police. Attorney guidance should be sought before any communication with your PO.",
      "probationParoleDo1": "Tell your attorney right away that you're on probation or parole. It changes the strategy for both the new charges and the separate violation proceeding.",
      "probationParoleDo2": "Ask your attorney whether a supervision hold could keep you in custody even if bail is set on the new charges. These are two different holds and must be resolved separately.",
      "probationParoleDo3": "Check whether your supervision terms require self-reporting a new arrest. Your attorney can help decide if and how to respond.",
      "probationParoleDont1": "Don't speak to your probation or parole officer without your attorney present. Statements to your PO may not have the same legal protections as statements to police.",
      "probationParoleDont2": "Don't assume a conviction is required to trigger a violation. An arrest alone can start a revocation proceeding. The standard of proof is much lower than at a criminal trial.",
      "probationParoleDont3": "Don't contact your PO or case manager directly. All communication should go through your attorney."
    },
    "steps": {
      "step1": {
        "title": "At the Moment of Arrest",
        "timeframe": "Immediately",
        "context": "Police are detaining you. Your rights exist right now, but they only protect you if you use them.",
        "c1Title": "Invoking Your Rights",
        "c1": "To invoke your right to remain silent, say clearly: \"I am invoking my right to remain silent.\" To request an attorney, say: \"I want a lawyer.\" Once you clearly state this, police must stop questioning.",
        "c2Title": "Physical Compliance",
        "c2": "Physically resisting an arrest, even one you believe is unlawful, carries separate criminal charges under most state laws. The way to challenge an unlawful arrest is through the courts afterward, not at the scene.",
        "c3Title": "Search Consent",
        "c3": "Consenting to a search of your person, vehicle, or home is not required in most situations. You can state: \"I do not consent to this search.\"",
        "c4Title": "Statements to Police",
        "c4": "Anything said to police from the moment of arrest can be used as evidence. Statements meant to explain or clear things up often create complications rather than resolving them. Remaining silent is not an admission of guilt.",
        "c5Title": "Note Details",
        "c5": "Note what you can: badge numbers, officer names, any witnesses present, and the location. This information may be useful to your attorney.",
        "c6Title": "Between Arrest and Booking",
        "c6": "Before booking, a person may be held in a patrol car, holding area or interview room. Miranda warnings are generally required before custodial interrogation, including before booking. Informal conversation may count as interrogation if police should know it is likely to elicit an incriminating response. Volunteered statements may be used as evidence even without warnings.",
        "do1": "To invoke your right to remain silent, say clearly: \"I am invoking my right to remain silent.\" To request an attorney, say: \"I want a lawyer.\" Once you clearly state this, police must stop questioning.",
        "do2": "Comply physically. Do not resist, even if you believe the arrest is unlawful.",
        "do3": "Try to remember badge numbers, officer names, and everything that happens.",
        "dont1": "Don't try to explain, justify, or \"clear things up.\" Anything you say can be used against you.",
        "dont2": "Don't consent to any search of your person, vehicle, or home.",
        "dont3": "Don't argue about whether the arrest is legal. That is your attorney's job.",
        "note": "The Fifth Amendment protects against compelled self-incrimination. You do not need to wait for Miranda warnings to request a lawyer. The Sixth Amendment right to counsel begins when formal criminal proceedings start, not merely upon arrest. This includes an initial appearance before a judicial officer where the charge is explained and liberty is restricted, even before an indictment or formal arraignment. Note that an arrest warrant does not give officers the right to search your home."
      },
      "step2": {
        "title": "Booking",
        "timeframe": "Within a few hours of arrest",
        "context": "You'll be taken to a police station or jail for processing: fingerprints, photographs, personal property inventoried, and charges entered into the system.",
        "do1": "Cooperate with the mechanical booking process (fingerprints, photos, property).",
        "do2": "Note the name of the facility, your booking number, and the charges. You'll need this information.",
        "do3": "Ask how family can find out where you are being held and how to contact you.",
        "do4": "If you take medication or have a medical condition, tell booking staff IN WRITING right away and ask to speak to medical staff. Jails are legally required to provide essential medication. Document every request.",
        "do5": reviewedRightsCopy.phoneShort,
        "do6": "If you don't speak English fluently, clearly say \"I need an interpreter.\" You have the right to one at no cost.",
        "do7": "Invoke your right to remain silent for anything beyond your name and date of birth. Booking intake questions (\"where were you tonight?\") are interrogation.",
        "dont1": "Don't discuss your case with anyone: other detainees, intake officers, or jail staff.",
        "dont2": "Don't sign anything you don't understand. You can ask what a form is for.",
        "dont3": "Don't assume booking staff are neutral. Everything is documented.",
        "dont4": "Don't answer questions about the incident, your whereabouts, or anyone else involved, even questions that seem routine or unrelated to the crime.",
        "dont5": "Don't consent to DNA swabs, additional searches, or interrogations beyond the mechanical booking process without asking to speak to your attorney first.",
        "c1Title": "The Booking Process",
        "c1": "Booking involves fingerprints, photographs, property inventory, and the formal entry of charges. Cooperating with the booking process is a legal requirement.",
        "c2Title": "Phone Call",
        "c2": reviewedRightsCopy.californiaDetail,
        "c3Title": "Medical Needs",
        "c3": "If you take medication or have a medical condition, tell booking staff in writing immediately. Jails are legally required to provide essential medication. Document every request.",
        "c4Title": "The Charging Paperwork",
        "c4": "The booking paperwork names the office that filed charges. Look at the header. Note the prosecuting office name and exact charges as written. This is not the police department.",
        "c5Title": "Questions at Booking",
        "c5": "Questions about the incident or your whereabouts asked at booking relate to the case. Anything said about the case at this stage can be used as evidence.",
        "propertyNote": "Before or during booking, try to note everything taken from you: phone, wallet, ID, keys, and any cash. Property is held at the evidence unit of the arresting precinct, not the jail. The <1>Court & Legal</1> section of our Life Support guide explains exactly how to retrieve it.",
        "prosecutorNote": "Every piece of paperwork you receive at booking names the office that charged you. Look at the header. It is not the police department. It may say 'Office of the District Attorney,' 'City Attorney,' or 'United States Attorney.' Note the name and tell your attorney right away. It is one of the first things they need to know."
      },
      "step3": {
        "title": "Your First Phone Call",
        "timeframe": "During or shortly after booking",
        "context": reviewedRightsCopy.phoneDetail,
        "do1": "Ask how to contact your attorney. A trusted family member or friend can also help locate counsel if the attorney cannot be reached directly.",
        "do2": "Give them: (1) the facility name, (2) your booking number, (3) the charges if known, (4) ask them to find a private attorney, or if cost is a concern, contact the public defender's office in the county where you were arrested to ask about the court-appointment process.",
        "do3": "Keep the call short and practical. Longer calls mean more recorded material.",
        "do4": "Ask family to write everything down and start finding legal help immediately.",
        "do5": "For ongoing calls: stick to practical matters: court dates, commissary, updates on legal counsel, family wellbeing.",
        "do6": "Verify with your attorney that their line is registered as an attorney-client call before discussing case details.",
        "dont1": "Don't say anything about what happened. Even \"I didn't do it\" can be used against you.",
        "dont2": "Don't mention alibi information, co-defendants, or anyone else involved. Share that only with your attorney.",
        "dont3": "Don't ask anyone to destroy, move, or hold onto any item related to the incident.",
        "dont4": "Don't call the alleged victim, even to apologize or explain.",
        "dont5": "Don't speak in code. Law enforcement is trained to interpret coded language, and a jury can draw adverse inferences from evasive speech.",
        "c1Title": "Calls Are Recorded",
        "c1": reviewedRightsCopy.callsDetail,
        "c2Title": "What to Share",
        "c2": "The most important things to share: the facility name, your booking number, the charges as written, and any court date given. The person you call needs this to find an attorney and track your case.",
        "c3Title": "Legal Representation",
        "c3": "If you cannot afford an attorney, the court assigns a public defender at your first court appearance. Calling the public defender's office beforehand will not result in an assignment. A family member can call the PD's office for general orientation: which court will likely hear the case, and what the process looks like. Until a PD is assigned in court, the most effective protection is invoking the right to silence clearly and holding to it.",
        "c4Title": "What Not to Discuss",
        "c4": "This call is not the place to describe what happened, discuss evidence, or coordinate with anyone connected to the case. Those conversations are not protected and become part of the record.",
        "dont6": "Don't assume letters, texts, or emails from jail are any more private than phone calls. They aren't."
      },
      "step4": {
        "title": "Bail Hearing",
        "timeframe": "Usually within 24–48 hours",
        "context": "A judge will set the conditions of your release, or deny bail. This is often one of the most important early hearings because it determines whether you go home or stay in custody while your case proceeds.",
        "do1": "If you have an attorney, have them argue for release on your own recognizance (OR) or lower bail.",
        "do2": "Be calm, respectful, and presentable. First impressions matter.",
        "do3": "If speaking, mention your ties to the community: family, job, how long you've lived in the area.",
        "dont1": "Don't say anything about the underlying facts of the case at the bail hearing.",
        "dont2": "Don't waive your right to a bail hearing.",
        "dont3": "Don't assume bail will be unaffordable. There are options if you can't pay.",
        "bailHeader": "If you can't afford bail, here are your options:",
        "bail1": "Request OR release (release on own recognizance): ask your attorney to argue you are not a flight risk. No money required. Judge considers ties to community, employment, and family.",
        "bail2": "Request reduced bail: your attorney can argue bail is excessive relative to your income. Courts are required to consider your ability to pay.",
        "bail3": "Bail fund: nonprofit organizations that pay bail for people who can't afford it. Search \"[your city] bail fund\" or ask your attorney. Money is typically recycled after your case ends.",
        "bail4": "Bail bond company: a bondsman pays your full bail for a non-refundable fee (usually 10–15%). Warning: if you miss court, the bondsman can pursue you and take any collateral you pledged.",
        "bail5": "Property bond: use home equity as collateral instead of cash. Risk: the court can place a lien on the property if you miss a hearing.",
        "c1Title": "How Bail Is Set",
        "c1": "Whether bail is set, and at what amount, depends on the charges, criminal history, ties to the community, and flight risk. These factors are presented to the court at a bail hearing.",
        "c2Title": "Bail Conditions",
        "c2": "If released on bail, every bail condition is a legal requirement. Any violation, including accidental ones, typically results in immediate re-arrest and forfeiture of any money posted.",
        "c3Title": "Types of Bail",
        "c3": "Bail options include paying in full, a bail bond (a bondsman typically charges 10–15%, non-refundable), property bond, or release on your own recognizance if the court grants it.",
        "c4Title": "If You Remain Held",
        "c4": "If you remain held, an attorney can request a bail reduction hearing. This is an important early step and should be raised with your attorney as soon as they are contacted.",
        "bail6": "Remain in custody temporarily. Sometimes the timeline to arraignment is short enough that fighting for release is less critical. Discuss with your attorney."
      },
      "step5": {
        "title": "Getting Legal Representation",
        "timeframe": "Before your arraignment",
        "context": "You have the right to an attorney at every critical stage of your case. If you cannot afford one, a public defender will be appointed by the court. You request this by telling the judge at your first appearance. Do not discuss your case without counsel.",
        "do1": "If you cannot afford an attorney, formally request a public defender at your first court appearance.",
        "do2": "If you can afford an attorney, have family start calling private criminal defense attorneys right away. Many offer emergency consultations.",
        "do3": "When you do speak with your attorney, tell them everything. Those conversations are protected by attorney-client privilege.",
        "dont1": "Don't waive your right to counsel. Representing yourself in a criminal case is almost never a good idea.",
        "dont2": "Don't delay. The earlier an attorney is involved, the more they can do.",
        "dont3": "Don't make any deals or statements to prosecutors without a lawyer present.",
        "c1Title": "Right to Counsel",
        "c1": "The right to an attorney applies at every critical stage of your case. If you cannot afford one, the court appoints a public defender at your first court appearance. Tell the judge you need appointed counsel.",
        "c2Title": "Early Involvement",
        "c2": "The earlier an attorney is involved, the more options remain available. Some steps, like evidence preservation letters for surveillance footage or body camera footage, have time windows that close within hours or days of an arrest.",
        "c3Title": "Attorney-Client Privilege",
        "c3": "Everything you tell your attorney is protected by attorney-client privilege. What you tell anyone else, including family, friends, or jail staff, is not protected and can be used as evidence.",
        "c4Title": "Statements to Prosecutors",
        "c4": "Agreements or statements made to prosecutors without an attorney present can have serious consequences. Attorney-client privilege begins only when an attorney-client relationship exists.",
        "c5Title": "How a Public Defender Is Actually Assigned",
        "c5": "A public defender is assigned by a judge at your first court appearance. You cannot get one assigned beforehand, and calling the public defender's office will not change this. What a family member can get from calling the PD's office: general orientation about which court will likely hear the case and roughly what to expect. What they cannot get: an attorney assigned to your case. Until an attorney is present, your most effective protection is a clear, consistent invocation: \"I want a lawyer. I am not answering any questions.\"",
        "attorneyUrgencyTitle": "Why today, not next week, matters",
        "attorneyUrgencyBody": "An attorney involved at the precinct, before charges are formally filed, can sometimes speak with investigators and influence what gets charged, or whether charges are filed at all. An attorney who enters at arraignment no longer has that option. Evidence gets deleted, charging decisions lock in, and the window for early intervention closes. The earlier counsel is retained, the wider the range of possible outcomes."
      },
      "step6": {
        "title": "Arraignment: Your First Court Appearance",
        "timeframe": "Often 24–72 hours; timing depends on the state and custody status",
        "context": "At arraignment, the charges are formally read and you are asked to enter a plea. This is a critical decision. Your attorney must guide you on this. The judge will also address bail at this hearing.",
        "do1": reviewedRightsCopy.pleaShort,
        "do2": "If you do not yet have an attorney, tell the judge. You can ask for more time to get one, or request a court-appointed attorney if you cannot afford one.",
        "do3": "Appear in clean, appropriate clothing if you have been released on bail.",
        "dont1": "Entering any plea without first speaking with an attorney means making a decision with permanent legal effects, without knowing all of your options.",
        "dont2": "Don't speak to the judge about the facts of your case.",
        "dont3": "If you miss a required court appearance, the court will typically issue a warrant for your arrest. Other consequences may also apply. If you cannot attend or missed a date, contact your attorney or the court promptly.",
        "whoCharges": {
          "heading": "Who is actually charging you?",
          "intro": "Police arrest. A separate office decides what charges to file and presses the case in court. This office is called the prosecutor. It is not the police department, and knowing which office it is affects your defense from day one.",
          "howToFindHeading": "How to find out which office charged you",
          "howToFind": "Every charging document names the prosecuting office in the header, usually the top left corner. Look for a name like 'Office of the District Attorney,' 'City Attorney,' or 'United States Attorney.' Federal case numbers have a distinctive format (for example, 2:24-CR-00123). Your attorney will recognize it immediately.",
          "layersHeading": "The charging office depends on the crime and where it happened",
          "layerFederal": "Federal crimes: Prosecuted by the U.S. Attorney's Office in federal court. If federal agents (FBI, DEA, ATF, or ICE in criminal cases) arrested you, your case is likely federal. Federal rules, timelines, and sentencing are very different from state court.",
          "layerCounty": "Felonies (state): Prosecuted by the District Attorney for the county where the crime occurred. Called State's Attorney or County Attorney in some states.",
          "layerCity": "Misdemeanors: Often prosecuted by a city attorney, not the county DA. In large metros, each incorporated city may have its own city attorney operating independently. In Los Angeles County, for example, there are dozens of separate offices. Which city the offense occurred in determines which office has the case.",
          "layerContracted": "Some smaller cities contract private law firms to prosecute certain cases. Your attorney can identify this from your case number and court filing.",
          "whyMatters": "Each office has different plea policies, different diversion programs, and different staff. Your attorney needs to know which office has your case before they can assess your options.",
          "action": "Tell your attorney the exact name of the prosecuting office from your paperwork. If you don't have paperwork yet, they can look it up once they have your case number."
        },
        "c1Title": "Entering a Plea",
        "c1": reviewedRightsCopy.pleaDetail,
        "c2Title": "If Unrepresented",
        "c2": "If you appear without an attorney, tell the judge. You can ask for more time to get one, or request court-appointed counsel at this hearing.",
        "c3Title": "What Arraignment Is",
        "c3": "Arraignment is a procedural step, not the proceeding where cases are decided. Attempting to explain your situation or address the merits of the case at arraignment typically does not help and can create problems.",
        "c4Title": "Bail at Arraignment",
        "c4": "Bail may be addressed at arraignment. If held, bail arguments can be made here. If already released, bail conditions may be adjusted."
      },
      "step7": {
        "title": "Between Now and Your Next Court Date",
        "timeframe": "Ongoing",
        "context": "After arraignment, your case enters the pre-trial phase. What you do and don't do during this period matters.",
        "do1": "Attend every court date without exception. Missing a hearing results in an arrest warrant and forfeiture of any bail.",
        "do2": "Follow every condition of your bail or release exactly. Violations result in immediate re-arrest.",
        "do3": "Write down everything you remember about the incident as soon as possible while it is fresh.",
        "do4": "Communicate with your attorney promptly and honestly.",
        "dont1": "Contact with alleged victims or witnesses during an active case can raise serious legal concerns, including obstruction of justice. Your attorney should advise you before you reach out to anyone connected to the case.",
        "dont2": "What you post about your case on social media can be obtained by prosecutors and used in court. Many attorneys advise against discussing the case publicly for this reason.",
        "dont3": "Conversations about your case outside of attorney-client privilege are not protected. Friends and family can be required by law to testify about what you told them. Your attorney can guide you on what, if anything, is appropriate to share.",
        "dont4": "New criminal incidents while a case is pending can affect bail conditions, add legal exposure, and complicate a defense.",
        "supportBridge": "Being arrested affects more than just the legal case. Housing, benefits, employment, and family stability are often disrupted at the same time. Court orders may also require you to complete specific classes or community service. The Life Support section of this site covers all of it.",
        "supportBridgeLink": "Go to Life Support",
        "twoOneBridge": "For local services near you, call or text 211. Free and available 24/7.",
        "c1Title": "Court Dates",
        "c1": "Court dates are mandatory. Missing a hearing results in an arrest warrant and forfeiture of any bail. Set multiple reminders for every scheduled date.",
        "c2Title": "Bail Conditions",
        "c2": "Bail conditions must be followed exactly. Any violation, including accidental ones, results in immediate re-arrest.",
        "c3Title": "Conversations",
        "c3": "Conversations about your case outside of attorney-client privilege are not protected. Jail calls, texts and messages, conversations with family and friends, and social media posts can all be obtained and used as evidence.",
        "c4Title": "Witness Contact",
        "c4": "Contact with alleged victims or witnesses during an active case can raise legal concerns including obstruction of justice. An attorney should advise before any such contact.",
        "c5Title": "Your Recollection",
        "c5": "Your recollection of what happened is potentially important to your defense. Recording your memories while they are fresh may be useful to share with your attorney."
      }
    }
  },
  "collateralConsequences": {
    "drivingDeadlines": {
      "GA": "Georgia: the DDS-1205 gives 30 calendar days from service to choose an available option, including a hearing request.",
      "AZ": "Arizona: under § 28-1385, the department must receive a hearing or review request within 30 days after the date of the notice.",
      "CO": "Colorado: for an express-consent notice served by an officer, request a hearing within seven days. For a mailed notice, check the response date on the letter.",
      "CA": "California: request an administrative hearing within 10 days of receiving the suspension order.",
      "TX": "Texas: request an ALR hearing within 15 days of receiving the DIC-25 notice.",
      "FL": "Florida: request formal or informal review within 10 days after issuance of the suspension notice.",
      "NC": "North Carolina: contest a civil revocation at the initial appearance or within 10 days of its effective date.",
      "OH": "Ohio: appeal an implied-consent suspension at the initial court appearance or within 30 days after that appearance."
    },
    "checkSnap": "Check the state SNAP agency’s current drug felony rules",
    "scSnap": "Qualifying drug felony after Aug. 22, 1996; ask DSS about pardon or expungement",
    "unsure": "I’m not sure",
    "unresolved": "Topics you were unsure about",
    "skippedCharge": "You skipped the charge type, so this summary does not cover consequences specific to your charge.",
    "badge": "Arrest stage",
    "pageTitle": "Arrest-Stage Risk Screener",
    "pageDesc": "Answer seven questions about your circumstances to see what may need attention. You can choose “I’m not sure” for any question.",
    "qOf": "Question {{n}} of {{total}}",
    "yes": "Yes",
    "no": "No",
    "back": "Back",
    "resultsTitle": "Your Risk Summary",
    "resultsDesc": "These systems may be at immediate risk based on your answers. The most urgent items appear first.",
    "noRiskTitle": "No topics flagged by your answers",
    "noRiskDesc": "Other consequences may still apply. This screener covers only some topics.",
    "whatLabel": "What's at risk",
    "timelineLabel": "Timeline",
    "actionLabel": "Best practices",
    "disclaimer": "These results are preliminary risk flags only — not legal determinations. Whether a consequence actually applies depends on your specific charges, jurisdiction, and case outcome.",
    "generalInfo": "General information only. Not legal advice. Consult a qualified attorney for advice specific to your situation.",
    "copyBtn": "Copy summary",
    "copiedBtn": "Copied",
    "printBtn": "Print",
    "restart": "Start over",
    "backToHub": "Back to Advocate Hub",
    "privacyStrip": "This tool stores none of your answers. All processing happens locally on your device.",
    "printHeading": "ARREST-STAGE RISK SUMMARY",
    "printDate": "Generated: {{date}}",
    "printNoRisk": "No topics flagged by your answers",
    "printTimeline": "Timeline:",
    "printAction": "Best practices:",
    "printDisclaimer": "These results are preliminary risk flags only — not legal determinations. Whether a consequence actually applies depends on your specific charges, jurisdiction, and case outcome. General information only. Not legal advice. Consult a qualified attorney for advice specific to your situation.",
    "questions": {
      "housing": {
        "question": "Are you renting, or living in subsidized or Section 8 housing?",
        "sub": "Includes public housing, Section 8 vouchers, or any government-assisted rental."
      },
      "employment": {
        "question": "Are you currently employed?",
        "sub": "Includes full-time, part-time, gig work, or any paying job."
      },
      "immigration": {
        "question": "Is the person facing charges a noncitizen of the United States?",
        "sub": "Choose Yes if that person is a lawful permanent resident (green-card holder) or otherwise is not a U.S. citizen. If you’re filling this out for someone else, answer about them.",
        "privacyNote": "This answer is never stored or transmitted. It runs only in your browser."
      },
      "benefits": {
        "question": "Are you receiving federal benefits?",
        "sub": "Includes SNAP, SSI, SSDI, Medicaid, Section 8, TANF, or other federal assistance programs."
      },
      "children": {
        "question": "Do you have minor children in your care?",
        "sub": "Includes children you have custody of or are the primary caregiver for."
      },
      "supervision": {
        "question": "Are you currently on probation or parole?",
        "sub": "Includes any active supervision, conditional release, or community supervision order."
      },
      "license": {
        "question": "Do you hold a professional or occupational license?",
        "sub": "Includes nursing, teaching, contractor, security guard, real estate, and other licensed professions."
      }
    },
    "chargeType": {
      "heading": "What type of charge is this case about?",
      "sub": "This helps us identify the most relevant consequences for your situation. Your answer is never stored.",
      "skip": "Skip — I'm not sure yet",
      "options": {
        "dui": "DUI / Impaired driving",
        "drug_possession": "Drug possession or use",
        "drug_trafficking": "Drug sale, distribution, or trafficking",
        "theft_property": "Theft, burglary, or property crime",
        "domestic_violence": "Domestic violence or assault",
        "sex_offense": "Sex offense",
        "other": "Other / Not listed"
      }
    },
    "risks": {
      "supervision": {
        "title": "Probation or Parole Violation Risk",
        "what": "A new arrest while you are on probation or parole can lead to a report alleging a violation of your supervision conditions. The arrest alone does not establish a violation.",
        "clock": "You may be held pending a separate revocation hearing. That hearing can take place while the new criminal case is still pending.",
        "action": "Your lawyer can explain reporting conditions, hearing procedures and possible outcomes.",
        "linkLabel": "Get case guidance"
      },
      "immigration": {
        "title": "Immigration and ICE Detainer Risk",
        "what": "ICE can lodge a detainer against any non-citizen booked into a local jail, asking the jail to hold the person up to 48 hours past their release date so ICE can take custody. Criminal charges or a conviction can also affect visa status, green card eligibility, and create grounds for removal.",
        "clock": "An ICE detainer can be issued within hours of booking. This is one of the fastest-moving consequences of an arrest.",
        "action": "Contact an immigration attorney as soon as possible, before any plea discussions. Criminal charges and immigration consequences must be evaluated together.",
        "linkLabel": "Immigration guidance"
      },
      "children": {
        "title": "Child Welfare and Custody Risk",
        "what": "Law enforcement can notify Child Protective Services at the time of arrest, especially if children were present or you are the sole caregiver. An open CPS investigation can affect custody arrangements and parental rights before any conviction.",
        "clock": "CPS can be notified at the time of arrest. If children are left without care, emergency placement can happen the same day.",
        "action": "Having childcare arranged with a trusted adult is important if detention is possible. Documenting existing custody arrangements and reaching out to an attorney if CPS makes contact are commonly recommended steps.",
        "linkLabel": "Childcare support"
      },
      "housing": {
        "title": "Housing and Eviction Risk",
        "what": "In federally assisted housing, an arrest record alone does not establish criminal activity. Evidence of the underlying conduct may lead to action even without a conviction. Private rental rules differ.",
        "clock": "A termination notice and a deadline to request a hearing are separate. Check the reason, date of receipt and hearing instructions on the notice.",
        "action": "Review your lease for arrest or criminal activity clauses. If you live in public housing or use a Section 8 voucher, contact a housing attorney before the housing authority contacts you.",
        "linkLabel": "Housing support"
      },
      "employment": {
        "title": "Employment Risk",
        "what": "At-will employers can terminate employment after an arrest even without a conviction. Some jobs require employees to report arrests to HR within a set number of days. Roles requiring security clearances or working with vulnerable populations face the highest risk of suspension.",
        "clock": "There is no set timeline. An at-will employer can act immediately. Check your employment contract for arrest reporting requirements.",
        "action": "Reviewing your employment contract and employee handbook for arrest reporting obligations is a good first step. Most attorneys advise against volunteering information to your employer before consulting with counsel.",
        "linkLabel": "Employment support"
      },
      "benefits": {
        "title": "Federal Benefits Risk",
        "what": "A qualifying drug felony conviction can affect SNAP or TANF under state rules. Other household members may remain eligible. The former federal student aid drug-conviction restriction has been removed.",
        "clock": "SSI payments stop for a full calendar month in jail or prison. SSDI payments can stop after conviction and more than 30 consecutive days of confinement. Medicaid services can be limited in custody. Ask the SNAP office about household reporting deadlines.",
        "action": "Contact your benefits caseworker to understand your reporting obligations. Ask your attorney whether the charges you face carry automatic benefits consequences.",
        "linkLabel": "Financial support"
      },
      "license": {
        "title": "Professional License Risk",
        "what": "Check the rules for your profession and license. Depending on the board, an arrest, formal felony charge, conviction or disciplinary order may require a report.",
        "clock": "The deadline runs from the event specified by your board. Check its reporting form before assuming an arrest starts the clock.",
        "action": "Look up your licensing board's rules on arrest reporting. Contact an attorney who handles professional licensing matters before you report to your board.",
        "linkLabel": "Find legal help"
      },
      "driverLicense": {
        "title": "Driver's License Suspension Risk",
        "what": "After a DUI arrest, a qualifying test result or test refusal may trigger an administrative license suspension. A criminal conviction can lead to a separate suspension. The two proceedings can have different outcomes.",
        "clock": "Check the suspension notice promptly. The effective date and the deadline to request a hearing are separate. Both depend on state law and the notice.",
        "action": "Ask your attorney to file a DMV hearing request on your behalf immediately — do not wait for your court date. Also ask about hardship or restricted license options and whether an ignition interlock device can allow you to drive during the suspension period.",
        "linkLabel": "Transportation and license help"
      },
      "driverLicenseCheck": {
        "title": "Driver's License — Check Your State",
        "what": "In some states, a conviction for a qualifying drug offense can affect a license even when no vehicle was involved. A pending drug charge alone does not trigger a conviction-based suspension.",
        "clock": "Florida § 322.055 covers certain drug convictions for adults, with statutory exceptions. Texas § 521.372 distinguishes qualifying convictions and certain court-ordered suspensions. The state and disposition matter.",
        "action": "Ask your attorney specifically whether your state suspends driver's licenses for this type of drug conviction and whether any hardship or restricted license is available. Do not assume your license is safe — and do not assume it is at risk — without confirming your state's rule.",
        "linkLabel": "Transportation and license help"
      },
      "sexOffender": {
        "title": "Sex Offender Registration Risk",
        "what": "Some convictions can require sex-offender registration. Whether registration applies, its duration, public disclosure and residence restrictions depend on the exact offense, jurisdiction and individual circumstances. A charge alone does not establish these consequences.",
        "clock": "Registration and update deadlines vary. Confirm applicable duties promptly with counsel and the registering agency. Failure to comply can be a separate offense; its classification and any federal liability depend on the law and facts.",
        "action": "Before any plea, ask counsel whether registration applies, how a tier is assigned, the minimum period, reporting duties and any available termination petition. Completion of a minimum period does not necessarily end registration automatically.",
        "linkLabel": "Find legal help"
      }
    },
    "stateDeadlines": {
      "selectorLabel": "See state-specific deadlines",
      "selectorPlaceholder": "Select a state for local deadlines",
      "calloutHeading": "{{stateName}} — Local Rule",
      "calloutSource": "Source: {{source}}",
      "calloutNote": "For general guidance only. Verify with a licensed attorney before relying on this.",
      "entries": {
        "federal": {
          "stateName": "Federal (HUD / Federal Rules)",
          "housing": {
            "headline": "Check the termination notice and the separate hearing deadline",
            "detail": "For nonpayment of rent in federal public housing, the written termination notice must give at least 30 days. For specified safety threats, criminal activity or a felony conviction, the period must be reasonable and no more than 30 days. A grievance request has its own deadline under the housing authority’s procedure. Admission rules are separate.",
            "source": "24 C.F.R. § 966.4(l)(3); 42 U.S.C. § 1437d"
          },
          "license": {
            "headline": "No single federal reporting deadline — check your specific license or clearance terms",
            "detail": "Federal agencies and licensing bodies each have their own reporting rules. Security clearances and many federal licenses typically require self-reporting an arrest within 5–30 days. Missing a required report can be treated as a separate violation. Check your specific documentation immediately."
          }
        },
        "AL": {
          "stateName": "Alabama",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Alabama housing authorities follow federal HUD minimum requirements — written notice of lease termination with specific reasons and the right to request a grievance hearing. Alabama has no statewide fair-chance housing law for private landlords. Contact your housing authority immediately after any arrest to understand your specific PHA's administrative plan before a formal notice is issued.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of a conviction; nexus reform applies since 2019",
            "detail": "Alabama HB 244 (2019) requires licensing boards to conduct an individualized nexus assessment before denying a license based on criminal history. Most Alabama boards require self-reporting a conviction or guilty plea within 30 days. An arrest alone is generally not a reportable event unless the specific board's rules state otherwise.",
            "source": "Ala. Code § 41-22-1 et seq.; HB 244 (2019)"
          }
        },
        "AK": {
          "stateName": "Alaska",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Alaska housing authorities follow federal HUD minimum requirements — written notice and a grievance opportunity before eviction. Alaska has no statewide fair-chance housing law for private landlords. If you receive any housing notice related to criminal activity, request a grievance hearing promptly — the window is typically 10–14 days from receipt of notice.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of a conviction; nexus required for denial",
            "detail": "Alaska Stat. § 08.01.075 prohibits licensing boards from denying a license solely due to a prior conviction without a nexus finding. Most Alaska boards require self-reporting a final conviction within 30 days. An arrest without a conviction is generally not reportable unless the board's specific regulations require it.",
            "source": "Alaska Stat. § 08.01.075"
          }
        },
        "AZ": {
          "stateName": "Arizona",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Arizona housing authorities follow federal HUD minimum requirements — written notice of lease termination with specific reasons and the right to request a grievance hearing. Arizona has no statewide fair-chance housing law for private landlords. Contact your housing authority as soon as possible after an arrest, before a formal notice is issued.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2019) applies",
            "detail": "Arizona HB 2569 / Ariz. Rev. Stat. § 41-1093 et seq. (2019) requires licensing boards to conduct an individualized assessment and apply a nexus test before denying a license based on criminal history. Most Arizona boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Ariz. Rev. Stat. § 41-1093 et seq. (2019)"
          }
        },
        "AR": {
          "stateName": "Arkansas",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Arkansas housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Arkansas has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary housing actions.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus required since 2019",
            "detail": "Ark. Code Ann. § 17-1-103 (2019) requires licensing boards to consider whether a conviction is directly related to the occupation before denying a license. Most Arkansas boards require self-reporting a final conviction within 30 days. An arrest alone is generally not a reportable event.",
            "source": "Ark. Code Ann. § 17-1-103 (2019)"
          }
        },
        "CA": {
          "stateName": "California",
          "housing": {
            "headline": "Check the termination notice and the separate hearing deadline",
            "detail": "For nonpayment of rent in federal public housing, the written termination notice must give at least 30 days. For specified safety threats, criminal activity or a felony conviction, the period must be reasonable and no more than 30 days. A grievance request has its own deadline under the housing authority’s procedure. Admission rules are separate.",
            "source": "HUD 24 C.F.R. § 966.4; Cal. Gov. Code § 12955"
          },
          "license": {
            "headline": "The reporting event depends on the licensing board",
            "detail": "California physicians must report a formal felony indictment or information, or a misdemeanor or felony conviction, within 30 days. Behavioral Sciences licensees report misdemeanor and felony convictions within 30 days. Registered nurses report convictions and license discipline within 30 days, with limited infraction exceptions. Check your board’s form.",
            "source": "Cal. Bus. & Prof. Code § 802.1"
          }
        },
        "CO": {
          "stateName": "Colorado",
          "housing": {
            "headline": "PHAs follow HUD notice rules; Denver has a Fair Chance for Housing ordinance",
            "detail": "Colorado housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity. Denver's Fair Chance for Housing Ordinance (eff. Jan. 2022) prohibits landlords from inquiring about criminal history before a conditional rental offer. Outside Denver, Colorado has no statewide private landlord fair-chance housing law. Contact your housing authority promptly after any arrest.",
            "source": "HUD 24 C.F.R. § 966.4; Denver Ord. 21-1370"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2019) applies",
            "detail": "Colo. Rev. Stat. § 24-34-101 et seq. (HB 19-1275, 2019) requires licensing boards to conduct an individualized assessment and apply a nexus test before denying a license based on criminal history. Most Colorado boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Colo. Rev. Stat. § 24-34-101 et seq. (HB 19-1275, 2019)"
          }
        },
        "CT": {
          "stateName": "Connecticut",
          "housing": {
            "headline": "PHAs follow HUD notice rules; no statewide fair-chance housing law for private landlords",
            "detail": "Connecticut housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Connecticut has no statewide fair-chance housing law for private landlords, though some municipalities may have local protections. Contact your housing authority promptly after any arrest.",
            "source": "HUD 24 C.F.R. § 966.4; Conn. Gen. Stat. § 46a-80"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; 'reasonable relationship' standard applies",
            "detail": "Conn. Gen. Stat. § 46a-80 requires licensing boards to apply a 'reasonable relationship' standard before denying a license based on criminal history. Most Connecticut boards require self-reporting a final conviction within 30 days. An arrest without conviction is generally not reportable unless the board's specific rules state otherwise.",
            "source": "Conn. Gen. Stat. § 46a-80"
          }
        },
        "DE": {
          "stateName": "Delaware",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Delaware housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Delaware has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2019) applies",
            "detail": "Del. Code Ann. tit. 29 § 8735(y) (2019) requires licensing boards to conduct an individualized assessment before denying a license based on criminal history. Most Delaware boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Del. Code Ann. tit. 29 § 8735(y) (2019)"
          }
        },
        "DC": {
          "stateName": "District of Columbia",
          "housing": {
            "headline": "DC Fair Criminal Record Screening Act prohibits inquiry until after a conditional offer",
            "detail": "The DC Fair Criminal Record Screening for Housing Act (D.C. Code § 42-3505.08, 2016) prohibits landlords from inquiring about criminal history until after making a conditional rental offer. After a conditional offer, landlords may consider only certain crimes with individualized assessment. DC also follows federal HUD rules for public housing — written notice and grievance opportunity before any eviction.",
            "source": "D.C. Code § 42-3505.08; HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform applies",
            "detail": "D.C. Code § 47-2853.17 (2019) requires DC licensing boards to apply an individualized assessment before denying a license based on criminal history. Most DC boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable unless the board's specific rules require it.",
            "source": "D.C. Code § 47-2853.17 (2019)"
          }
        },
        "FL": {
          "stateName": "Florida",
          "housing": {
            "headline": "PHAs follow HUD notice rules; some counties have additional local protections",
            "detail": "Florida housing authorities follow federal HUD minimum requirements (written notice and grievance opportunity). Florida has no statewide fair-chance housing law. Local ordinances in Miami-Dade and other counties may provide additional procedural rights. Contact your housing authority as soon as you are aware of any action — delays make appeals harder.",
            "source": "HUD 24 C.F.R. § 966.4; Fla. Stat. § 760.23"
          },
          "license": {
            "headline": "Most FL boards require reporting within 30 days of conviction or plea",
            "detail": "Florida Statutes § 456.0635 governs health care licensees and requires reporting certain criminal actions. Most Florida licensing boards require self-reporting a conviction, guilty plea, or no-contest plea within 30 days. Arrests without conviction are generally not reportable unless the board's specific statute requires it. Failure to report is itself a separate ground for discipline.",
            "source": "Fla. Stat. §§ 456.0635, 456.072(1)(c)"
          }
        },
        "GA": {
          "stateName": "Georgia",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; admin hearing request typically due within 10–14 days of notice",
            "detail": "Georgia housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Georgia has no statewide fair-chance housing law for private landlords. Note: if arrested and subject to a criminal-activity lease termination, the admin hearing request window is typically 10–14 days. Contact your housing authority immediately — do not wait for formal notice.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; direct relationship standard (2021)",
            "detail": "O.C.G.A. § 43-1-19 (amended 2021) requires licensing boards to apply a 'direct relationship' standard before denying a license based on criminal history. Most Georgia boards require self-reporting a final conviction within 30 days. An arrest without conviction is generally not reportable unless the board's specific rules state otherwise.",
            "source": "O.C.G.A. § 43-1-19 (amended 2021)"
          }
        },
        "HI": {
          "stateName": "Hawaii",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide private landlord fair-chance law",
            "detail": "Hawaii housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Hawaii has no statewide fair-chance housing law specifically for private landlords. Contact your housing authority promptly after any arrest.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus required for denial",
            "detail": "Haw. Rev. Stat. § 831-3.1 requires licensing boards to apply an individualized assessment before denying a license based on criminal history. Hawaii is one of the earliest states to require a nexus finding. Most Hawaii boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Haw. Rev. Stat. § 831-3.1"
          }
        },
        "ID": {
          "stateName": "Idaho",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Idaho housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Idaho has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2020) applies",
            "detail": "Idaho Code § 67-9406 (HB 357, 2020) requires licensing boards to conduct an individualized nexus assessment before denying a license based on criminal history. Most Idaho boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Idaho Code § 67-9406 (HB 357, 2020)"
          }
        },
        "IL": {
          "stateName": "Illinois",
          "housing": {
            "headline": "PHAs follow HUD rules; Chicago and Cook County have fair chance housing protections",
            "detail": "Illinois housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Chicago (RLTO § 5-12-170) and Cook County (Just Housing Amendment, 2020) restrict landlords from using criminal history in rental decisions without individualized assessment. No statewide private landlord law. Contact your housing authority promptly.",
            "source": "HUD 24 C.F.R. § 966.4; Chicago RLTO § 5-12-170; Cook County Just Housing Amendment (2020)"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; Fair Licensure Act (2021) applies",
            "detail": "Illinois Fair Licensure for Returned Citizens Act (SB 1814, 2021) requires licensing boards to apply an individualized assessment before denying a license based on criminal history. Most Illinois boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "IL Fair Licensure for Returned Citizens Act (SB 1814, 2021); 225 ILCS 450/2"
          }
        },
        "IN": {
          "stateName": "Indiana",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Indiana housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Indiana has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; individualized assessment required (2020)",
            "detail": "Ind. Code § 25-1-1.2-5 (HEA 1059, 2020) requires licensing boards to conduct an individualized assessment before denying a license based on criminal history. Most Indiana boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Ind. Code § 25-1-1.2-5 (HEA 1059, 2020)"
          }
        },
        "IA": {
          "stateName": "Iowa",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Iowa housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Iowa has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus required (2020)",
            "detail": "Iowa Code § 272C.2(2) (2020) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Iowa boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Iowa Code § 272C.2(2) (2020)"
          }
        },
        "KS": {
          "stateName": "Kansas",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Kansas housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Kansas has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2020) applies",
            "detail": "Kan. Stat. Ann. § 74-120 (SB 367, 2020) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Kansas boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Kan. Stat. Ann. § 74-120 (SB 367, 2020)"
          }
        },
        "KY": {
          "stateName": "Kentucky",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Kentucky housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Kentucky has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2020) applies",
            "detail": "Ky. Rev. Stat. Ann. § 335B.010 et seq. (SB 165, 2020) requires licensing boards to conduct an individualized nexus assessment before denying a license based on criminal history. Most Kentucky boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Ky. Rev. Stat. Ann. § 335B.010 et seq. (SB 165, 2020)"
          }
        },
        "LA": {
          "stateName": "Louisiana",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Louisiana housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Louisiana has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "La. Rev. Stat. § 37:2950 (HB 707, 2021) requires licensing boards to apply an individualized nexus assessment before denying a license based on criminal history. Most Louisiana boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "La. Rev. Stat. § 37:2950 (HB 707, 2021)"
          }
        },
        "ME": {
          "stateName": "Maine",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law for private landlords",
            "detail": "Maine housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Maine has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2019) applies",
            "detail": "Me. Rev. Stat. tit. 32 § 13862-A (2019) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Maine boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Me. Rev. Stat. tit. 32 § 13862-A (2019)"
          }
        },
        "MD": {
          "stateName": "Maryland",
          "housing": {
            "headline": "PHAs follow HUD notice rules; Baltimore City has a fair chance housing ordinance",
            "detail": "Maryland housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Baltimore City has a fair chance housing ordinance restricting how landlords may use criminal history. No statewide private landlord fair-chance housing law. Contact your housing authority promptly after any arrest.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2019) applies",
            "detail": "Md. Code Ann., Bus. Occ. & Prof. § 1-304 (SB 782, 2019) requires licensing boards to apply an individualized nexus assessment before denying a license based on criminal history. Most Maryland boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Md. Code Ann., Bus. Occ. & Prof. § 1-304 (SB 782, 2019)"
          }
        },
        "MA": {
          "stateName": "Massachusetts",
          "housing": {
            "headline": "PHAs follow HUD rules; CORI reform restricts when landlords may ask about criminal history",
            "detail": "Massachusetts housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. State CORI reform (M.G.L. c. 151B) restricts when landlords with 6+ units may inquire about criminal history. Boston has a Fair Chance for Housing ordinance. Contact your housing authority promptly after any arrest.",
            "source": "HUD 24 C.F.R. § 966.4; M.G.L. c. 151B § 4(9)"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; Criminal Justice Reform Act (2018) applies",
            "detail": "M.G.L. c. 6A § 18M (Criminal Justice Reform Act, 2018) requires licensing boards to apply an individualized assessment before denying a license based on criminal history. Most Massachusetts boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable under CORI reform.",
            "source": "M.G.L. c. 6A § 18M; M.G.L. c. 151B § 4(9½) (CORI Reform Act)"
          }
        },
        "MI": {
          "stateName": "Michigan",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law for private landlords",
            "detail": "Michigan housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Michigan has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2018) applies",
            "detail": "MCL § 338.41 et seq. (Occupational Code amendments, 2018) requires licensing boards to apply an individualized assessment before denying a license based on criminal history. Most Michigan boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "MCL § 338.41 et seq. (Occupational Code amendments, 2018)"
          }
        },
        "MN": {
          "stateName": "Minnesota",
          "housing": {
            "headline": "PHAs follow HUD rules; Minneapolis and St. Paul restrict criminal history inquiries on applications",
            "detail": "Minnesota housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Minneapolis and St. Paul have fair chance housing ordinances prohibiting criminal history inquiries on rental applications before a conditional offer. No statewide private landlord law. Contact your housing authority promptly after any arrest.",
            "source": "HUD 24 C.F.R. § 966.4; Minneapolis Fair Chance in Housing Ordinance (2020)"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; direct relationship standard applies",
            "detail": "Minn. Stat. § 364.03 requires licensing boards to apply a 'direct relationship' standard before denying a license based on criminal history. Most Minnesota boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Minn. Stat. § 364.03"
          }
        },
        "MS": {
          "stateName": "Mississippi",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Mississippi housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Mississippi has no statewide fair-chance housing law for private landlords and no statewide occupational licensing nexus reform. Contact your housing authority promptly after any arrest.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; boards have broad discretion",
            "detail": "Mississippi has no statewide occupational licensing nexus reform law as of 2026. Most Mississippi licensing boards require self-reporting a final conviction within 30 days. Boards have broad discretion to deny a license based on criminal history. Consult an attorney if a board action is threatened.",
            "source": "Miss. Code Ann. § 73-1-1 et seq. (general licensing provisions)"
          }
        },
        "MO": {
          "stateName": "Missouri",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Missouri housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Missouri has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "Mo. Rev. Stat. § 324.011 (SB 262, 2021) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Missouri boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Mo. Rev. Stat. § 324.011 (SB 262, 2021)"
          }
        },
        "MT": {
          "stateName": "Montana",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Montana housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Montana has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "Mont. Code Ann. § 37-1-203 (SB 212, 2021) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Montana boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Mont. Code Ann. § 37-1-203 (SB 212, 2021)"
          }
        },
        "NE": {
          "stateName": "Nebraska",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Nebraska housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Nebraska has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "Neb. Rev. Stat. § 71-8401 et seq. (LB 299, 2021) requires licensing boards to apply an individualized nexus assessment before denying a license based on criminal history. Most Nebraska boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Neb. Rev. Stat. § 71-8401 et seq. (LB 299, 2021)"
          }
        },
        "NV": {
          "stateName": "Nevada",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide private landlord fair-chance law",
            "detail": "Nevada housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Nevada has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus required (2017)",
            "detail": "NRS § 622A.300 (AB 384, 2017) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Nevada boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "NRS § 622A.300 (AB 384, 2017)"
          }
        },
        "NH": {
          "stateName": "New Hampshire",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "New Hampshire housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. New Hampshire has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "N.H. Rev. Stat. Ann. § 332-G:8 (2021) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most New Hampshire boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "N.H. Rev. Stat. Ann. § 332-G:8 (2021)"
          }
        },
        "NJ": {
          "stateName": "New Jersey",
          "housing": {
            "headline": "NJ Fair Chance in Housing Act (2021) — landlords may not ask about criminal history before a conditional offer",
            "detail": "New Jersey's statewide Fair Chance in Housing Act (N.J. Stat. Ann. § 46:8-52 et seq., eff. 2022) prohibits landlords from inquiring about criminal history until after making a conditional rental offer. After a conditional offer, landlords must apply an individualized assessment. New Jersey housing authorities also follow federal HUD rules — written notice and grievance opportunity before any public housing eviction.",
            "source": "N.J. Stat. Ann. § 46:8-52 et seq. (Fair Chance in Housing Act, 2021); HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "N.J. Stat. Ann. § 45:1-21.1 (2021) requires licensing boards to apply an individualized nexus assessment before denying a license based on criminal history. Most New Jersey boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "N.J. Stat. Ann. § 45:1-21.1 (2021)"
          }
        },
        "NM": {
          "stateName": "New Mexico",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide private landlord fair-chance law",
            "detail": "New Mexico housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. New Mexico has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2019) applies",
            "detail": "NMSA 1978 § 61-1-34 (2019) requires licensing boards to apply an individualized nexus assessment before denying a license based on criminal history. Most New Mexico boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "NMSA 1978 § 61-1-34 (2019)"
          }
        },
        "NY": {
          "stateName": "New York",
          "housing": {
            "headline": "NYCHA gives 30-day notice; you have 10 days to request a grievance hearing",
            "detail": "New York City Housing Authority (NYCHA) must serve a written lease termination notice at least 30 days before the termination date. A household member has 10 days from receipt to request a grievance hearing. New York Correction Law Article 23-A also limits private landlords from denying housing based on a criminal record without individualized review.",
            "source": "NYCHA Grievance Procedures; N.Y. Correction Law §§ 750–754; N.Y. Exec. Law § 296(16)"
          },
          "license": {
            "headline": "NY Correction Law Art. 23-A applies; most boards require reporting within 30 days of conviction",
            "detail": "New York Correction Law Article 23-A prohibits automatic denial of a professional license based solely on a prior conviction. Boards must apply an eight-factor balancing test. Most NY licensing boards require self-reporting a conviction or final adjudication within 30 days. An arrest without conviction is generally not reportable unless the specific board's rules say otherwise.",
            "source": "N.Y. Correction Law §§ 750–754"
          }
        },
        "NC": {
          "stateName": "North Carolina",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "North Carolina housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. North Carolina has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "N.C. Gen. Stat. § 93B-8.1 (HB 661, 2021) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most North Carolina boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "N.C. Gen. Stat. § 93B-8.1 (HB 661, 2021)"
          }
        },
        "ND": {
          "stateName": "North Dakota",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "North Dakota housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. North Dakota has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "N.D. Cent. Code § 43-51-01 et seq. (SB 2344, 2021) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most North Dakota boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "N.D. Cent. Code § 43-51-01 et seq. (SB 2344, 2021)"
          }
        },
        "OH": {
          "stateName": "Ohio",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law for private landlords",
            "detail": "Ohio housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Ohio has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; direct relationship standard applies",
            "detail": "Ohio Rev. Code Ann. § 9.79 (SB 255, 2012; expanded HB 263, 2021) requires licensing boards to apply a 'direct relationship' standard before denying a license based on criminal history. Most Ohio boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Ohio Rev. Code Ann. § 9.79 (SB 255, 2012; HB 263, 2021)"
          }
        },
        "OK": {
          "stateName": "Oklahoma",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Oklahoma housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Oklahoma has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2019) applies",
            "detail": "Okla. Stat. tit. 59 § 4100 et seq. (SB 1106, 2019) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Oklahoma boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Okla. Stat. tit. 59 § 4100 et seq. (SB 1106, 2019)"
          }
        },
        "OR": {
          "stateName": "Oregon",
          "housing": {
            "headline": "Oregon Fair Chance Housing Act (2021) restricts landlord use of criminal history statewide",
            "detail": "Oregon's statewide Fair Chance Housing Act (Or. Rev. Stat. § 90.303, eff. 2022) restricts when landlords may use criminal history in rental decisions. Landlords may not inquire about criminal history until after accepting a rental application. Oregon housing authorities also follow federal HUD rules — written notice and grievance opportunity before any public housing eviction.",
            "source": "Or. Rev. Stat. § 90.303 (Fair Chance Housing Act, 2021); HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2019) applies",
            "detail": "Or. Rev. Stat. § 676.612 (HB 2009, 2019) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Oregon boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Or. Rev. Stat. § 676.612 (HB 2009, 2019)"
          }
        },
        "PA": {
          "stateName": "Pennsylvania",
          "housing": {
            "headline": "PHAs follow HUD notice rules; Philadelphia has a fair chance housing ordinance",
            "detail": "Pennsylvania housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Philadelphia has a fair chance housing ordinance restricting when landlords may use criminal history. No statewide private landlord fair-chance housing law. Contact your housing authority promptly after any arrest.",
            "source": "HUD 24 C.F.R. § 966.4; 18 Pa. C.S. § 9125"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus required (2020)",
            "detail": "63 Pa. C.S. § 3113 (SB 637, 2020) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Pennsylvania boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "63 Pa. C.S. § 3113 (SB 637, 2020)"
          }
        },
        "RI": {
          "stateName": "Rhode Island",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law for private landlords",
            "detail": "Rhode Island housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Rhode Island has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2022) applies",
            "detail": "R.I. Gen. Laws § 5-76-2 (2022) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Rhode Island boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "R.I. Gen. Laws § 5-76-2 (2022)"
          }
        },
        "SC": {
          "stateName": "South Carolina",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "South Carolina housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. South Carolina has no statewide fair-chance housing law for private landlords and no statewide occupational licensing nexus reform. Contact your housing authority promptly after any arrest.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; boards have broad discretion",
            "detail": "South Carolina has no statewide occupational licensing nexus reform law as of 2026. Most South Carolina licensing boards require self-reporting a final conviction within 30 days. Boards have broad discretion to deny a license based on criminal history. Consult an attorney if a board action is threatened.",
            "source": "S.C. Code Ann. § 40-1-110 et seq. (general licensing provisions)"
          }
        },
        "SD": {
          "stateName": "South Dakota",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "South Dakota housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. South Dakota has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "SDCL § 36-2A-9 (SB 72, 2021) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most South Dakota boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "SDCL § 36-2A-9 (SB 72, 2021)"
          }
        },
        "TN": {
          "stateName": "Tennessee",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Tennessee housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Tennessee has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2019) applies",
            "detail": "Tenn. Code Ann. § 62-76-101 et seq. (HB 261, 2019) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Tennessee boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Tenn. Code Ann. § 62-76-101 et seq. (HB 261, 2019)"
          }
        },
        "TX": {
          "stateName": "Texas",
          "housing": {
            "headline": "PHAs generally give 14-day written notice per HUD rules; no statewide fair-chance law",
            "detail": "Texas housing authorities follow federal HUD minimum notice requirements. Most provide 14 days' written notice before a lease termination related to criminal activity. Texas has no statewide fair-chance housing law, so each PHA's administrative plan governs discretionary cases. Contact your housing authority as soon as possible after an arrest — before any formal notice is issued.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of a final conviction",
            "detail": "Texas Occupations Code Chapter 53 prohibits automatic license denial based on a prior conviction. Boards must apply a seven-factor balancing test. Most Texas licensing boards (medical, nursing, teaching) require self-reporting a conviction within 30 days after it becomes final. An arrest alone is usually not a reportable event unless the specific board's statute says so.",
            "source": "Tex. Occ. Code §§ 53.021–53.025"
          }
        },
        "UT": {
          "stateName": "Utah",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Utah housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Utah has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2020) applies",
            "detail": "Utah Code Ann. § 58-1-304 (SB 34, 2020) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Utah boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Utah Code Ann. § 58-1-304 (SB 34, 2020)"
          }
        },
        "VT": {
          "stateName": "Vermont",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law for private landlords",
            "detail": "Vermont housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Vermont has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2019) applies",
            "detail": "26 V.S.A. § 3105 (2019) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Vermont boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "26 V.S.A. § 3105 (2019)"
          }
        },
        "VA": {
          "stateName": "Virginia",
          "housing": {
            "headline": "PHAs follow HUD rules; some localities have fair chance housing protections",
            "detail": "Virginia housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Some Virginia localities (including Alexandria) have fair chance housing protections for private landlords. No statewide private landlord fair-chance housing law. Contact your housing authority promptly after any arrest.",
            "source": "HUD 24 C.F.R. § 966.4; Va. Code Ann. § 36-96.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "Va. Code Ann. § 54.1-204 (SB 1127, 2021) requires licensing boards to apply an individualized nexus assessment before denying a license based on criminal history. Most Virginia boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Va. Code Ann. § 54.1-204 (SB 1127, 2021)"
          }
        },
        "WA": {
          "stateName": "Washington",
          "housing": {
            "headline": "WA Fair Chance Housing Act (2018) restricts landlord use of criminal history statewide",
            "detail": "Washington's statewide Fair Chance Housing Act (RCW 59.18.580, eff. 2018) restricts when landlords may use criminal history in rental decisions. Applies to landlords with 3+ units in applicable jurisdictions; Seattle has broader protections. Washington housing authorities also follow federal HUD rules — written notice and grievance opportunity before any public housing eviction.",
            "source": "RCW 59.18.580 (Fair Chance Housing Act, 2018); HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "RCW 18.185.020 (SB 5046, 2021) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Washington boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "RCW 18.185.020 (SB 5046, 2021)"
          }
        },
        "WV": {
          "stateName": "West Virginia",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "West Virginia housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. West Virginia has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "W. Va. Code § 30-1-7a (SB 97, 2021) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most West Virginia boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "W. Va. Code § 30-1-7a (SB 97, 2021)"
          }
        },
        "WI": {
          "stateName": "Wisconsin",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law for private landlords",
            "detail": "Wisconsin housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Wisconsin has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; substantial relationship standard applies",
            "detail": "Wis. Stat. § 111.335 (amended 2016) requires licensing boards to apply a 'substantial relationship' standard before denying a license based on criminal history. Most Wisconsin boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Wis. Stat. § 111.335 (amended 2016)"
          }
        },
        "WY": {
          "stateName": "Wyoming",
          "housing": {
            "headline": "PHAs follow federal HUD notice rules; no statewide fair-chance housing law",
            "detail": "Wyoming housing authorities follow federal HUD minimum requirements — written notice and grievance opportunity before eviction. Wyoming has no statewide fair-chance housing law for private landlords. Contact your housing authority promptly after any arrest; each PHA's administrative plan governs discretionary cases.",
            "source": "HUD 24 C.F.R. § 966.4"
          },
          "license": {
            "headline": "Most boards require reporting within 30 days of conviction; nexus reform (2021) applies",
            "detail": "Wyo. Stat. Ann. § 33-1-120 (SF 84, 2021) requires licensing boards to apply a nexus test before denying a license based on criminal history. Most Wyoming boards require self-reporting a final conviction within 30 days. Arrests without conviction are generally not reportable.",
            "source": "Wyo. Stat. Ann. § 33-1-120 (SF 84, 2021)"
          }
        }
      }
    },
    "stateRules": {
      "heading": "State Laws: {{stateName}}",
      "subheading": "These rules apply after a conviction — not to an arrest alone. Verified from primary sources.",
      "voting": "Voting Rights",
      "btb": "Hiring (Ban the Box)",
      "benefits": "SNAP / TANF Drug Ban",
      "housing": "Fair Chance Housing",
      "verifiedOn": "Verified {{date}}",
      "mediumConfidenceNote": "Based on secondary sources — confirm against current statute before relying on this.",
      "noStateData": "State-specific data for your jurisdiction is not yet in our database. Visit ccresourcecenter.org for current rules.",
      "votingStatus": {
        "incarcerated": "Can vote while incarcerated",
        "on_release": "Restored upon release",
        "parole_complete": "Restored after parole",
        "supervision_complete": "Must complete all supervision",
        "waiting_period": "Waiting period after supervision",
        "application_required": "Application required",
        "permanent_bar": "Permanent bar (some offenses)"
      },
      "btbStatus": {
        "private_also": "Applies to all employers",
        "public_only": "Public employers only",
        "none": "No statewide law"
      },
      "snapStatus": {
        "no_ban": "No drug conviction ban",
        "modified": "Partial restrictions apply",
        "full_ban": "Lifetime ban for drug felonies"
      },
      "housingStatus": {
        "yes": "Statewide fair chance law",
        "no": "No statewide law (federal rules apply)"
      }
    }
  },
  "howTo": {
    "design": {"title": "Start with what you need right now.", "screenshot": "Open full-size screenshot (new tab)"},
    "pageTitle": "Navigate This Tool",
    "pageSubtitle": "Find legal resources, understand your rights, and get the support you need",
    "hero": {
      "title": "Where do you want to start?",
      "subtitle": "OpenDefender has five main paths. Most people use more than one. Choose based on where you are right now.",
      "pills": {
        "first24": "First 24 Hours",
        "caseGuidance": "Case Guidance",
        "lifeSupport": "Life & Family",
        "immigration": "Immigration",
        "familySupport": "Friends & Family"
      }
    },
    "paths": {
      "path1": {
        "badge": "Just arrested or recently released",
        "headline": "First 24 Hours After Arrest",
        "subhead": "The decisions made in the first day set the course of the entire case. This guide walks you through every step from the moment of arrest to your first court appearance.",
        "bullet1": "7-step guide: arrest, booking, phone calls, bail, counsel, arraignment",
        "bullet2": "State-by-state inmate locator — all 50 states plus federal facilities",
        "bullet3": "Scripts for calls from jail",
        "bullet4": "When your right to a lawyer actually begins, by state",
        "cta": "Open First 24 Hours"
      },
      "path2": {
        "badge": "Understand the process for your charges",
        "headline": "Case Roadmap",
        "subhead": "Select your state, charge type, and where you are in the process. Get a plain-language overview of what typically happens at each stage, what the charges mean, and what usually matters.",
        "bullet1": "Select your state, charge type, and case stage",
        "bullet2": "Explains charges and typical penalties in plain language",
        "bullet3": "Describes what courts typically look for at your stage",
        "bullet4": "Information is checked against verified legal databases",
        "cta": "Get Case Roadmap"
      },
      "path3": {
        "badge": "Life doesn't stop while your case is pending",
        "headline": "Life & Family Resources",
        "subhead": "A legal case touches every part of your life. These resources help with employment, finances, housing, mental health, and more — so you can stay stable while your case moves forward.",
        "bullet1": "Employment rights when facing charges or after a conviction",
        "bullet2": "Emergency financial assistance and bail funds",
        "bullet3": "Free mental health support resources",
        "bullet4": "Housing stability, childcare, and transportation help",
        "cta": "Browse Life Support"
      },
      "path4": {
        "badge": "Immigration or mixed-status family concerns",
        "headline": "Immigration Rights",
        "subhead": "Immigration law runs on a completely different clock and legal system than criminal law. Whether you are facing an ICE encounter, deportation, or have family members at risk — these rights apply to every person in the US.",
        "bullet1": "Rights during ICE encounters and raids — citizens and non-citizens alike",
        "bullet2": "Deportation defense and your right to a hearing",
        "bullet3": "Guidance for mixed-status families",
        "bullet4": "AI-powered immigration guidance in English, Spanish, and Chinese",
        "cta": "Immigration Guidance"
      },
      "path5": {
        "badge": "Helping someone who was arrested",
        "headline": "Friends & Family Support",
        "subhead": "When someone you care about is arrested, you may be the most important resource they have in the first few hours. This guide covers how to find them, what you can legally do, and how to support them without making their situation worse.",
        "bullet1": "State-by-state inmate locator — find anyone in local, state, or federal custody",
        "bullet2": "What to say (and not say) on recorded jail phone calls",
        "bullet3": "How to get them legal representation before the bail hearing",
        "bullet4": "Understanding bail conditions and how to post bail",
        "cta": "Open Family Guide"
      }
    },
    "flow": {
      "label": "Example Journey",
      "title": "See how the paths work together",
      "subtitle": "Most people use more than one path. Here is how Maria used OpenDefender through a DUI case.",
      "step1": {
        "time": "Day 0",
        "path": "First 24 Hours",
        "action": "Maria is arrested. She opens First 24 Hours on her husband's phone.",
        "detail": "Reads Step 1: stay silent, ask for a lawyer. Learns booking takes 2–4 hours and what bail hearing to expect."
      },
      "step2": {
        "time": "Day 1",
        "path": "Case Roadmap",
        "action": "Released on bail. Maria opens the Case Roadmap to understand the DUI charge.",
        "detail": "The roadmap explains the charge, potential penalties, and that first-offense diversion may be available in her state."
      },
      "step3": {
        "time": "Week 1",
        "path": "Life Support",
        "action": "Maria worries about losing her job and paying rent while her case is pending.",
        "detail": "Support Hub connects her to an employment rights clinic and emergency rental assistance in her county."
      },
      "step4": {
        "time": "Month 2",
        "path": "Case Roadmap",
        "action": "Court date approaching. She checks what to expect at arraignment.",
        "detail": "The Case Roadmap walks through the typical timeline, how arraignment usually works, and what to discuss with her public defender."
      }
    },
    "familyNote": {
      "label": "For Friends & Family",
      "title": "What her family did in parallel",
      "subtitle": "Alongside Maria, her husband used OpenDefender to help from the outside.",
      "step1": {
        "time": "Day 0",
        "path": "Friends & Family",
        "action": "Gets the call. Opens the Friends & Family guide.",
        "detail": "Finds which jail she's in using the inmate locator. Learns her booking number and that recorded calls should not discuss the case."
      },
      "step2": {
        "time": "Day 1",
        "path": "Friends & Family",
        "action": "Posts bail and contacts the public defender's office.",
        "detail": "Learns the difference between a bail bond and a cash payment. Asks the public defender about the arraignment date and what to bring."
      }
    },
    "inventory": {
      "title": "Full Site Directory",
      "subtitle": "Every page on OpenDefender, organized by what you need"
    },
    "collateralConsequences": "Collateral Consequences",
    "collateralConsequencesDesc": "Hidden consequences of a conviction beyond the sentence",
    "reputation": "Reputation & Background Checks",
    "reputationDesc": "Managing background check impacts after an arrest or conviction",
    "reentry": "Re-entry Resources",
    "reentryDesc": "ID restoration, housing, employment, and voting rights after incarceration",
    "rightToCounsel": "Right to an Attorney",
    "rightToCounselDesc": "When your right to counsel begins, how to invoke it, and the critical gap before arraignment.",
    "warrants": "Warrants & Your Rights",
    "warrantsDesc": "Search warrants, arrest warrants, and how to identify an ICE administrative document.",
    "housing": "Housing Support",
    "housingDesc": "Housing assistance for renters, homeowners facing mortgage hardship, and anyone dealing with housing instability.",
    "familyCare": "Family Care Support",
    "familyCareDesc": "Resources for caring for children and dependents while navigating the legal system.",
    "personalHealth": "Personal Health Support",
    "personalHealthDesc": "Managing health needs during your case, including medications, insurance, and medical appointments.",
    "immigrationGuidance": "Immigration Guidance",
    "immigrationGuidanceDesc": "Rights during ICE encounters, workplace raids, bond hearings, and immigration enforcement.",
    "privacyLabel": "Privacy First:",
    "privacyText": "We use a 6-hour session cookie and temporary in-memory case records. See the Privacy Policy.",
    "sections": {
      "getHelp": {
        "title": "Get Help",
        "description": "Start here if you need guidance on your situation",
        "caseGuidance": {
          "title": "Case Roadmap",
          "description": "Plain-language overview of what to expect based on your charges, state, and case stage."
        },
        "aiChat": {
          "title": "Case Support Chat",
          "description": "Ask legal questions and get plain-language answers from our AI assistant."
        },
        "immigrationRights": {
          "title": "Immigration Rights",
          "description": "Know your rights during ICE encounters and deportation proceedings."
        },
        "documentSummarizer": {
          "title": "Document Summarizer",
          "description": "Upload a legal document and get a plain-language summary."
        },
        "letterGenerator": {
          "title": "Letter Generator",
          "description": "Generate a personalized letter to your employer, landlord, or utility company for your specific situation."
        },
        "first24Hours": {
          "title": "Your First 24 Hours",
          "description": "Step-by-step guide from arrest through your first court appearance."
        }
      },
      "knowYourRights": {
        "title": "Know Your Rights",
        "description": "Understand your legal protections",
        "constitutionalRights": {
          "title": "Constitutional Rights",
          "description": "Miranda rights, rights during arrest, and in court."
        },
        "caseTimeline": {
          "title": "Interactive Case Timeline",
          "description": "Walk through the 7 stages of a criminal case from arrest to appeal."
        },
        "quickReference": {
          "title": "Quick-Reference Cards",
          "description": "Printable rights cards for police encounters and court appearances."
        },
        "criminalJusticeProcess": {
          "title": "Criminal Justice Process",
          "description": "Timeline from arrest through sentencing."
        },
        "searchSeizure": {
          "title": "Search & Seizure Rights",
          "description": "Fourth Amendment rights during police stops."
        },
        "friendsFamily": {
          "title": "Helping Friends & Family",
          "description": "Support someone who has been arrested."
        },
        "mockQA": {
          "title": "Mock Q&A Practice",
          "description": "Practice answering questions you might face in court proceedings."
        },
        "familyToolkit": {
          "title": "Friends & Family Toolkit",
          "description": "Practical tools and scripts for families supporting a loved one through the legal process."
        }
      },
      "findResources": {
        "title": "Find Resources",
        "description": "Connect with legal support services",
        "resourcesHub": {
          "title": "Resources Hub",
          "description": "Browse all legal resources, guides, and support services."
        },
        "publicDefenders": {
          "title": "Find Public Defenders",
          "description": "Search by ZIP code for free legal representation."
        },
        "legalAid": {
          "title": "Legal Aid Organizations",
          "description": "Free or low-cost legal services in your area."
        },
        "diversionPrograms": {
          "title": "Diversion Programs",
          "description": "Alternative sentencing options like drug courts."
        },
        "recordExpungement": {
          "title": "Record Expungement",
          "description": "Learn about sealing criminal records."
        },
        "recordClearanceScreener": {
          "title": "Record Clearance Screener",
          "description": "Check if you may qualify to seal or expunge your record."
        }
      },
      "lifeSupport": {
        "title": "Life Support Resources",
        "description": "Practical help for challenges that come with a criminal case",
        "supportHub": {
          "title": "Support Resources Hub",
          "description": "Browse all life support categories in one place."
        },
        "employment": {
          "title": "Employment Help",
          "description": "Job search support, resume help, and workplace rights."
        },
        "finances": {
          "title": "Financial Assistance",
          "description": "Emergency funds, budgeting help, and benefit programs."
        },
        "courtLogistics": {
          "title": "Court Logistics",
          "description": "What to expect, what to bring, and how to prepare for court."
        },
        "mentalHealth": {
          "title": "Mental Health & Treatment",
          "description": "Drug treatment, mental health counseling, crisis resources, and stress support."
        },
        "transportation": {
          "title": "Transportation Help",
          "description": "Getting to court, public transit info, and ride programs."
        },
        "childcare": {
          "title": "Childcare Resources",
          "description": "Finding childcare during court dates and legal appointments."
        },
        "pdIntakeForm": {
          "title": "Public Defender Intake Form",
          "description": "Prepare your personal, employment, and case details before your first PD meeting."
        },
        "courtDateGuide": {
          "title": "Court Date Guide",
          "description": "Confirm your hearing, set reminders, and know exactly what to bring."
        },
        "bailPreparation": {
          "title": "Bail Preparation Checklist",
          "description": "Documents and steps to prepare for your bail hearing."
        }
      },
      "reference": {
        "title": "Reference",
        "description": "Look up legal terms and locations",
        "legalGlossary": {
          "title": "Legal Glossary",
          "description": "Plain-language definitions of legal terms."
        },
        "courtLocator": {
          "title": "Find Your Court",
          "description": "Find court addresses and contact information."
        },
        "statuteLookup": {
          "title": "Statute Lookup",
          "description": "Search state and federal laws."
        },
        "documentLibrary": {
          "title": "Document Library",
          "description": "Legal forms, templates, and guides."
        },
        "howItWorks": {
          "title": "How It Works",
          "description": "See how OpenDefender's five paths fit together and where to start."
        },
        "dataSources": {
          "title": "Data Sources",
          "description": "Where our legal guidance comes from and how we verify it."
        }
      },
      "attorneyTools": {
        "title": "Attorney Tools",
        "description": "Resources for licensed attorneys representing clients",
        "attorneyPortal": {
          "title": "Attorney Portal",
          "description": "Verified attorney access to 28 document templates for criminal and immigration cases."
        },
        "courtRecords": {
          "title": "Court Records Search",
          "description": "Search federal court documents via PACER/RECAP."
        },
        "forAdvocates": {
          "title": "For Advocates",
          "description": "Tools for case workers, social workers, and legal advocates."
        },
        "mitigationBuilder": {
          "title": "Mitigation Builder",
          "description": "AI-assisted tool to help build a compelling mitigation narrative."
        },
        "intakeChecklist": {
          "title": "Intake Checklist",
          "description": "Structured intake questionnaire for advocates and case workers."
        }
      },
      "immigration": {
        "title": "Immigration",
        "description": "Rights and resources for immigrants and mixed-status families",
        "overview":         { "title": "Immigration Guidance",           "description": "Rights during ICE encounters, enforcement, and deportation proceedings." },
        "knowYourRights":   { "title": "Know Your Rights (Immigration)", "description": "Your rights regardless of citizenship or immigration status." },
        "findAttorney":     { "title": "Find an Immigration Lawyer",     "description": "Locate immigration legal representation near you." },
        "findDetained":     { "title": "Find a Detained Person",         "description": "Locate someone held in ICE or federal immigration custody." },
        "afterDeportation": { "title": "After Deportation",              "description": "Help for families separated by deportation on both sides of the border." },
        "workplaceRaids":   { "title": "Workplace Raids",                "description": "Your rights if ICE enters your workplace." },
        "raidsToolkit":     { "title": "Raids Toolkit",                  "description": "Know-your-rights cards and response guides for ICE raids." },
        "bondHearings":     { "title": "Bond Hearings",                  "description": "How immigration bond hearings work and how to prepare." },
        "dacaTps":          { "title": "DACA & TPS",                     "description": "Information on Deferred Action for Childhood Arrivals and Temporary Protected Status." },
        "familyPlanning":   { "title": "Family Planning",                "description": "Guidance for mixed-status families navigating immigration enforcement." }
      },
      "developersPartners": {
        "title": "Developers & Partners",
        "description": "Integration tools for organizations and developers",
        "apiDocs": {
          "title": "API Documentation",
          "description": "Public REST API v1 for accessing legal data, charges, and programs."
        },
        "widgets": {
          "title": "Embeddable Widgets",
          "description": "Add legal search and charge lookup to your own website."
        }
      }
    }
  },
  "resources": {
    "design": {
      "heading": "Find legal help. Start close to home.",
      "kind": "What kind of help are you looking for?",
      "zip": "ZIP code",
      "beforeTitle": "Find the right kind of support.",
      "beforeText": "Each office has its own service area and intake process. Contact the organization to confirm eligibility, the matters it handles, and availability.",
      "immigration": "Immigration concerns?",
      "tools": "Practical tools",
      "court": "Court Locator",
      "glossary": "Legal Glossary",
      "records": "Court Records",
      "diversion": "Diversion Programs",
      "recordRelief": "Record Expungement",
      "summarizer": "Document Summarizer"
    },
    "hero": {
      "title": "Legal Resources",
      "subtitle": "Tools and information to help you navigate the legal system",
      "nextStep": "Search for help by ZIP code"
    },
    "legalAid": {
      "title": "Legal Aid Organizations",
      "description": "Find nonprofit legal aid organizations that provide free or low-cost legal assistance in your community."
    },
    "publicDefender": {
      "title": "Find a Public Defender",
      "description": "Search for public defender offices in your area by zip code to find contact information and learn about the court-appointed counsel process."
    },
    "courtLocator": {
      "title": "Find Local Courts",
      "description": "Locate courts in your area, find addresses, phone numbers, and directions to courthouses."
    },
    "courtRecords": {
      "title": "Find Court Records",
      "description": "Access public court records, case information, and PACER resources for federal and state courts."
    },
    "glossary": {
      "title": "Legal Glossary",
      "description": "Understand legal terminology with our comprehensive glossary of terms commonly used in criminal proceedings."
    },
    "diversionPrograms": {
      "title": "Diversion Programs",
      "description": "Explore alternative sentencing programs that may help you avoid traditional prosecution and criminal records."
    },
    "expungement": {
      "title": "Record Expungement",
      "description": "Learn about clearing your criminal record, eligibility requirements, and the expungement process in your state."
    },
    "documentSummarizer": {
      "title": "Document Summarizer",
      "description": "Upload documents for temporary processing and AI-powered summaries. Document text is sent to Anthropic as disclosed."
    },
    "sections": {
      "legalHelp": {
        "title": "Find Legal Help",
        "description": "Free and low-cost legal representation near you"
      },
      "courts": {
        "title": "Courts & Records",
        "description": "Locate courthouses and search public court records"
      },
      "info": {
        "title": "Legal Information",
        "description": "Reference guides, glossary, and process explanations"
      },
      "tools": {
        "title": "Tools",
        "description": "AI-powered tools to help you understand your documents"
      }
    },
    "needHelp": {
      "title": "Need a Case Roadmap?",
      "description": "The Case Roadmap explains what to expect based on your charges, state, and case stage — in plain language.",
      "cta": "Get Case Roadmap"
    }
  },
  "afterDeportation": {
    "breadcrumb": "After Deportation",
    "heroTitle": "After Deportation: Help for Families",
    "heroTagline": "Practical steps for people on both sides",
    "heroSubtitle": "When a removal order is carried out, it typically separates a family into two different situations at once. This page has practical information for the person who was removed and for the family that remains in the US.",
    "sidebar": {
      "onThisPage": "On this page",
      "overview": "Overview",
      "ifDeported": "If You Were Deported",
      "first72": "First 72 hours",
      "grewUpInUs": "If you grew up here",
      "documents": "Getting documents",
      "money": "Receiving money",
      "familyInUs": "If Family Is in the US",
      "contact": "Staying in contact",
      "financial": "Emergency finances",
      "children": "Children & school",
      "legalNext": "Legal next steps",
      "organizations": "Organizations",
      "faq": "Common Questions",
      "quickLinks": "Quick links",
      "immigrationGuidance": "Immigration Guidance",
      "lifeFamily": "Life & Family",
      "findLawyer": "Find a Lawyer"
    },
    "overview": {
      "title": "Overview",
      "body": "This page covers the practical aftermath of removal, not the legal process itself. It applies regardless of how the removal happened. People dealing with this situation often face two simultaneous challenges: the removed person needs to orient in a new place, and the remaining family faces financial and logistical disruption."
    },
    "ifDeported": {
      "sectionTitle": "If You Were Deported",
      "first72": {
        "title": "First 72 Hours",
        "step1Title": "Find communication",
        "step1Body": "Libraries, churches, shelters, and migrant shelters (casas del migrante) typically offer free wifi. WhatsApp, Signal, and Google Voice work internationally over wifi at no cost.",
        "step2Title": "Contact the nearest US Embassy or Consulate",
        "step2Body": "They can help US citizen family members reach you and can connect you with repatriation resources if applicable.",
        "step3Title": "Contact a migrant shelter",
        "step3Body": "Casas del Migrante and similar shelters are present in most major Mexican and Central American cities. They typically offer emergency shelter, food, orientation, and help locating services. No immigration status is required to use them.",
        "step4Title": "Reach out to Al Otro Lado",
        "step4Body": "If you were removed to Mexico or Central America, Al Otro Lado has staff and legal support on both sides of the border. They specifically serve long-term US residents who were removed."
      },
      "grewUpInUs": {
        "title": "If You Grew Up in the US",
        "body": "Some people are removed to countries they lived in only briefly or not at all as adults. People in this situation typically face challenges including language barriers, lack of social networks, and unfamiliarity with local systems. Organizations like Al Otro Lado specifically work with long-term US residents who were removed and can help with orientation, language access, and connecting to local services. The US Embassy can sometimes refer to interpreter services."
      },
      "documents": {
        "title": "Getting Documents",
        "item1": "Your birth certificate from your country of birth is the foundational document for establishing identity in that country. The civil registry office (registro civil in Spanish-speaking countries) issues certified copies.",
        "item2": "If you have US-born children, their US birth certificates or passports establish that relationship and may be relevant to future processes.",
        "item3": "For Mexico: the Secretaria de Relaciones Exteriores (SRE) can help Mexican nationals obtain consular documentation even if they lack a birth certificate.",
        "note": "The exact documents needed vary by country. The local civil registry office or a migrant shelter can advise on the specific process."
      },
      "money": {
        "title": "Receiving Money from Family in the US",
        "item1": "Western Union, MoneyGram, and Remitly all offer international transfers with cash pickup at pharmacies, convenience stores, and banks in most countries.",
        "item2": "Wise (formerly TransferWise) typically has lower fees for regular transfers and deposits directly to a bank account.",
        "item3": "Cash pickup requires a government ID. Your birth certificate or any document with a photo and name is usually accepted to start.",
        "item4": "Cryptocurrencies and stablecoins (such as USDC or USDT) are used by some people in this situation for cross-border transfers, particularly where traditional services have limited reach. People considering this option typically review the terms of the platforms they use. Laws governing crypto transactions vary in both the US and the destination country, and those differences can affect how transfers are treated."
      }
    },
    "familyInUs": {
      "sectionTitle": "If Your Family Is in the US",
      "contact": {
        "title": "Staying in Contact",
        "item1": "WhatsApp and Signal are both free international messaging and calling apps that work over wifi. Signal uses end-to-end encryption, meaning messages and calls are readable only by the sender and recipient. If you do not have a number for the removed person yet, try having them contact you via wifi as soon as they reach a shelter or library.",
        "item2": "Al Otro Lado has a family reunification line specifically for cross-border contact after removal.",
        "item3": "The consulate of your family member's destination country in the US can sometimes assist with family tracing in the immediate aftermath of removal.",
        "item4": "Google Voice provides a free US phone number that can receive calls internationally over wifi. This is useful if the removed person does not have a local SIM yet."
      },
      "financial": {
        "title": "Emergency Financial Help",
        "item1": "211 (call or text): connects to local emergency financial assistance, food banks, rental help, and utility assistance. Available across the US.",
        "item2": "SNAP (food assistance): US citizen children in mixed-status families typically remain eligible for SNAP benefits even after a parent is deported. Eligibility is based on the child's status, not the parent's.",
        "item3": "Emergency rental assistance programs exist in most counties. Search through the National Low Income Housing Coalition (nlihc.org) or call 211.",
        "item4": "Local mutual aid networks and community foundations often maintain rapid-response funds for families in crisis. Searching your city name plus 'mutual aid' or 'immigrant community fund' often surfaces local options."
      },
      "children": {
        "title": "Children and School",
        "item1": "US-born children have the right to remain in the US and to continue attending public school. Schools are generally not permitted to ask about a student's or parent's immigration status.",
        "item2": "If a US-born child has no caregiver in the US after a parent's removal, the school counselor can connect the family to child welfare and support resources.",
        "item3": "Children who choose to join a deported parent abroad typically retain their US citizenship. They can return to the US at any time as US citizens.",
        "item4": "If a non-parent is caring for a US-born child after removal, a letter of guardianship or power of attorney from the parent is typically helpful for school enrollment and medical decisions. A local legal aid organization can help prepare these documents."
      },
      "legalNext": {
        "title": "Possible Next Legal Steps",
        "item1": "Some families explore legal options after removal. These can include motions to reopen, appeals, or hardship waivers. These processes typically have strict time deadlines.",
        "item2": "This page does not cover those processes. The Case Roadmap and Immigration Guidance pages on this site can help understand what those processes generally involve. An immigration attorney can advise on whether any apply to a specific situation.",
        "item3": "Immigration legal aid: use immigrationadvocates.org to find free or low-cost immigration attorneys by location."
      }
    },
    "organizations": {
      "title": "Organizations",
      "note": "This is not an exhaustive list. Local resources vary significantly by city and destination country. 211 and a local legal aid organization are typically the fastest starting points.",
      "alOtroLado": {
        "name": "Al Otro Lado",
        "description": "Legal services and support for deportees in Mexico and Central America; family reunification across the border"
      },
      "raices": {
        "name": "RAICES",
        "description": "Legal representation and family reunification services"
      },
      "nilc": {
        "name": "National Immigration Law Center (NILC)",
        "description": "Know-your-rights resources and policy guidance"
      },
      "clinic": {
        "name": "CLINIC (Catholic Legal Immigration Network)",
        "description": "Referrals to 370+ affiliated immigration legal service providers across the US"
      },
      "ian": {
        "name": "Immigration Advocates Network",
        "description": "Free search for immigration legal aid by location"
      },
      "twoEleven": {
        "name": "211",
        "description": "Local emergency financial assistance, food banks, housing help. Dial 211 or text your zip to 898-211"
      },
      "nlihc": {
        "name": "NLIHC (National Low Income Housing Coalition)",
        "description": "Emergency rental assistance locator by county"
      },
      "vera": {
        "name": "Vera Institute of Justice",
        "description": "Research and resources on immigration detention and deportation"
      }
    },
    "faq": {
      "title": "Common Questions",
      "q1": {
        "question": "Can my US-born children stay in the US after I am removed?",
        "answer": "US-born children are US citizens regardless of their parents' immigration status. They typically have the right to remain in the US, attend school, and access benefits they are eligible for. Children can also choose to accompany a removed parent to another country. They retain their US citizenship and can return to the US at any time as US citizens. In situations where no other caregiver is in the US, social service agencies can help identify options."
      },
      "q2": {
        "question": "Is there a waiting period before someone who was removed can legally return to the US?",
        "answer": "People who are formally removed typically face a bar to returning to the US without government permission. The length of that bar varies depending on the specific circumstances of the removal, prior immigration history, and other factors. It is commonly 10 years for a standard removal, though it can be shorter or longer. Entering the US without authorization after removal typically carries additional consequences. An immigration attorney can explain what applies to a specific situation."
      },
      "q3": {
        "question": "What happens to a bank account or property in the US after someone is deported?",
        "answer": "Deportation itself does not automatically close a US bank account or transfer ownership of property. People in this situation typically continue to have access to their accounts remotely. Many US banks allow international online banking and international transfers. Property (a car, belongings, a lease) typically requires someone in the US to manage it on the person's behalf. A power of attorney document, prepared with the help of a lawyer or legal aid organization, is commonly used to authorize a trusted person to handle those matters."
      },
      "q4": {
        "question": "Can the removed person still receive Social Security benefits they paid into?",
        "answer": "People who paid into Social Security while working in the US may have options for accessing those contributions depending on their specific situation. The Social Security Administration has agreements with some countries that affect how benefits are handled. The SSA website (ssa.gov) has information about international benefit agreements, and a legal aid organization can help understand what applies to a specific case."
      },
      "q5": {
        "question": "What if I was deported to a country where I do not speak the language or know anyone?",
        "answer": "This situation is more common than many people expect, particularly for people who came to the US as young children. Organizations like Al Otro Lado specifically work with long-term US residents who are removed to countries they have limited connection to. Migrant shelters (Casas del Migrante and similar) in Mexico and Central America regularly serve people in this situation and can provide orientation, language support referrals, and connection to local services. The US Embassy or Consulate in the destination country can also sometimes provide referrals to interpreter services."
      },
      "q6": {
        "question": "How can I get a copy of my removal order?",
        "answer": "Removal orders are typically issued by an immigration judge or, in some cases, by immigration enforcement directly. People who went through immigration court typically received paperwork at the time. A copy can be requested through the immigration court or through an attorney. The Executive Office for Immigration Review (EOIR) manages immigration court records. An immigration attorney or legal aid organization can help with obtaining documentation."
      },
      "q7": {
        "question": "Can a US citizen spouse or child petition for the removed person to return legally?",
        "answer": "A US citizen may petition for a spouse or, if the citizen is at least 21, a parent. An approved family petition does not itself grant a visa, permission to return, or a waiver of inadmissibility. A person abroad generally uses consular processing; adjustment of status is a different procedure for eligible people inside the US. Prior removal, unlawful presence, and other circumstances can create separate barriers. Permission to reapply after removal and any necessary waiver have distinct eligibility requirements; neither is automatic or available in every case. The available process and timing depend on the individual record."
      }
    }
  },
  "screener": {
    "review": {
      "sealing": "Automatic sealing may apply to this case",
      "acquittalResult": "New York courts identify acquittal on all charges as a favorable disposition under CPL 160.50. The clerk can help confirm how the final disposition is recorded and whether sealing has occurred.",
      "waitTitle": "The waiting period for a CPL 160.59 petition has not passed",
      "offense": "Which cannabis offense appears on the record?",
      "possession": "Possession",
      "sale": "Sale or distribution",
      "other": "Another offense",
      "pendingCheck": "The case is still open. Check the docket for a final disposition before evaluating relief that depends on dismissal or acquittal.",
      "closedCheck": "The disposition is relevant to nonconviction relief. The court order, exact charge and state rules determine which process applies.",
      "unknownResult": "We can’t determine from this screening whether your record qualifies.",
      "nyWait": "For sealing under CPL 160.59, the ten-year interval has not yet passed based on your answer. Other pathways have different rules.",
      "nyCheck": "Ten years alone does not establish eligibility. Check criminal history, excluded offenses and other conditions in the court guide.",
      "check": "The applicable pathway, waiting period and effect of supervision need to be checked against the state rules and your court records.",
      "dispositionCheck": "Check the exact offense and final disposition on the court record. An arrest or cannabis-related charge alone does not establish coverage.",
      "stateSource": "{{state}} court resources",
      "automaticSource": "State information about automatic record relief",
      "outcome": "How did this case end?",
      "nyTiming": "For New York’s CPL 160.59 petition, have ten years passed since your most recent conviction or release from incarceration, whichever was later?",
      "noTiming": "The starting event depends on the relief pathway. This screener has no verified waiting period for this record.",
      "unknown": "I’m not sure",
      "short": "Less than ten years",
      "long": "Ten years or more",
      "dismissed": "Dismissed or no charges filed",
      "acquitted": "Acquitted on every charge in this case",
      "pending": "Case still pending",
      "convicted": "Conviction"
    },
    "title": "Record Clearance Eligibility Screener",
    "subtitle": "Answer four questions to find out if your record may be eligible for expungement, sealing, or automatic clearance. This tool gives general information only. It is not legal advice.",
    "backToReputation": "Back to Reputation and Record Support",
    "stepIndicator": "Step {{current}} of {{total}}",
    "back": "Back",
    "next": "Next",
    "seeResult": "See My Result",
    "startOver": "Start Over",
    "step1": {
      "question": "What state are you in?",
      "hint": "Eligibility rules vary a lot by state. Pick the state where the record was created.",
      "placeholder": "Select a state..."
    },
    "step2": {
      "question": "What type of record do you want to clear?",
      "options": {
        "arrest": "Arrest that did not lead to a conviction (charge dropped, dismissed, or acquitted)",
        "misdemeanor": "Misdemeanor conviction",
        "felony": "Felony conviction",
        "marijuana": "Drug offense (marijuana or cannabis specifically)"
      }
    },
    "step3": {
      "question": "How long ago did this happen?",
      "hint": "Most states require a waiting period before you can apply.",
      "options": {
        "lt1": "Less than 1 year ago",
        "1to3": "1 to 3 years ago",
        "3to7": "3 to 7 years ago",
        "gt7": "More than 7 years ago"
      }
    },
    "step4": {
      "question": "Have you completed all parts of your sentence?",
      "hint": "This includes probation, parole, fines, and restitution.",
      "options": {
        "complete": "Yes, everything is complete",
        "fines": "Mostly complete, but some fines or fees are still outstanding",
        "probation": "No, I am still on probation or parole"
      }
    },
    "results": {
      "A": {
        "title": "Automatic clearance may apply",
        "message": "Based on your answers, your state may automatically clear this record without you filing anything. This means the government starts the process. Check the links below to confirm whether you qualify and whether the process has already started for your record."
      },
      "B": {
        "title": "Petition-based expungement may be available",
        "message": "Based on your answers, you may be eligible to petition for expungement or record sealing. A petition means you file paperwork with the court. Many legal aid organizations offer free help with this process."
      },
      "C": {
        "title": "You may need to wait longer",
        "message": "Based on your answers, you may not be eligible yet. Eligibility typically depends on completing your sentence and waiting the required time. Keep track of your eligibility date. When you are ready, free legal aid organizations can help."
      },
      "D": {
        "title": "Limited or no pathway exists",
        "message": "Expungement for this type of offense is limited in many states. Some states do not allow expungement of violent felonies at all. A legal aid organization can review your specific situation."
      }
    },
    "resources": {
      "title": "Helpful Links",
      "clearMyRecord": "Code for America: Clear My Record",
      "cleanSlate": "Clean Slate Initiative: State Tracker",
      "lawHelp": "LawHelp.org: Free Legal Aid by State"
    },
    "autoClearance": {
      "heading": "Automatic clearance in {{state}}",
      "legislationLabel": "Legislation:",
      "offenseTypesLabel": "Covers:",
      "waitingPeriodLabel": "Waiting period:",
      "linkLabel": "Learn more"
    },
    "stateInfo": {
      "heading": "About record clearing in {{state}}",
      "exclusionsLabel": "Commonly excluded offenses",
      "moreExclusions": "+{{count}} more",
      "sourcesLabel": "Legal sources",
      "noDataNote": "We don't yet have detailed state-specific rules for {{state}} in our database. The general guidance above still applies — a local legal aid organization can confirm the specifics for your record."
    },
    "disclaimer": "This screener provides general information only. It is not legal advice. Results depend on your specific record and state law. Contact a legal aid organization for a full review."
  },
  "pdIntakeForm": {
    "sectionIndex": "In this form · 7 sections",
    "badge": "Print-Ready Form",
    "title": "Public Defender Intake Form",
    "formTitle": "Public Defender Intake Form",
    "intro": "Print this form and bring it to your first meeting with your public defender. It helps your attorney understand your situation quickly. Fill it out by hand. Do not share it with anyone except your attorney.",
    "privacyNote": "Do not fill this form out on a shared or public computer. Fill it out on paper after printing.",
    "printButton": "Print This Form",
    "backToCourtLogistics": "Back to Court Logistics Support",
    "printIntro": "Fill this out by hand. Bring it to your first meeting with your public defender. Do not share it with anyone except your attorney.",
    "formFooter": "This form is not privileged unless reviewed with your attorney. Do not share it with anyone except your public defender.",
    "options": {
      "yes": "Yes",
      "no": "No",
      "preferNotSay": "Prefer not to say",
      "rent": "Renting",
      "own": "Own",
      "stayingWith": "Staying with family or friends",
      "shelter": "Shelter",
      "other": "Other",
      "stable": "Stable",
      "atRisk": "At risk",
      "noHousing": "Currently without housing",
      "completed": "Completed",
      "currentlyOn": "Currently on"
    },
    "sections": {
      "personal": {
        "title": "Personal Information",
        "fullName": "Full Legal Name",
        "preferredName": "Preferred Name (if different)",
        "dob": "Date of Birth",
        "address": "Current Address",
        "phone": "Phone Number (best way to reach you)",
        "email": "Email Address",
        "language": "Preferred Language"
      },
      "support": {
        "title": "Your Support System",
        "emergencyContact": "Emergency Contact Name",
        "emergencyPhone": "Emergency Contact Phone",
        "hasDependents": "Do you have children or dependents?",
        "howManyDependents": "If yes, how many?",
        "employed": "Are you currently employed?",
        "employerName": "Employer Name and Address (optional)",
        "employerAddress": "Employer City / State",
        "student": "Are you a student?",
        "veteran": "Are you a military veteran?"
      },
      "housing": {
        "title": "Housing",
        "situation": "Current housing situation",
        "stability": "How stable is your housing right now?"
      },
      "financial": {
        "title": "Financial Information",
        "monthlyIncome": "Approximate Monthly Income",
        "outstandingDebts": "Do you have outstanding debts or fines from prior cases?",
        "healthInsurance": "Do you have health insurance?",
        "insuranceType": "If yes, what type of insurance?"
      },
      "legalHistory": {
        "title": "Prior Legal History (General, Not Current Case)",
        "note": "This section asks about your general background, not the facts of your current case.",
        "everArrested": "Have you ever been arrested before?",
        "everConvicted": "Have you ever been convicted?",
        "probationParole": "Have you ever been on probation or parole?",
        "expunged": "Have you ever had a record expunged or sealed?"
      },
      "immigration": {
        "title": "Immigration (Optional, Check If Relevant)",
        "note": "You are not required to answer these questions. This information may be relevant to how your case is handled.",
        "usCitizen": "Are you a US citizen?",
        "concerns": "Do you have any immigration concerns related to your case?"
      },
      "additional": {
        "title": "Additional Information",
        "anythingElse": "Is there anything else your attorney should know about your background or situation?",
        "medications": "List any medications you are currently taking that your attorney should be aware of (for court appearances, detention, etc.):"
      }
    }
  },
  "bailPrep": {
    "design": {
      "start": "Start with the checklist",
      "choose": "Choose a letter",
      "copyManually": "Text selected. Use your device’s Copy command.",
      "checklist": "Bail Preparation Checklist"
    },
    "breadcrumb": "Bail Preparation",
    "heroTagline": "Pretrial Release Advocacy Toolkit",
    "heroTitle": "Prepare for Your Bail Hearing",
    "heroSubtitle": "The information you organize in the hours before a bail hearing can affect whether someone is released. This guide walks through what to gather and how to present it.",
    "sidebar": {
      "onThisPage": "On This Page",
      "quickLinks": "Quick Links",
      "overview": "Why This Matters",
      "whatJudgesConsider": "What Judges Weigh",
      "documentation": "What to Gather",
      "templates": "Letter Templates",
      "releaseTypes": "Types of Release",
      "bailHelp": "Bail Assistance",
      "printChecklist": "Print Checklist",
      "first24Hours": "First 24 Hours Guide",
      "courtLogistics": "Court Logistics",
      "friendsFamily": "Friends and Family Guide"
    },
    "overview": {
      "title": "Why This Matters",
      "body1": "Being held before trial has real consequences even before any verdict. People who cannot get out of jail before trial are more likely to lose their job, lose their housing, and face disruption to child custody. This is called pretrial detention, and it affects tens of thousands of people every year.",
      "body2": "A bail hearing often happens within 24 to 48 hours of arrest. Judges consider several factors when deciding whether to release someone and on what terms. Having organized information ready can make a difference in how those factors are presented.",
      "attorneyNote": "An attorney or public defender can make arguments at the bail hearing. If one is available, they should lead. This guide helps you support that process with organized information."
    },
    "whatJudgesConsider": {
      "title": "What Judges Typically Weigh",
      "factors": {
        "communityTies": {
          "title": "Community Ties",
          "body": "How long the person has lived in the area. Family members, children, and a stable address here all signal that the person has reasons to stay and reasons to return to court."
        },
        "employment": {
          "title": "Employment",
          "body": "Whether the person has a job, how long they have held it, and whether they are expected back. Courts often see stable employment as a sign of stability and ties to the community."
        },
        "housing": {
          "title": "Housing Stability",
          "body": "A stable, established address in the community. Owning a home or having a long-term lease is weighed positively."
        },
        "supportNetwork": {
          "title": "Support Network",
          "body": "Family members, friends, employers, or community members willing to appear at the hearing or vouch for the person. Their presence in the courtroom often carries weight."
        },
        "courtAppearances": {
          "title": "Prior Court Appearances",
          "body": "Whether the person has missed court dates in the past. A clean appearance record is one of the strongest factors in a judge's decision."
        },
        "chargesNature": {
          "title": "Nature of the Charges",
          "body": "The type and severity of the charges is part of the judge's assessment. This is something an attorney addresses. The factors above are where preparation by the defendant and family can help most."
        }
      }
    },
    "documentation": {
      "title": "What to Gather",
      "intro": "The following checklist covers the information courts typically review. Gathering as much of this as possible before the hearing helps an attorney present the strongest case for release.",
      "employment": {
        "title": "Employment",
        "items": [
          "Employer name and main phone number",
          "Supervisor name and direct contact number",
          "Job title and start date (how long employed)",
          "Whether the employer can confirm employment by phone if called",
          "An employer letter (see templates below)"
        ]
      },
      "housing": {
        "title": "Housing",
        "items": [
          "Current address and how long you have lived there",
          "Lease, mortgage statement, or utility bill showing the address",
          "Landlord name and phone number",
          "Names of family members who live at the same address"
        ]
      },
      "communityTies": {
        "title": "Community Ties",
        "items": [
          "How long the person has lived in this city or county",
          "Names and relationships of immediate family in the area",
          "Children's names, ages, and schools (if applicable)",
          "Any community organizations, religious community, or regular activities in the area"
        ]
      },
      "supportNetwork": {
        "title": "Support Network",
        "items": [
          "Names of people who can be present at the bail hearing (presence matters)",
          "Names of people willing to write a character reference",
          "Anyone willing to act as a cosigner or surety if a bond is set"
        ]
      }
    },
    "templates": {
      "title": "Letter Templates",
      "personalizeNote": "These are starting points. Personalize the details. A letter from someone who knows the person well, written in their own words, is more effective than a generic template.",
      "copyButton": "Copy",
      "copied": "Copied",
      "printButton": "Print",
      "printNote": "This is a starting point. Personalize the details before submitting to the court.",
      "employer": {
        "label": "Employer Support Letter",
        "body": "[Date]\n\nTo: The Court\nRe: [Employee Full Name]\n\nI am writing to confirm that [Employee Full Name] has been employed at [Company Name] since [Start Date] as a [Job Title]. [He/She/They] works [full-time / part-time] and is expected to return.\n\n[He/She/They] has been a reliable member of our team. We are prepared to continue [his/her/their] employment and support [his/her/their] return to work.\n\nPlease feel free to contact me at the number below with any questions.\n\nSincerely,\n[Your Name]\n[Title]\n[Company Name]\n[Phone Number]\n[Email Address]"
      },
      "character": {
        "label": "Character Reference Letter",
        "body": "[Date]\n\nTo: The Court\nRe: [Full Name of Defendant]\n\nMy name is [Your Name]. I have known [Full Name] for [number of years] as [relationship: neighbor, fellow congregant, family friend, etc.].\n\n[Full Name] has lived in this community for [X years]. [He/She/They] [describe ties: has children at X school / has been part of X organization / has been a stable part of this neighborhood].\n\nI believe [he/she/they] will appear for all scheduled court dates. [He/She/They] has family and responsibilities here that matter deeply.\n\nI can be reached at [phone number] if the court has any questions.\n\nRespectfully,\n[Your Name]\n[Address]\n[Phone Number]"
      },
      "family": {
        "label": "Family Support Statement (for a family member to present)",
        "body": "[Date]\n\nTo: The Court\nRe: [Full Name of Defendant]\n\nMy name is [Your Name]. I am the [relationship: spouse, parent, sibling, partner] of [Full Name].\n\n[Full Name] has lived in this area for [X years] and lives with [me / our family] at [address]. [He/She/They] is responsible for [describe family responsibilities: caring for our children / supporting the household].\n\nOur family will make sure [he/she/they] is at every court date. I am present in court today and am available to answer any questions.\n\nRespectfully,\n[Your Name]\n[Relationship to Defendant]\n[Address]\n[Phone Number]"
      }
    },
    "releaseTypes": {
      "title": "Types of Release",
      "types": {
        "ror": {
          "title": "Release on Own Recognizance (ROR)",
          "body": "The person is released without paying any money. They sign a promise to appear at all court dates. Judges grant ROR when they are satisfied the person has strong community ties and a history of appearing in court."
        },
        "unsecured": {
          "title": "Unsecured Bond",
          "body": "No money is paid upfront. If the person misses a court date, they owe the full bond amount. This functions like a signed promise backed by a financial obligation."
        },
        "cash": {
          "title": "Cash Bail",
          "body": "A specific dollar amount is deposited with the court. The money is held until the case ends and is returned if the person appeared at all hearings."
        },
        "bond": {
          "title": "Bail Bond (Surety Bond)",
          "body": "A licensed bail bondsman pays the full bail amount to the court. The person pays the bondsman a non-refundable fee, usually 10% of the total bail amount. The bondsman is responsible for ensuring the person appears."
        },
        "conditional": {
          "title": "Conditional Release",
          "body": "Released with specific requirements such as regular check-ins with a pretrial services officer, electronic monitoring, travel restrictions, or avoiding contact with specific people."
        }
      }
    },
    "bailHelp": {
      "title": "Bail Assistance",
      "resources": {
        "bailProject": {
          "name": "The Bail Project",
          "description": "Operates in 18 or more cities. Provides free bail funds and court reminders. Check bailproject.org for a local chapter."
        },
        "nationalBailFund": {
          "name": "National Bail Fund Network",
          "description": "Directory of local bail funds across the US. Search by location via the Community Justice Exchange bail fund directory."
        },
        "legalAid": {
          "name": "Legal Aid",
          "description": "Many legal aid organizations handle bail hearings for people who cannot afford an attorney. Use the Find Legal Aid page to find organizations near you."
        },
        "publicDefender": {
          "name": "Public Defender",
          "description": "Public defenders can make bail arguments at arraignment. Request one immediately if you do not have an attorney."
        }
      }
    },
    "printChecklist": {
      "title": "Print the Checklist",
      "intro": "Use this button to print the documentation checklist. Bring the printed copy to the bail hearing so nothing is forgotten.",
      "button": "Print Checklist",
      "disclaimer": "This checklist is general educational information, not legal advice, and is not privileged. It may be incomplete or outdated; verify important details with your lawyer and current official sources. opendefender.ai/disclaimers"
    }
  },
  "disclaimers": {
    "reader": {"contents": "On this page · {{count}} categories", "index": "Notice contents", "sources": "Data Sources"},
    "hero": {
      "title": "Legal Notice & Disclaimers",
      "subtitle": "Important information about using OpenDefender",
      "lastUpdated": "Last updated: August 2026"
    },
    "notLegalAdvice": {
      "title": "Not Legal Advice",
      "body": "OpenDefender provides general information and practical resources — it is not legal advice and does not establish an attorney-client relationship. Most of the platform covers practical support: understanding what is happening, knowing your rights, finding resources, and managing life disruptions that come with a legal case. For advice specific to your legal situation, consult a qualified attorney."
    },
    "aiDisclosure": {
      "title": "AI Technology Disclosure",
      "p1": "Features identified as AI-assisted use Anthropic's Claude Sonnet 4.6. They include Case Roadmap and chat guidance, mitigation narrative polishing, document summaries, and attorney document generation and summarization.",
      "p2": "The Case Roadmap includes a rules-based mode and can use that mode if AI is unavailable. In rules-based mode, no Roadmap input is sent to Anthropic. Most other AI-assisted features return an error if Anthropic is unavailable rather than silently substituting non-AI output.",
      "p3": "Static rights, support, screening, and resource pages do not generate their text with AI at request time. Their content draws from public legal sources and curated or sometimes synthesized datasets, and may still be incomplete, estimated, outdated, mistranslated, or wrong.",
      "p4": "Case, feedback and related consent records normally expire from server memory after about six hours or sooner on restart. We use temporary coded identifiers in a shared database to coordinate deletion across servers. These identifiers contain no case details. Some consent, audit and security metadata may stay in memory until the service restarts. Operational logs and provider records follow separate retention schedules.",
      "p5": "AI-generated text is not a substitute for advice from a licensed attorney and is not tailored to every fact. AI can omit information, make mistakes, or produce outdated citations. Verify important details, deadlines, and citations with an attorney and current official sources.",
      "p6_pre": "Before AI processing, we attempt to redact common identifiers such as names, phone numbers, addresses, and Social Security numbers. Automated redaction may miss sensitive details, so avoid submitting unnecessary personal information. See our",
      "p6_post": "for the full details on data handling."
    },
    "screeningTools": {
      "title": "Screening and Eligibility Tools",
      "p1": "The Record Clearance Eligibility Screener is a decision tree — it uses no AI and makes no server calls. It runs entirely in your browser. No data is transmitted or stored.",
      "p2": "The Collateral Consequences Screener is a yes/no questionnaire that flags life-area risks (housing, employment, immigration, custody, and more) based on your answers. It uses no AI and makes no server calls. Everything runs in your browser — no data leaves your device.",
      "p3": "The Public Defender Intake Checklist is an electronic intake form for attorneys and advocates. It runs entirely in your browser, makes no server calls, and generates a downloadable .docx file locally on your device. No data is transmitted or stored on our servers.",
      "p4": "The Mitigation Memo Builder's core form and local .docx export run in your browser. Its optional AI Polish feature sends populated fields through our server to Anthropic's Claude. OpenDefender does not write that request to a persistent memo database, but standard operational processing applies and Anthropic generally deletes API inputs and outputs within 30 days, with safety and legal exceptions.",
      "p5": "The Rap Sheet Error Identification Guide and FCRA rights information are informational only. They describe general processes and rights. Verify all dispute procedures and deadlines directly with the relevant agency — the FBI, your state criminal repository, or the background check company."
    },
    "publicApi": {
      "title": "Public API",
      "intro": "OpenDefender offers a free, read-only public API at /api/v1/ that lets third-party developers and legal aid organizations embed our legal reference data — charges, statutes, diversion programs, and glossary terms — into their own tools and websites.",
      "item1": "All API endpoints are read-only — no user data is submitted or collected through the API",
      "item2": "AI-powered guidance is not available through the public API — it requires direct use of the site",
      "item3": "Data returned through the API is general legal reference information — it is not legal advice and does not establish an attorney-client relationship",
      "item4": "Third parties who embed our data or widgets are responsible for including appropriate disclaimers in their own applications",
      "item5": "Rate limits apply (60 requests per minute per IP) to ensure fair access",
      "footer": "The same \"general information only\" limitation that applies on this site applies equally to any data accessed through the API. OpenDefender is not responsible for how third parties present or use data obtained through the public API."
    },
    "attorneyTools": {
      "title": "Attorney Tools",
      "intro": "Our document generation tools produce draft legal filings for use by licensed attorneys.",
      "item1": "All generated documents are drafts only — attorneys are solely responsible for reviewing and verifying accuracy before filing",
      "item2": "We do not collect or store bar credentials, and we do not verify bar membership",
      "item3": "Generated documents rely on jurisdiction-specific templates and third-party legal data that may contain errors or be outdated"
    },
    "aboutProject": {
      "title": "About This Project",
      "p1": "OpenDefender is a free resource for people navigating the U.S. criminal justice and immigration systems, and for the practical life disruptions those systems create. It provides general rights information, early advocacy guidance, and practical support resources covering housing, employment, finances, family, mental health, immigration, and record clearing. It is not a legal service and does not provide legal advice.",
      "p2": "You can share, adapt and build on these resources under the terms described in the licensing section below."
    },
    "noGuarantees": {
      "title": "No Guarantees",
      "body": "We do our best to provide accurate and helpful info, but sometimes there might be mistakes or outdated information. We can't promise everything here is perfect or up to date."
    },
    "updatesAvailability": {
      "title": "Updates and Availability",
      "body": "We try to keep OpenDefender working well, but it might not always be updated or available. Things can change without notice."
    },
    "limitationOfLiability": {
      "title": "Limitation of Liability",
      "body": "Use OpenDefender at your own risk, and we are not responsible if something doesn't go as expected, or for any other problems or losses you might have from using this site."
    },
    "immigrationGuidance": {
      "title": "Immigration Guidance",
      "intro": "Our immigration resources — including Know Your Rights materials, Red Cards, and program information — are for general informational purposes only.",
      "item1": "Immigration law changes frequently and our information may not reflect the latest policies",
      "item2": "These materials are not legal advice and are not a substitute for consulting with a qualified immigration attorney"
    },
    "multilingualContent": {
      "title": "Translations & Multilingual Content",
      "intro": "We provide content in English, Spanish, and Simplified Chinese to make information and resources more accessible.",
      "item1": "Translations may not capture the precise legal meaning of every term — the English version is authoritative",
      "item2": "If you need legal guidance in a language other than English, we recommend consulting a bilingual attorney"
    },
    "documentSummarizer": {
      "title": "Document Summarizer",
      "intro": "Our Document Summarizer uses AI to create condensed summaries of legal documents you upload.",
      "item1": "Summaries are AI-generated and may omit important details — they are not a substitute for reading the full document",
      "item2": "Always review the original document with your attorney before making any decisions based on a summary"
    },
    "courtRecords": {
      "title": "Court Records & Case Law",
      "intro": "We retrieve court records and case law from third-party sources including CourtListener, the RECAP Archive, and PACER.",
      "item1": "Records from these sources may be incomplete, delayed, or contain errors",
      "item2": "Always verify court records directly with the relevant court clerk's office for official information"
    },
    "legalDataSources": {
      "title": "Legal Data Sources",
      "intro": "Statute citations, case law, and ordinance references on this platform draw from several authoritative sources.",
      "openlaws": "Live statute text across 50 states, D.C., Puerto Rico, and Federal law.",
      "govinfo": "Federal criminal statutes (Title 18 U.S.C.) from the U.S. Government Publishing Office.",
      "courtlistener": "Federal and state case law and court documents from the Free Law Project.",
      "locusDesc": "Municipal and county ordinance text used for local-ordinance charges (loitering, trespass, disorderly conduct, and similar offenses commonly prosecuted under city or county code). Citation:",
      "locusDataset": "Dataset",
      "locusLicensed": "Licensed under",
      "bjs": "National crime statistics used for outcome data.",
      "legiscan": "Bill tracking for monitoring statute changes.",
      "footer": "Statute and ordinance text may be outdated. Always verify citations directly with the official source before relying on them for legal decisions."
    },
    "thirdPartyTools": {
      "title": "About Third-Party Tools",
      "bodyPre": "Some parts of the platform use other companies' services to work properly. You can learn about those and their privacy policies in our",
      "bodyLink": "Privacy Policy",
      "bodyPost": "page."
    },
    "openSourceLicensing": {
      "title": "Open Source Licensing",
      "intro": "OpenDefender uses a dual-license structure to maximize both code reuse and access to justice:",
      "codeLicenseLabel": "Code (MIT License):",
      "codeLicenseBody": "You can use, change and share OpenDefender’s own code. Include the copyright and permission notices in all copies or substantial portions of the software.",
      "contentLicenseLabel": "Content (CC0 Public Domain):",
      "contentLicenseBody": "Under CC0, we dedicate to the public domain all rights in non-code content that we have the authority to release. Third-party rights and license terms still apply, including to material we quote, translate or adapt. LOCUS-v1 ordinance data is licensed under CC BY-NC 4.0 for noncommercial use with attribution. See the credits in",
      "creditEnd": ".",
      "githubPre": "The public repository is available",
      "githubLink": "on GitHub",
      "githubPost": "."
    },
    "trademark": {
      "title": "Trademark Notice",
      "body": "CC0 excludes the OpenDefender name and logo. Please avoid using these marks in a way that suggests official affiliation or endorsement."
    },
    "noEndorsement": {
      "title": "No Endorsement",
      "body": "Using or sharing OpenDefender's content or code does not mean we endorse your project, organization, or legal position. Please don't suggest or imply that OpenDefender backs anything you're doing."
    },
    "acknowledgement": {
      "label": "Acknowledgement of Disclosures:",
      "body": "By using this site, you acknowledge these disclaimers and understand the open source nature and limits of the platform."
    }
  },
  "courtDateGuide": {
    "design": {
      "heading": "Keep track of",
      "accent": "your court date.",
      "navigation": "Guide sections",
      "confirm": "Confirm the details",
      "reminders": "Set reminders",
      "transport": "Arrange transportation",
      "day": "Review your checklist",
      "missed": "Already missed a court date?",
      "week": "One week before",
      "days": "Two days before",
      "morning": "That morning"
    },
    "badge": "Practical Guide",
    "title": "Court Date Guide: How to Track and Not Miss Your Court Date",
    "subtitle": "Missing a court date typically results in a bench warrant. This guide covers how to confirm your date, set reminders, find transportation, and what to do if you have already missed a date.",
    "backToCourtLogistics": "Back to Court Logistics Support",
    "relatedTitle": "Related Resources",
    "relatedLinks": {
      "courtLogistics": "Court Logistics Support",
      "transportation": "Transportation Help",
      "intakeForm": "Public Defender Intake Form"
    },
    "sections": {
      "whyMatters": {
        "title": "Why This Matters",
        "body": "Research shows that missing court dates is often a logistics problem, not an intentional choice. Transportation barriers, work schedules, childcare, and simple forgetfulness are common reasons people miss court. Simple, repeated reminders can make a big difference. Courts generally do not distinguish between a missed date that was intentional and one that was accidental.",
        "warrantNote": "A missed court date typically results in a bench warrant being issued for your arrest. Acting quickly, with your attorney, is almost always better than waiting."
      },
      "confirmWriting": {
        "title": "Confirm Your Court Date in Writing",
        "intro": "Do not rely on memory alone. Get your court date confirmed in writing through as many of these steps as possible.",
        "step1": "Ask your attorney or public defender for a written copy of all scheduled dates.",
        "step2": "Request a copy of the court's case calendar from the clerk's office at the courthouse.",
        "step3": "Check your state's online court portal. Most states have a public case lookup system. Search for your state name plus 'court case lookup' to find it.",
        "step4": "Write the date, time, courtroom, and judge's name on paper and keep it somewhere safe.",
        "saveTitle": "Save These Details",
        "saveItems": {
          "caseNumber": "Your full case number",
          "courtroom": "Courtroom number or location",
          "judgeName": "Judge's name",
          "time": "Date and exact time"
        }
      },
      "reminders": {
        "title": "Set Up Redundant Reminders",
        "intro": "One reminder is not enough. Use multiple systems so that if one fails, others will catch it.",
        "tip1": "Set phone calendar reminders for one week before, two days before, and the morning of your court date.",
        "tip2": "Ask a trusted person in your life to remind you as the date gets close.",
        "tip3": "Write the date on a physical calendar or paper you see every day.",
        "tip4": "If you have a probation or parole officer, they may also send reminders. Ask them directly."
      },
      "thirdParty": {
        "title": "Third-Party Reminder Services",
        "bailProject": {
          "name": "The Bail Project (bailproject.org)",
          "description": "The Bail Project operates in 18 or more cities and provides court date reminders and transportation assistance to clients. Check their site for local chapters near you."
        },
        "courtPortals": {
          "name": "State Court Reminder Programs",
          "description": "Many state court systems have opt-in text reminder programs through their case management portals. Search your state name plus 'court case lookup' to find your state's portal and check for a reminder sign-up option."
        },
        "pdOffice": {
          "name": "Your Public Defender's Office",
          "description": "Ask at your first meeting whether the office sends appointment reminders. Many public defender offices do send reminders by phone, text, or letter."
        }
      },
      "transportation": {
        "title": "If You Need Transportation",
        "bailProject": "The Bail Project also provides free rides to court for clients in cities where they operate.",
        "twoEleven": "Call 2-1-1 or text your zip code to 898-211 to find local transportation assistance programs.",
        "pdOffice": "Ask your public defender about court bus programs. Some counties provide free transportation to the courthouse on hearing days."
      },
      "missed": {
        "title": "What To Do If You Have Already Missed a Date",
        "warning": "A bench warrant is typically issued when someone misses a court date. Do not ignore it. Contact your attorney right away.",
        "step1": "Contact your attorney immediately. Do not wait to see if anything happens.",
        "step2": "In many situations, an attorney can file a motion to recall the warrant and reschedule your court date.",
        "step3": "Turning yourself in voluntarily with your attorney typically results in better outcomes than being arrested on the warrant later.",
        "step4": "Gather any documents that explain why you missed the date, such as a medical record or work schedule. Your attorney may be able to use this.",
        "disclaimer": "Outcomes vary widely by jurisdiction and by judge. This is general information. Contact a legal aid organization or your attorney for guidance on your specific situation."
      },
      "dayOf": {
        "title": "On the Day of Court",
        "intro": "Preparation makes a difference. Here is a checklist for the day of your court appearance.",
        "item1": "Arrive at least 30 minutes early. Courthouse security lines can be slow.",
        "item2": "Bring your photo ID.",
        "item3": "Bring any paperwork you have received about your case.",
        "item4": "Dress appropriately. Business casual or better is recommended.",
        "item5": "Turn your phone to silent before entering the courtroom.",
        "item6": "Tell your attorney about any changes in your situation since your last meeting."
      }
    }
  },
  "warrants": {
    "hero": {
      "title": "Warrants & Your Rights",
      "subtitle": "What officers need to enter your home, search your belongings, or arrest you — and what you can do whether they have one or not"
    },
    "breadcrumb": {
      "home": "Home",
      "knowYourRights": "Know Your Rights",
      "current": "Warrants & Your Rights"
    },
    "sidebar": {
      "onThisPage": "On this page",
      "related": "Related"
    },
    "ifNowBadge": "If this is now",
    "sections": {
      "atTheDoor": { "label": "Officers at Your Door", "shortLabel": "At Your Door" },
      "whatIsWarrant": { "label": "What Is a Warrant?", "shortLabel": "What Is a Warrant?" },
      "searchWarrants": { "label": "Search Warrants", "shortLabel": "Search Warrants" },
      "arrestWarrants": { "label": "Arrest Warrants", "shortLabel": "Arrest Warrants" },
      "noWarrantNeeded": { "label": "When No Warrant Is Needed", "shortLabel": "No Warrant Needed" },
      "iceWarrants": { "label": "ICE vs. Court Warrants", "shortLabel": "ICE Warrants" },
      "documentedConcerns": { "label": "Documented Concerns", "shortLabel": "Documented Concerns" },
      "whatToDo": { "label": "What to Do", "shortLabel": "What to Do" }
    },
    "quickLinks": {
      "iceEncounter": "ICE Encounter Rights",
      "raidsToolkit": "Raids Preparedness Toolkit",
      "first24Hours": "First 24 Hours After Arrest",
      "rightToCounsel": "Right to an Attorney",
      "searchSeizure": "Search & Seizure Rights"
    },
    "atTheDoor": {
      "alertBold": "You do not have to open the door.",
      "alertRest": "Speak through it, and ask to see any warrant before doing anything else.",
      "steps": [
        "Opening the door can be treated as consent to entry. You can speak through the door or a window.",
        "Ask: \"Do you have a warrant?\" You have the right to ask this.",
        "If they say yes: you can view it without opening the door — for example, by asking them to slide it under. Read it before anything else happens.",
        "Check the document: look for a judge's signature and your address. If it is signed by an immigration officer rather than a judge, it does not authorize entry into your home without your consent.",
        "If it is a valid judicial warrant: officers may enter. If you want to invoke your right to remain silent, say so clearly — for example: \"I am invoking my right to remain silent.\" Contact your attorney as soon as possible. Physically resisting entry, even if unlawful, creates additional criminal exposure.",
        "If there is no judicial warrant: you do not have to let them in. If you want to make your position clear, you can say calmly through the door: \"I do not consent to entry.\"",
        "After the encounter: write down officer names, badge numbers, what was said, and what documents you saw."
      ],
      "seeFullGuidePrefix": "See the",
      "seeFullGuideLink": "full What to Do guide",
      "seeFullGuideSuffix": "below for other situations, including street stops and arrest warrants."
    },
    "whatIsWarrant": {
      "intro1": "A warrant is a legal document signed by a judge that gives officers permission to do one specific thing: search a specific place, or arrest a specific person. Without a warrant, officers generally cannot enter your home or take you into custody unless you give permission or a legal exception applies.",
      "intro2": "Not every document an officer carries is the same. A document signed by an immigration agency supervisor is very different from one signed by a federal judge. The difference matters, and it is explained in detail in the ICE section below.",
      "table": {
        "headerType": "Type",
        "headerWhoSigns": "Who signs it",
        "headerWhatItAllows": "What it allows",
        "searchWarrant": { "type": "Search warrant", "whoSigns": "Judge or magistrate", "whatItAllows": "Enter and search a specific place for specific items" },
        "arrestWarrant": { "type": "Arrest warrant", "whoSigns": "Judge or magistrate", "whatItAllows": "Arrest a specific named person" },
        "iceAdmin": {
          "type": "ICE administrative warrant",
          "whoSigns": "ICE officer (not a court)",
          "whatItAllowsPre": "Administrative arrest. Does",
          "whatItAllowsBold": "not",
          "whatItAllowsPost": "authorize entry into a home without consent"
        },
        "iceJudicial": { "type": "ICE judicial warrant", "whoSigns": "Federal judge or magistrate", "whatItAllows": "Entry into a home for immigration enforcement" }
      }
    },
    "searchWarrants": {
      "requirementsTitle": "What a valid search warrant must include",
      "requirements": [
        "A signature from a judge or magistrate, not a supervisor or agency head",
        "The specific address to be searched, not just a general area or building",
        "A description of what officers are looking for, not a blank permission to search everything",
        "A current date; warrants can be challenged if they are old or stale"
      ],
      "canDoTitle": "What officers can do with one",
      "canDo": [
        "Enter the named location",
        "Search the areas described in the warrant",
        "Seize items listed in the warrant",
        "Also seize contraband visible in plain view while legally present"
      ],
      "cannotDoTitle": "What they cannot do",
      "cannotDo": [
        "Search rooms or areas not named in the warrant",
        "Search for items not described in the warrant",
        "Use one address's warrant to search a different address",
        "Expand the search beyond what the warrant specifies"
      ],
      "checkingBold": "Checking a warrant at the door:",
      "checkingRest": "You have the right to read any warrant before anything else happens. You can ask officers to slide it under the door. Look for: a judge's signature, your specific address, and a description of what they're looking for. You are not required to help officers search, and physically interfering with a search carries legal consequences."
    },
    "arrestWarrants": {
      "p1Pre": "An arrest warrant gives officers the legal right to arrest the named person. It does",
      "p1Bold": "not",
      "p1Post": "give them the right to search your home.",
      "p2": "If officers say they have an arrest warrant for someone else and want to come inside, you do not have to let them in unless they also have a search warrant for your specific address.",
      "p3": "If the arrest warrant names you: you will be taken into custody. Do not resist physically. Once arrested, your right to remain silent and your right to an attorney still apply from that moment forward. Say clearly that you are invoking both.",
      "relatedBold": "Related:",
      "relatedPre": "To understand what happens next after an arrest, see the",
      "relatedLink1": "First 24 Hours guide",
      "relatedMid": "and the",
      "relatedLink2": "Right to an Attorney guide"
    },
    "noWarrantNeeded": {
      "intro": "Courts have approved certain situations where officers can act without a warrant. These exceptions are real and legal, but they have limits, and officers sometimes claim them more broadly than courts have approved.",
      "outro": "Knowing these exceptions matters: if officers claim one, you can clearly state that you do not consent. You may not be able to stop the search in the moment, but your objection on record gives your attorney something to work with."
    },
    "exceptions": {
      "limitLabel": "The limit:",
      "tapNext": "Tap to see the next exception →",
      "items": [
        {
          "title": "Your consent",
          "description": "You gave officers permission to search or to enter. This is the most common way officers get around the warrant requirement.",
          "limit": "You have the right to refuse. Saying 'I do not consent' is legal and cannot be held against you. Consent obtained through pressure or deception may be challenged in court."
        },
        {
          "title": "Emergency (exigent circumstances)",
          "description": "Officers face a real emergency: someone is in danger, a suspect is fleeing, or evidence is about to be destroyed.",
          "limit": "The emergency must be genuine and urgent, not invented after the fact. Courts look carefully at whether a real emergency existed."
        },
        {
          "title": "Plain view",
          "description": "Officers are already legally present and can see contraband without searching for it.",
          "limit": "Officers must already be lawfully present. They cannot trespass to get a 'plain view' of something."
        },
        {
          "title": "Search during a lawful arrest",
          "description": "When officers make a valid arrest, they can search the person and the area immediately around them for weapons or evidence.",
          "limit": "This does not extend to the whole house or vehicle. It covers the person and what's within arm's reach."
        },
        {
          "title": "Vehicle searches",
          "description": "Cars have less privacy protection than homes under the law. Officers with probable cause can search a vehicle without a warrant.",
          "limit": "They still need a real reason. A hunch is not enough. The search must relate to that reason."
        },
        {
          "title": "Brief investigative stop (Terry stop)",
          "description": "Officers with reasonable suspicion may briefly stop and question you, and may pat you down for weapons.",
          "limit": "A pat-down is for weapons only, not a full search. 'Reasonable suspicion' must be based on specific facts, not a general feeling."
        }
      ]
    },
    "iceWarrants": {
      "intro": "This distinction is critical for anyone who may have contact with immigration enforcement.",
      "criticalBold": "An ICE administrative warrant is not a court order.",
      "criticalRest": "It does not give officers the legal right to enter your home without your consent.",
      "adminCard": {
        "badge": "Administrative Warrant",
        "title": "Form I-200 or I-205",
        "point1": "Signed by an ICE officer, not a court",
        "point2": "Does not authorize entry into a home without consent",
        "point3": "This is the document ICE most commonly carries",
        "howToIdentifyLabel": "How to identify it:",
        "howToIdentifyText": "The top reads \"U.S. Department of Homeland Security\" and is signed by a \"Deportation Officer\" or \"Immigration Enforcement Agent,\" not a judge."
      },
      "judicialCard": {
        "badge": "Judicial Warrant",
        "title": "Issued by a Federal Court",
        "point1": "Signed by a U.S. District Court judge or magistrate",
        "point2": "Does authorize entry into a home",
        "point3": "Much rarer in immigration enforcement",
        "howToIdentifyLabel": "How to identify it:",
        "howToIdentifyText": "The document will be on federal court letterhead and signed by a judge, referencing a specific federal court (e.g., \"United States District Court for the __ District\")."
      },
      "rightsApply": {
        "title": "Your rights apply regardless of immigration status",
        "p1": "The Fourth Amendment protects all people in the United States from unlawful searches and seizures, not just citizens. Your right to refuse warrantless entry into your home applies whether you are a citizen, a permanent resident, an undocumented person, or a visitor.",
        "p2": "You also have the right to remain silent. You are not required to answer questions about your immigration status, your country of origin, or how you entered the country."
      },
      "resourcesPre": "For ICE encounter scripts, scenario guides, and printable red cards, see the",
      "resourcesLink1": "Immigration Know Your Rights",
      "resourcesMid": "page and the",
      "resourcesLink2": "Raids Preparedness Toolkit"
    },
    "documentedConcerns": {
      "intro": "Courts, legal organizations, and government oversight bodies have documented situations where enforcement practices did not follow standard warrant requirements. This section describes what has been found — not to suggest that every officer behaves this way, but so you know what to watch for and how to respond if it happens to you.",
      "items": [
        {
          "title": "Administrative warrants used to enter homes",
          "body": "Multiple federal courts have ruled that an ICE administrative warrant (Form I-200 or I-205) does not satisfy the Fourth Amendment's requirement for a judicial warrant to enter a home. The ACLU and National Immigration Law Center have documented cases where officers entered homes presenting only administrative documents, without consent and without a court-issued warrant."
        },
        {
          "title": "Consent obtained under pressure",
          "body": "Courts have recognized that consent may not be truly voluntary when it is obtained under coercion, fear, or when residents do not understand they have the right to refuse. The Vera Institute of Justice and ACLU have documented patterns of officers obtaining \"consent\" from people who did not know they could say no, including situations where officers were already positioned at all exits of a home or building before asking."
        },
        {
          "title": "Knock-and-announce requirements",
          "body": "Even when officers have a valid judicial warrant, they are generally required to knock, announce their presence, and give occupants a brief moment to respond before forcing entry (18 U.S.C. § 3109 for federal officers; state law equivalents vary). Legal organization reports and lawsuits have documented instances in both criminal and immigration enforcement where this requirement was not followed."
        },
        {
          "title": "The 100-mile border zone",
          "body": "U.S. Customs and Border Protection (CBP) has broader legal authority within 100 miles of any U.S. border or coastline — an area that includes most of the country's largest cities, including New York, Los Angeles, Chicago, Houston, and Miami. Within this zone, CBP can stop people at fixed checkpoints and question them about citizenship without the same warrant requirements that apply elsewhere. The ACLU has published extensive documentation of stops and searches that residents report went beyond what the law allows."
        },
        {
          "title": "Expedited removal",
          "body": "Federal immigration law allows for expedited removal (deportation without a court hearing) for people who cannot show they have been continuously present in the United States for at least two years. This process operates outside the normal judicial warrant framework. The scope of who is subject to expedited removal has changed through policy shifts over time. Consult an immigration attorney to understand the current rules."
        }
      ],
      "violatedBold": "If you believe your rights were violated:",
      "violatedRest": "Document everything: who was there, what was said, what documents were shown. Tell your attorney as soon as possible. A warrantless or non-consensual home entry may be grounds to suppress evidence or bring other legal challenges. The ACLU and NILC also have resources for people who want to report rights violations."
    },
    "divider": {
      "nowWhat": "Now, what you can do"
    },
    "whatToDo": {
      "intro": "The following describes how these rights work in practice and what you are legally able to do in each situation.",
      "atHome": {
        "title": "If officers come to your home",
        "steps": [
          "Opening the door can be treated as consent to entry. Speak through the door or a window.",
          "Ask: \"Do you have a warrant?\"",
          "You can view the warrant without opening the door — for example, by asking them to slide it under. Look for a judge's signature and your address.",
          "If it is a valid judicial warrant: they may enter. Stay calm. If you want to invoke your right to remain silent, say so clearly and call your attorney as soon as possible.",
          "If there is no judicial warrant, or officers have an ICE administrative form only: you do not have to let them in. You can say: \"I do not consent to entry.\"",
          "Physically resisting entry, even when entry is unlawful, creates additional criminal exposure. Contest unlawful entry in court afterward. Your stated non-consent is part of the record.",
          "Write down everything as soon as it is safe: names, badge numbers, what was said, and what documents you saw."
        ]
      },
      "onStreet": {
        "title": "If you are stopped on the street",
        "steps": [
          "Ask: \"Am I free to go?\" If the answer is yes, you may leave.",
          "If no: you are being detained. Stay calm. Running can result in additional charges.",
          "If you want to invoke your right to remain silent, say so clearly: \"I am invoking my right to remain silent.\"",
          "Officers may pat you down for weapons during a lawful stop. This is not a full search. You can state: 'I do not consent to a search.' Your objection is part of the record even if officers proceed.",
          "You are not required to answer questions about where you are going, where you have been, or your immigration status."
        ]
      },
      "arrestWarrant": {
        "title": "If officers have an arrest warrant for you",
        "steps": [
          "Physically resisting arrest creates additional criminal exposure and physical danger.",
          "If you want to invoke your rights, say so clearly: \"I am invoking my right to remain silent and my right to an attorney.\"",
          "You are not required to answer questions beyond your name. If you want to invoke this protection, you can say: 'I will not answer questions without a lawyer present.'",
          "Contact your attorney as soon as you are allowed to make a phone call."
        ]
      },
      "alwaysBold": "Always, in every situation:",
      "alwaysRest": "Write down what happened as soon as it is safe to do so: officer names, badge numbers, what they said, what documents they showed, and any witnesses. Your memory will fade. A written account is something your attorney can use."
    },
    "relatedGuides": {
      "title": "Related Guides",
      "searchSeizure": "Search & Seizure Rights",
      "rightToCounsel": "Right to an Attorney",
      "knowYourRights": "Know Your Rights",
      "iceEncounter": "ICE Encounter Rights",
      "raidsToolkit": "Raids Preparedness Toolkit",
      "first24": "Your First 24 Hours"
    },
    "disclaimer": "This page provides general legal information, not legal advice. Warrant law is highly fact-specific and varies by jurisdiction. If you believe your rights were violated, consult a licensed criminal defense or immigration attorney about your specific situation."
  },
  "letterGenerator": {
    "hero": {
      "badge": "Letter Generator"
    },
    "privacyNotice": {
      "bold": "Nothing you enter here is saved.",
      "rest": "Your answers are used once to generate a letter, then discarded. We never store your name, case details, or the content of your letter."
    },
    "select": {
      "title": "What kind of letter do you need?",
      "templatesPre": "Looking for a ready-made template instead? Copyable template letters are available on the",
      "templatesHousingLink": "housing",
      "templatesMid": "and",
      "templatesEmploymentLink": "employment",
      "templatesPost": "pages."
    },
    "back": "Back",
    "optionalTag": "(optional)",
    "selectPlaceholder": "Select an option...",
    "generateButton": "Generate my letter",
    "writingLetter": "Writing your letter...",
    "genericError": "Something went wrong generating your letter. Please try again.",
    "captchaRequiredError": "Please complete the verification below before generating your letter.",
    "disclosureAlert": "This letter intentionally discloses a criminal record to an employer. Only use it if you have decided you want to share this information.",
    "generalNoteBold": "Note:",
    "generalNoteRest": "These letters use general, professional language and do not disclose specific case details unless you choose to add them.",
    "employerHandbookBold": "Check your employee handbook first.",
    "employerHandbookRest": "Some employers require advance notice or specific documentation for time off. Review your company's policy before sending this letter.",
    "result": {
      "title": "Your draft letter",
      "writeAnother": "Write another",
      "subjectLabel": "Subject:",
      "copyButton": "Copy letter",
      "copiedButton": "Copied",
      "printButton": "Print",
      "printTitle": "Letter",
      "printNote": "Replace any [bracketed] text with your own details before sending. This letter was generated as a general-purpose draft and does not constitute legal advice.",
      "beforeYouSend": "Before you send",
      "disclaimer": "This letter is a general-purpose draft, not legal advice. Review it carefully and edit anything that doesn't apply to your situation before sending."
    },
    "privacyFooter": {
      "bold": "Privacy first.",
      "rest": "This tool does not store your answers or generated letters."
    },
    "types": {
      "employerCourtDates": {
        "title": "Request time off for court",
        "description": "Ask your employer for time off to attend court dates, without over-explaining the details.",
        "fields": {
          "frequency": {
            "label": "How often will you need time off?",
            "options": [
              "Just one date",
              "A few dates over the next few months",
              "Regularly, on an ongoing basis",
              "I'm not sure yet"
            ]
          },
          "whoseCase": {
            "label": "Whose legal matter is this?",
            "options": [
              "My own case",
              "A family member's case"
            ]
          },
          "documentation": {
            "label": "Can you provide court documentation if your employer asks?",
            "options": [
              "Yes, I have a court notice or summons",
              "I can request one",
              "No, I'd rather not share documentation"
            ]
          },
          "additionalContext": {
            "label": "Anything else you'd like the letter to address?",
            "placeholder": "Optional — e.g. a preferred way to make up missed hours"
          }
        }
      },
      "employerExplainAbsence": {
        "title": "Explain an absence to your employer",
        "description": "Explain a recent or upcoming absence related to a legal matter, briefly and professionally.",
        "fields": {
          "duration": {
            "label": "How long were (or will) you be out?",
            "options": [
              "Less than a day",
              "One to two days",
              "Several days",
              "More than a week"
            ]
          },
          "reasonToShare": {
            "label": "What would you like to tell your employer about the reason?",
            "options": [
              "A legal or court matter",
              "A family emergency related to a legal matter",
              "A personal matter I'd rather keep general",
              "I'll let the letter stay vague"
            ]
          },
          "currentStatus": {
            "label": "What is the current status of the matter?",
            "options": [
              "Resolved",
              "Ongoing",
              "Upcoming",
              "I'd rather not specify"
            ]
          },
          "additionalContext": {
            "label": "Anything else you'd like the letter to address?",
            "placeholder": "Optional — e.g. when you expect to return"
          }
        }
      },
      "employerRecordDisclosure": {
        "title": "Disclose a record to an employer",
        "description": "Proactively and professionally share a criminal record with a potential or current employer.",
        "fields": {
          "typeOfRole": {
            "label": "What type of role are you applying for or currently in?",
            "placeholder": "e.g. warehouse associate, office assistant"
          },
          "timeSinceOffense": {
            "label": "How long ago did this happen?",
            "options": [
              "Less than a year ago",
              "One to three years ago",
              "Three to ten years ago",
              "More than ten years ago"
            ]
          },
          "generalCategory": {
            "label": "What general category best describes it?",
            "options": [
              "A non-violent offense",
              "A traffic-related offense",
              "A drug-related offense",
              "A property-related offense",
              "I'd rather describe it in general terms only"
            ]
          },
          "stepsSinceThen": {
            "label": "What steps have you taken since then?",
            "options": [
              "Completed probation or supervision",
              "Completed a treatment or education program",
              "Maintained steady employment",
              "None of these apply"
            ]
          }
        }
      },
      "landlordPaymentPlan": {
        "title": "Request a rent payment plan",
        "description": "Ask your landlord for a deferral or payment arrangement, with a concrete plan to catch up.",
        "fields": {
          "howFarBehind": {
            "label": "How far behind on rent are you?",
            "options": [
              "Less than one month",
              "One month",
              "Two months",
              "More than two months"
            ]
          },
          "reason": {
            "label": "What's the main reason for the shortfall?",
            "options": [
              "A recent job loss or reduced hours",
              "An unexpected medical or family expense",
              "A legal matter affecting income",
              "I'd rather keep this general"
            ]
          },
          "partialPayment": {
            "label": "Can you make a partial payment now?",
            "options": [
              "Yes, I can pay some now",
              "Not right now, but soon",
              "No, not at this time"
            ]
          },
          "catchUpPlan": {
            "label": "What's your plan to catch up?",
            "placeholder": "e.g. paying an extra $100/month starting next month"
          }
        }
      },
      "landlordSituationNotice": {
        "title": "Notify your landlord of a change in circumstances",
        "description": "Proactively inform your landlord of a change in your situation to maintain a good relationship.",
        "fields": {
          "whatToCommunicate": {
            "label": "What would you like to let your landlord know?",
            "options": [
              "A temporary change in income",
              "A change in who lives in the unit",
              "An upcoming absence from the unit",
              "A legal matter that may affect your schedule"
            ]
          },
          "currentStatus": {
            "label": "What is the current status?",
            "options": [
              "Resolved",
              "Ongoing",
              "I'd rather not specify"
            ]
          },
          "whatYouAreAsking": {
            "label": "Is there anything specific you're asking for?",
            "options": [
              "Just keeping you informed, no request",
              "A brief accommodation or flexibility",
              "A point of contact in case you're unreachable"
            ]
          },
          "additionalContext": {
            "label": "Anything else you'd like the letter to address?",
            "placeholder": "Optional"
          }
        }
      },
      "utilityHardship": {
        "title": "Request utility hardship assistance",
        "description": "Contact a utility company to request a payment plan, deferral, or hardship program to avoid disconnection.",
        "fields": {
          "utilityType": {
            "label": "Which utility is this for?",
            "options": [
              "Electric",
              "Gas",
              "Water",
              "Internet or phone",
              "More than one utility"
            ]
          },
          "currentSituation": {
            "label": "What's your current situation?",
            "options": [
              "Facing disconnection soon",
              "Already disconnected",
              "Trying to get ahead of a shortfall",
              "Not sure, just exploring options"
            ]
          },
          "reason": {
            "label": "What's the main reason for the hardship?",
            "options": [
              "A recent job loss or reduced hours",
              "An unexpected medical or family expense",
              "A legal matter affecting income",
              "I'd rather keep this general"
            ]
          },
          "whatIAmRequesting": {
            "label": "What are you requesting?",
            "options": [
              "A payment plan",
              "A short extension",
              "Enrollment in a hardship program",
              "I'm not sure — please suggest options"
            ]
          }
        }
      }
    }
  }
  }
};

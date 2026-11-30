import type { Playbook } from "../../shared/playbooks/schema";
// Captured from main 5b68641c before the layout refresh.
const published: Playbook[] = [
  {
    "id": "arraignment",
    "category": "criminal",
    "name": "Arraignment & First Appearance",
    "tagline": "Protect your client's rights from day one",
    "overview": "The arraignment is the client's first formal court appearance. The attorney must act quickly to preserve rights, establish the record, and set the tone for the defense. This playbook covers the critical 24–72 hours from arrest through arraignment and the immediate follow-up period.",
    "typicalTimeline": "1–5 days",
    "difficultyLevel": "basic",
    "keyConsiderations": [
      "Speedy trial clocks may begin running at arraignment — know your jurisdiction's rules before the hearing.",
      "Bond conditions set at arraignment can persist for the entire case. Fight hard for reasonable conditions immediately.",
      "First impressions with the judge matter. Appear prepared and professional even with minimal notice.",
      "Obtain and review charging documents, police report, and any probable cause affidavit before appearing if possible.",
      "Do not waive any rights on behalf of the client without explicit instruction and understanding."
    ],
    "stages": [
      {
        "id": "pre-arraignment",
        "name": "Pre-Arraignment Preparation",
        "timeline": "Before arraignment (hours to days)",
        "description": "Gather information and prepare for the arraignment hearing. Even with minimal time, a few key steps will significantly strengthen the client's position.",
        "keyActions": [
          {
            "text": "Contact the client — in person or by phone — to gather basic facts and provide reassurance",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Obtain charging documents, complaint, and any probable cause affidavit from the clerk or prosecutor",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Research client's criminal history to anticipate prosecutor's bail arguments",
            "priority": "high",
            "type": "attorney"
          },
          {
            "text": "Identify any co-defendants to assess conflict of interest issues",
            "priority": "high",
            "type": "attorney"
          },
          {
            "text": "Gather positive background information (employment, family ties, community roots) for bail argument",
            "priority": "high",
            "type": "attorney"
          },
          {
            "text": "Advise client to say nothing to police, cellmates, or anyone without attorney present",
            "priority": "critical",
            "type": "client"
          }
        ],
        "relevantTemplates": [],
        "clientGuidance": "Tell your client: Do not discuss the case with anyone — not police, cellmates, family, or friends. Anything you say can and will be used against you. Wait for your attorney to be present.",
        "pitfalls": [
          "Failing to review charges before arraignment — you may waive important rights without knowing it",
          "Not confirming the client's full name and correct DOB before the hearing — errors cause delays",
          "Missing the arraignment deadline, which can waive the client's right to a timely arraignment"
        ]
      },
      {
        "id": "arraignment-day",
        "name": "Arraignment Day",
        "timeline": "Day of arraignment",
        "description": "The formal plea entry and bail argument. This is a public proceeding that sets critical case parameters.",
        "keyActions": [
          {
            "text": "Enter plea of Not Guilty — never plead guilty at arraignment without full case review",
            "priority": "critical",
            "deadline": "At arraignment",
            "type": "attorney"
          },
          {
            "text": "Argue for own recognizance release or minimum bail based on ties to community and lack of flight risk",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Request discovery and set a discovery schedule or deadline",
            "priority": "high",
            "deadline": "At arraignment",
            "type": "attorney"
          },
          {
            "text": "Assert client's speedy trial rights if applicable",
            "priority": "high",
            "type": "attorney"
          },
          {
            "text": "Confirm next court date and put it in writing for the client",
            "priority": "standard",
            "type": "attorney"
          },
          {
            "text": "Preserve any objections to the sufficiency of the charging document on the record",
            "priority": "standard",
            "type": "attorney"
          }
        ],
        "relevantTemplates": [
          {
            "templateId": "motion-to-reduce-bail",
            "name": "Motion to Reduce Bail",
            "relevance": "File if bail was set too high at arraignment — can be filed same day"
          },
          {
            "templateId": "motion-for-pretrial-release",
            "name": "Motion for Pretrial Release",
            "relevance": "Use when arguing for release on own recognizance or supervised release"
          }
        ],
        "clientGuidance": "Instruct your client to dress professionally if possible, address the judge as 'Your Honor,' and not speak unless spoken to. Coach them that 'Not Guilty' is a procedural plea, not an admission of what happened.",
        "pitfalls": [
          "Entering a guilty plea without fully reviewing the case and potential defenses",
          "Failing to challenge an excessive bail amount at arraignment — this can trap clients in custody for months",
          "Not requesting discovery promptly — delays can prejudice the defense",
          "Allowing the judge to set harsh conditions (GPS monitor, no-contact orders) without contesting them"
        ],
        "jurisdictionVariations": [
          {
            "states": [
              "CA"
            ],
            "note": "California requires arraignment within 48 hours of arrest (excluding weekends/holidays). Penal Code § 825."
          },
          {
            "states": [
              "NY"
            ],
            "note": "New York arraignment must occur 'without unnecessary delay.' In NYC, arraignment courts operate 24/7. Bail Reform Act of 2019 limits cash bail to certain felonies."
          },
          {
            "states": [
              "TX"
            ],
            "note": "Texas requires arraignment within 48 hours. Magistrate sets bail. Code of Criminal Procedure Art. 15.17."
          }
        ]
      },
      {
        "id": "immediate-post-arraignment",
        "name": "Immediate Post-Arraignment",
        "timeline": "Days 1–7 after arraignment",
        "description": "Solidify the defense foundation in the days following arraignment.",
        "keyActions": [
          {
            "text": "File motion to reduce bail if the amount set is unreasonable",
            "priority": "critical",
            "deadline": "Within 3 days",
            "type": "attorney"
          },
          {
            "text": "Send formal discovery request letter to the prosecutor",
            "priority": "high",
            "deadline": "Within 48 hours",
            "type": "attorney"
          },
          {
            "text": "Conduct substantive client interview to gather defense facts",
            "priority": "high",
            "type": "attorney"
          },
          {
            "text": "Identify and preserve potential evidence (surveillance footage, witnesses, cell phone records)",
            "priority": "high",
            "deadline": "Within 72 hours — footage is often overwritten",
            "type": "attorney"
          },
          {
            "text": "Advise client on bail conditions — what they can and cannot do while released",
            "priority": "standard",
            "type": "client"
          }
        ],
        "relevantTemplates": [
          {
            "templateId": "motion-to-reduce-bail",
            "name": "Motion to Reduce Bail",
            "relevance": "File if bail remains excessive after arraignment argument"
          },
          {
            "templateId": "motion-for-discovery",
            "name": "Motion for Discovery",
            "relevance": "Formal discovery demand to the prosecution"
          }
        ],
        "clientGuidance": "Your client must understand their bail conditions. Violations can result in re-arrest and forfeiture of bail. Make sure they know: check-in requirements, travel restrictions, no-contact orders, and any electronic monitoring rules.",
        "pitfalls": [
          "Waiting too long to send discovery requests — some jurisdictions have strict deadline rules",
          "Not sending a preservation letter to businesses with surveillance footage (footage typically deleted in 30–72 hours)",
          "Client violating bail conditions unknowingly — always explain conditions in plain language"
        ]
      }
    ],
    "jurisdictionNotes": [
      {
        "topic": "Speedy Trial Rights",
        "variations": [
          {
            "states": [
              "CA"
            ],
            "note": "Felony trial must begin within 60 days of arraignment (Penal Code § 1382). Misdemeanor within 30 days if in custody, 45 if not."
          },
          {
            "states": [
              "NY"
            ],
            "note": "CPL § 30.30 requires prosecution readiness within 6 months (felony), 90 days (misdemeanor). Clock stops for various excludable periods."
          },
          {
            "states": [
              "FL"
            ],
            "note": "Rule 3.191: felony trial within 175 days, misdemeanor within 90 days of arrest."
          }
        ]
      },
      {
        "topic": "Bail Reform",
        "variations": [
          {
            "states": [
              "NY",
              "NJ"
            ],
            "note": "Significant bail reform — cash bail is largely eliminated for misdemeanors and many non-violent felonies. Focus arguments on least restrictive conditions."
          },
          {
            "states": [
              "CA"
            ],
            "note": "Cash bail remains available but courts must consider defendant's ability to pay. Prop 25 (2020) failed, preserving cash bail system."
          }
        ]
      }
    ],
    "relatedTemplateIds": [
      "motion-to-reduce-bail",
      "motion-for-pretrial-release",
      "motion-for-discovery"
    ],
    "tags": [
      "arraignment",
      "bail",
      "first appearance",
      "plea",
      "discovery"
    ]
  },
  {
    "id": "ice-detention-bond",
    "category": "immigration",
    "name": "ICE Detention & Bond Hearing",
    "tagline": "First 24 hours are critical — act immediately",
    "overview": "ICE detention moves fast and the consequences of inaction are severe. A person can be detained, transferred across the country, and deported before counsel is even appointed. This playbook covers the immediate response from the moment a client is detained through the bond hearing and beyond.",
    "typicalTimeline": "1–8 weeks",
    "difficultyLevel": "advanced",
    "keyConsiderations": [
      "ICE can and does transfer detainees to remote facilities with no notice. File a Notice of Appearance IMMEDIATELY to lock in venue and prevent transfer.",
      "The bond hearing standard is different from criminal bail: DHS must show the respondent is a danger or flight risk. You can win these.",
      "Mandatory detention bars bond for certain criminal convictions — know the specific statutes (INA § 236(c)) BEFORE the bond hearing.",
      "People detained at border/ports of entry may be subject to expedited removal — this has a different playbook entirely.",
      "Simultaneous state criminal case: if client has pending criminal charges, coordinate closely — criminal plea can have catastrophic immigration consequences.",
      "Document all family ties, U.S.-citizen children, time in the U.S., and employment — these are your bond argument."
    ],
    "stages": [
      {
        "id": "immediate-0-24h",
        "name": "Immediate Response (0–24 Hours)",
        "timeline": "Within hours of learning of detention",
        "description": "Locate the client, prevent transfer, and assert your appearance as counsel.",
        "keyActions": [
          {
            "text": "Locate the detainee using ICE.gov detainee locator, local ICE field office, or FOIA",
            "priority": "critical",
            "deadline": "Within hours of learning of detention",
            "type": "attorney"
          },
          {
            "text": "File Notice of Appearance (EOIR-28) with the immigration court — this prevents transfer without notice",
            "priority": "critical",
            "deadline": "Same day if possible",
            "type": "attorney"
          },
          {
            "text": "Contact the detention facility to speak with client — insist on attorney-client call",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Gather client's A-number (Alien Registration Number) — needed for all filings",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Contact family members — they may have critical documents and information about client's immigration history",
            "priority": "high",
            "type": "attorney"
          },
          {
            "text": "Advise family members not to discuss the case with ICE officers or post about detention on social media",
            "priority": "high",
            "type": "client"
          }
        ],
        "relevantTemplates": [
          {
            "templateId": "notice-of-appearance",
            "name": "Notice of Appearance (EOIR-28)",
            "relevance": "File immediately to establish representation and prevent transfer"
          }
        ],
        "clientGuidance": "Your client is scared and may not fully understand what is happening. Confirm they have not signed anything — ICE sometimes presents I-826 (Right to Hearing) or I-229(a) (Voluntary Departure) forms and pressures detainees to sign. If your client signed anything, get a copy immediately.",
        "pitfalls": [
          "Delay in filing EOIR-28 — ICE can transfer the client to a facility 1,000 miles away before you file",
          "Not getting the A-number immediately — without it, you cannot communicate with the court or ICE",
          "Client unknowingly signing a voluntary departure or removal order — these must be challenged immediately"
        ]
      },
      {
        "id": "detention-review",
        "name": "Detention Review & Case Assessment",
        "timeline": "Days 1–5",
        "description": "Determine the legal basis for detention, assess mandatory detention bars, and gather evidence for the bond hearing.",
        "keyActions": [
          {
            "text": "Obtain DHS's I-213 (Record of Deportable Alien) to understand ICE's basis for detention",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Determine whether client is subject to mandatory detention under INA § 236(c) due to criminal history",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Assess client's immigration history: entries, prior removal orders, DACA or TPS status",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Identify all potential forms of relief from removal: cancellation of removal, asylum, TPS, U/T visa",
            "priority": "high",
            "type": "attorney"
          },
          {
            "text": "Gather bond package: employment records, tax returns, family ties, community involvement, letters",
            "priority": "high",
            "type": "attorney"
          },
          {
            "text": "Contact family and employer to begin assembling documentation",
            "priority": "high",
            "type": "attorney"
          }
        ],
        "relevantTemplates": [],
        "clientGuidance": "The bond hearing is not about whether your client will be deported — it is only about whether they should be detained while the case proceeds. Remind your client that a bond hearing win means they go home to fight the case from the outside.",
        "pitfalls": [
          "Assuming mandatory detention applies without checking the specific statute and the client's specific convictions",
          "Not identifying all forms of relief before the bond hearing — relief eligibility is relevant to flight risk and danger arguments",
          "Missing prior removal orders — a reinstated removal order may bypass the bond process entirely"
        ]
      },
      {
        "id": "bond-prep",
        "name": "Bond Hearing Preparation",
        "timeline": "Days 3–10",
        "description": "Build the bond package and prepare the legal arguments.",
        "keyActions": [
          {
            "text": "Request a bond redetermination hearing from the immigration judge",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Compile bond package: family declarations, employment letters, community letters, tax returns, bank statements",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Prepare legal brief: DHS must prove danger by clear and convincing evidence; flight risk by preponderance",
            "priority": "high",
            "type": "attorney"
          },
          {
            "text": "Assess whether a Casas-Castrillon or Diouf habeas petition is appropriate if detention is prolonged",
            "priority": "high",
            "type": "attorney"
          },
          {
            "text": "Research bond amounts in the specific immigration court — know what the local judge typically sets",
            "priority": "standard",
            "type": "attorney"
          }
        ],
        "relevantTemplates": [
          {
            "templateId": "bond-motion-eoir",
            "name": "Bond Motion (EOIR)",
            "relevance": "Formal motion for bond redetermination with supporting legal argument"
          },
          {
            "templateId": "motion-for-continuance-eoir",
            "name": "Motion for Continuance (EOIR)",
            "relevance": "Request additional time to compile bond package if hearing is set too quickly"
          }
        ],
        "clientGuidance": "Prepare your client for the bond hearing by explaining: the judge will ask about their family, their immigration history, and why they should be released. Coach them to be honest, direct, and to emphasize their U.S. family members and community ties.",
        "pitfalls": [
          "Appearing at a bond hearing without a written bond package — judges expect documentation",
          "Not preparing family members who may testify or attend the hearing",
          "Underestimating the importance of the bond amount — request the lowest amount the judge might set"
        ]
      },
      {
        "id": "bond-hearing",
        "name": "Bond Hearing",
        "timeline": "Weeks 1–4",
        "description": "Present the bond argument before the immigration judge.",
        "keyActions": [
          {
            "text": "Challenge DHS's evidence of danger — prior arrests that did not result in convictions should not count",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Present community ties evidence: U.S. citizen/LPR family, length of residence, employment, property",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Argue that client is not a flight risk: has appeared at all prior court hearings, has strong community anchor",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "Request the lowest possible bond and propose conditions (passport surrender, check-ins) as alternative",
            "priority": "high",
            "type": "attorney"
          }
        ],
        "relevantTemplates": [
          {
            "templateId": "bond-motion-eoir",
            "name": "Bond Motion (EOIR)",
            "relevance": "Submit as written brief to accompany oral argument"
          }
        ],
        "clientGuidance": "If your client will testify at the bond hearing, prepare them: speak slowly, be honest, emphasize family and ties to the community, and avoid saying anything that could be construed as admitting to removability.",
        "pitfalls": [
          "Allowing DHS to introduce arrest records without objection — arrests without convictions should not establish danger",
          "Not objecting to inadmissible hearsay in DHS's evidence (though IJ standards are more relaxed than in criminal court)",
          "Failing to address the IJ's specific concern — listen for it and respond directly"
        ]
      },
      {
        "id": "post-hearing",
        "name": "Post-Hearing",
        "timeline": "After hearing",
        "description": "After bond is set, advise the family on posting bond and prepare for the underlying removal proceedings.",
        "keyActions": [
          {
            "text": "If bond is set: advise family on how to post bond (ICE office, Immigrations Bond Office procedures)",
            "priority": "critical",
            "type": "attorney"
          },
          {
            "text": "If bond is denied: assess interlocutory appeal to BIA",
            "priority": "high",
            "type": "attorney"
          },
          {
            "text": "If detained for 6+ months: file Habeas corpus petition for prolonged detention review",
            "priority": "high",
            "type": "attorney"
          },
          {
            "text": "Begin preparation for the underlying removal case — bond release allows the case to be built more effectively",
            "priority": "high",
            "type": "attorney"
          }
        ],
        "relevantTemplates": [],
        "clientGuidance": "Remind your client that bond conditions must be followed exactly — any violation can result in re-detention and bond forfeiture. Explain any reporting requirements, travel restrictions, and the obligation to appear at all future court dates.",
        "pitfalls": [
          "Client missing bond conditions and getting re-detained — brief them thoroughly on requirements",
          "Not filing the BIA interlocutory appeal quickly if bond is denied — there are strict time limits",
          "Neglecting the underlying removal case while focused on bond — the two must proceed simultaneously"
        ]
      }
    ],
    "jurisdictionNotes": [
      {
        "topic": "Mandatory Detention (INA § 236(c))",
        "variations": [
          {
            "states": [
              "ALL"
            ],
            "note": "Mandatory detention applies to non-citizens with certain criminal convictions: crimes of violence (aggravated felonies), controlled substance offenses, firearm offenses, and certain other crimes. Analysis requires examining the statute of conviction, not just the facts of the case. Apply the categorical approach."
          }
        ]
      },
      {
        "topic": "Prolonged Detention",
        "variations": [
          {
            "states": [
              "CA",
              "OR",
              "WA"
            ],
            "note": "9th Circuit: Casas-Castrillon and Diouf require bond hearing with government bearing burden of proof for prolonged detention (>6 months). Zadvydas v. Davis (2001) limits post-order detention to 6 months for those who cannot be removed."
          },
          {
            "states": [
              "NY",
              "NJ",
              "CT",
              "VT",
              "MA",
              "RI",
              "NH",
              "ME"
            ],
            "note": "2nd Circuit: Lora v. Shanahan requires mandatory detainees receive a bond hearing after 6 months."
          }
        ]
      }
    ],
    "relatedTemplateIds": [
      "bond-motion-eoir",
      "notice-of-appearance",
      "motion-for-continuance-eoir"
    ],
    "tags": [
      "ICE detention",
      "immigration bond",
      "bond hearing",
      "EOIR",
      "removal",
      "detention",
      "mandatory detention"
    ]
  }
];
export default published;

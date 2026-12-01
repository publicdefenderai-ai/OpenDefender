import type {DocumentTemplate} from "../../shared/templates/schema";
// Published user-input definitions captured from b5db50ae, including California variants.
export const published: DocumentTemplate[] = [
  {
    "id": "motion-to-continue",
    "name": "Motion to Continue",
    "category": "criminal",
    "description": "Request a continuance of a scheduled hearing in a criminal matter. This motion asks the court to postpone a hearing date due to good cause such as attorney scheduling conflicts, incomplete discovery, witness unavailability, or other legitimate reasons.",
    "version": "1.0.0",
    "lastUpdated": "2024-01-25T00:00:00.000Z",
    "baseSections": [
      {
        "id": "caption",
        "name": "Caption",
        "type": "user-input",
        "order": 1,
        "inputs": [
          {
            "id": "courtName",
            "label": "Court Name",
            "type": "court-name",
            "placeholder": "e.g., District Court, Superior Court",
            "required": true,
            "helpText": "The full name of the court where the case is pending"
          },
          {
            "id": "caseNumber",
            "label": "Case Number",
            "type": "case-number",
            "placeholder": "e.g., 2024-CR-001234",
            "required": true,
            "helpText": "The assigned case or docket number"
          },
          {
            "id": "defendantName",
            "label": "Defendant Name",
            "type": "party-name",
            "placeholder": "Full legal name",
            "required": true,
            "helpText": "The defendant's full legal name as it appears in court records"
          }
        ],
        "required": true,
        "helpText": "Enter the court and case information for the document caption"
      },
      {
        "id": "hearingInfo",
        "name": "Hearing Information",
        "type": "user-input",
        "order": 2,
        "inputs": [
          {
            "id": "currentHearingDate",
            "label": "Current Hearing Date",
            "type": "date",
            "required": true,
            "helpText": "The date of the currently scheduled hearing"
          },
          {
            "id": "currentHearingTime",
            "label": "Current Hearing Time",
            "type": "text",
            "placeholder": "e.g., 8:30 AM",
            "required": true,
            "helpText": "The time of the currently scheduled hearing"
          },
          {
            "id": "hearingType",
            "label": "Type of Hearing",
            "type": "select",
            "required": true,
            "helpText": "Select the type of hearing to be continued",
            "validation": {
              "options": [
                {
                  "value": "arraignment",
                  "label": "Arraignment"
                },
                {
                  "value": "preliminary",
                  "label": "Preliminary Hearing"
                },
                {
                  "value": "pretrial",
                  "label": "Pre-Trial Conference"
                },
                {
                  "value": "motions",
                  "label": "Motion Hearing"
                },
                {
                  "value": "trial",
                  "label": "Trial"
                },
                {
                  "value": "sentencing",
                  "label": "Sentencing"
                },
                {
                  "value": "probation",
                  "label": "Probation Violation Hearing"
                },
                {
                  "value": "other",
                  "label": "Other"
                }
              ]
            }
          },
          {
            "id": "requestedDate",
            "label": "Requested New Date",
            "type": "date",
            "required": false,
            "helpText": "The specific date you are requesting, if known. Leave blank if requesting any available date."
          },
          {
            "id": "requestedTimeframe",
            "label": "Requested Timeframe",
            "type": "text",
            "placeholder": "e.g., 30 days, 2 weeks",
            "required": false,
            "helpText": "If no specific date, how much additional time is being requested"
          }
        ],
        "required": true,
        "helpText": "Provide details about the current hearing and requested continuance"
      },
      {
        "id": "reason",
        "name": "Reason for Continuance",
        "type": "user-input",
        "order": 3,
        "inputs": [
          {
            "id": "primaryReason",
            "label": "Primary Reason for Continuance",
            "type": "select",
            "required": true,
            "helpText": "Select the main reason for requesting a continuance",
            "validation": {
              "options": [
                {
                  "value": "attorney_unavailable",
                  "label": "Attorney Unavailability (scheduling conflict)"
                },
                {
                  "value": "witness_unavailable",
                  "label": "Witness Unavailable"
                },
                {
                  "value": "investigation_incomplete",
                  "label": "Investigation Not Complete"
                },
                {
                  "value": "discovery_pending",
                  "label": "Discovery Not Yet Received/Reviewed"
                },
                {
                  "value": "expert_needed",
                  "label": "Need to Retain/Consult Expert"
                },
                {
                  "value": "plea_negotiations",
                  "label": "Ongoing Plea Negotiations"
                },
                {
                  "value": "new_counsel",
                  "label": "Recently Retained/Appointed Counsel"
                },
                {
                  "value": "medical_emergency",
                  "label": "Medical Emergency or Health Issue"
                },
                {
                  "value": "family_emergency",
                  "label": "Family Emergency"
                },
                {
                  "value": "conflict_of_interest",
                  "label": "Conflict of Interest Discovered"
                },
                {
                  "value": "additional_preparation",
                  "label": "Need Additional Preparation Time"
                },
                {
                  "value": "other",
                  "label": "Other Good Cause"
                }
              ]
            }
          },
          {
            "id": "reasonExplanation",
            "label": "Detailed Explanation",
            "type": "textarea",
            "placeholder": "Provide specific facts supporting the need for a continuance...",
            "required": true,
            "helpText": "Explain the circumstances in detail. Be specific about dates, names, and factual circumstances.",
            "validation": {
              "minLength": 50,
              "maxLength": 2000
            }
          },
          {
            "id": "priorContinuances",
            "label": "Number of Prior Continuances",
            "type": "select",
            "required": true,
            "helpText": "How many times has this matter been previously continued?",
            "validation": {
              "options": [
                {
                  "value": "0",
                  "label": "None (first request)"
                },
                {
                  "value": "1",
                  "label": "One prior continuance"
                },
                {
                  "value": "2",
                  "label": "Two prior continuances"
                },
                {
                  "value": "3",
                  "label": "Three or more prior continuances"
                }
              ]
            }
          },
          {
            "id": "priorContinuanceReason",
            "label": "Reason for Prior Continuance(s)",
            "type": "textarea",
            "placeholder": "If applicable, briefly explain prior continuances...",
            "required": false,
            "helpText": "If there were prior continuances, explain who requested them and why",
            "validation": {
              "maxLength": 500
            }
          },
          {
            "id": "custodyStatus",
            "label": "Defendant Custody Status",
            "type": "select",
            "required": true,
            "helpText": "Is the defendant currently in custody?",
            "validation": {
              "options": [
                {
                  "value": "out_of_custody",
                  "label": "Out of Custody (released)"
                },
                {
                  "value": "in_custody",
                  "label": "In Custody (detained)"
                }
              ]
            }
          },
          {
            "id": "speedyTrialWaiver",
            "label": "Speedy Trial Time Waiver",
            "type": "select",
            "required": true,
            "helpText": "Will the defendant waive speedy trial time for this continuance?",
            "validation": {
              "options": [
                {
                  "value": "waive",
                  "label": "Defendant waives time"
                },
                {
                  "value": "no_waive",
                  "label": "Defendant does not waive time"
                },
                {
                  "value": "not_applicable",
                  "label": "Not applicable (time already waived)"
                }
              ]
            }
          },
          {
            "id": "oppositionPosition",
            "label": "Prosecution Position",
            "type": "select",
            "required": true,
            "helpText": "What is the prosecution's position on this continuance?",
            "validation": {
              "options": [
                {
                  "value": "stipulated",
                  "label": "Stipulated (prosecution agrees)"
                },
                {
                  "value": "opposed",
                  "label": "Opposed"
                },
                {
                  "value": "unknown",
                  "label": "Unknown (not yet contacted)"
                },
                {
                  "value": "no_position",
                  "label": "No position taken"
                }
              ]
            }
          }
        ],
        "required": true,
        "helpText": "Explain why a continuance is needed"
      },
      {
        "id": "signatureBlock",
        "name": "Signature Block",
        "type": "user-input",
        "order": 7,
        "inputs": [
          {
            "id": "attorneyName",
            "label": "Attorney Name",
            "type": "text",
            "placeholder": "Full name as registered with bar",
            "required": true,
            "helpText": "Your full legal name as it appears on your bar card"
          },
          {
            "id": "firmName",
            "label": "Law Firm / Office Name",
            "type": "text",
            "placeholder": "e.g., Public Defender's Office",
            "required": false,
            "helpText": "Your law firm or office name"
          },
          {
            "id": "address",
            "label": "Business Address",
            "type": "textarea",
            "placeholder": "Street address, City, State ZIP",
            "required": true,
            "helpText": "Your business address for service",
            "validation": {
              "maxLength": 200
            }
          },
          {
            "id": "phone",
            "label": "Telephone",
            "type": "text",
            "placeholder": "(555) 555-5555",
            "required": true,
            "helpText": "Your business telephone number"
          },
          {
            "id": "email",
            "label": "Email",
            "type": "text",
            "placeholder": "attorney@example.com",
            "required": true,
            "helpText": "Your professional email address"
          }
        ],
        "required": true,
        "helpText": "Enter your professional information for the signature block"
      }
    ],
    "jurisdictionVariants": [
      {
        "jurisdiction": "CA",
        "courtType": "state",
        "sections": [
          {
            "id": "caption",
            "name": "Caption",
            "type": "user-input",
            "order": 1,
            "inputs": [
              {
                "id": "courtName",
                "label": "Court Name",
                "type": "court-name",
                "placeholder": "e.g., Superior Court of California, County of Los Angeles",
                "required": true,
                "helpText": "The full name of the court where the case is pending"
              },
              {
                "id": "caseNumber",
                "label": "Case Number",
                "type": "case-number",
                "placeholder": "e.g., BA123456",
                "required": true,
                "helpText": "The assigned case or docket number"
              },
              {
                "id": "defendantName",
                "label": "Defendant Name",
                "type": "party-name",
                "placeholder": "Full legal name",
                "required": true,
                "helpText": "The defendant's full legal name as it appears in court records"
              }
            ],
            "required": true,
            "helpText": "Enter the court and case information for the document caption"
          },
          {
            "id": "hearingInfo",
            "name": "Hearing Information",
            "type": "user-input",
            "order": 2,
            "inputs": [
              {
                "id": "currentHearingDate",
                "label": "Current Hearing Date",
                "type": "date",
                "required": true,
                "helpText": "The date of the currently scheduled hearing"
              },
              {
                "id": "currentHearingTime",
                "label": "Current Hearing Time",
                "type": "text",
                "placeholder": "e.g., 8:30 AM",
                "required": true,
                "helpText": "The time of the currently scheduled hearing"
              },
              {
                "id": "hearingType",
                "label": "Type of Hearing",
                "type": "select",
                "required": true,
                "helpText": "Select the type of hearing to be continued",
                "validation": {
                  "options": [
                    {
                      "value": "arraignment",
                      "label": "Arraignment"
                    },
                    {
                      "value": "preliminary",
                      "label": "Preliminary Hearing"
                    },
                    {
                      "value": "pretrial",
                      "label": "Pre-Trial Conference"
                    },
                    {
                      "value": "motions",
                      "label": "Motion Hearing"
                    },
                    {
                      "value": "trial",
                      "label": "Trial"
                    },
                    {
                      "value": "sentencing",
                      "label": "Sentencing"
                    },
                    {
                      "value": "probation",
                      "label": "Probation Violation Hearing"
                    },
                    {
                      "value": "other",
                      "label": "Other"
                    }
                  ]
                }
              },
              {
                "id": "requestedDate",
                "label": "Requested New Date",
                "type": "date",
                "required": false,
                "helpText": "The specific date you are requesting, if known. Leave blank if requesting any available date."
              },
              {
                "id": "requestedTimeframe",
                "label": "Requested Timeframe",
                "type": "text",
                "placeholder": "e.g., 30 days, 2 weeks",
                "required": false,
                "helpText": "If no specific date, how much additional time is being requested"
              }
            ],
            "required": true,
            "helpText": "Provide details about the current hearing and requested continuance"
          },
          {
            "id": "reason",
            "name": "Reason for Continuance",
            "type": "user-input",
            "order": 3,
            "inputs": [
              {
                "id": "primaryReason",
                "label": "Primary Reason for Continuance",
                "type": "select",
                "required": true,
                "helpText": "Select the main reason for requesting a continuance",
                "validation": {
                  "options": [
                    {
                      "value": "attorney_unavailable",
                      "label": "Attorney Unavailability (scheduling conflict)"
                    },
                    {
                      "value": "witness_unavailable",
                      "label": "Witness Unavailable"
                    },
                    {
                      "value": "investigation_incomplete",
                      "label": "Investigation Not Complete"
                    },
                    {
                      "value": "discovery_pending",
                      "label": "Discovery Not Yet Received/Reviewed"
                    },
                    {
                      "value": "expert_needed",
                      "label": "Need to Retain/Consult Expert"
                    },
                    {
                      "value": "plea_negotiations",
                      "label": "Ongoing Plea Negotiations"
                    },
                    {
                      "value": "new_counsel",
                      "label": "Recently Retained/Appointed Counsel"
                    },
                    {
                      "value": "medical_emergency",
                      "label": "Medical Emergency or Health Issue"
                    },
                    {
                      "value": "family_emergency",
                      "label": "Family Emergency"
                    },
                    {
                      "value": "conflict_of_interest",
                      "label": "Conflict of Interest Discovered"
                    },
                    {
                      "value": "additional_preparation",
                      "label": "Need Additional Preparation Time"
                    },
                    {
                      "value": "other",
                      "label": "Other Good Cause"
                    }
                  ]
                }
              },
              {
                "id": "reasonExplanation",
                "label": "Detailed Explanation",
                "type": "textarea",
                "placeholder": "Provide specific facts supporting the need for a continuance...",
                "required": true,
                "helpText": "Explain the circumstances in detail. Be specific about dates, names, and factual circumstances.",
                "validation": {
                  "minLength": 50,
                  "maxLength": 2000
                }
              },
              {
                "id": "priorContinuances",
                "label": "Number of Prior Continuances",
                "type": "select",
                "required": true,
                "helpText": "How many times has this matter been previously continued?",
                "validation": {
                  "options": [
                    {
                      "value": "0",
                      "label": "None (first request)"
                    },
                    {
                      "value": "1",
                      "label": "One prior continuance"
                    },
                    {
                      "value": "2",
                      "label": "Two prior continuances"
                    },
                    {
                      "value": "3",
                      "label": "Three or more prior continuances"
                    }
                  ]
                }
              },
              {
                "id": "priorContinuanceReason",
                "label": "Reason for Prior Continuance(s)",
                "type": "textarea",
                "placeholder": "If applicable, briefly explain prior continuances...",
                "required": false,
                "helpText": "If there were prior continuances, explain who requested them and why",
                "validation": {
                  "maxLength": 500
                }
              },
              {
                "id": "custodyStatus",
                "label": "Defendant Custody Status",
                "type": "select",
                "required": true,
                "helpText": "Is the defendant currently in custody?",
                "validation": {
                  "options": [
                    {
                      "value": "out_of_custody",
                      "label": "Out of Custody (released)"
                    },
                    {
                      "value": "in_custody",
                      "label": "In Custody (detained)"
                    }
                  ]
                }
              },
              {
                "id": "speedyTrialWaiver",
                "label": "Speedy Trial Time Waiver",
                "type": "select",
                "required": true,
                "helpText": "Will the defendant waive speedy trial time for this continuance?",
                "validation": {
                  "options": [
                    {
                      "value": "waive",
                      "label": "Defendant waives time"
                    },
                    {
                      "value": "no_waive",
                      "label": "Defendant does not waive time"
                    },
                    {
                      "value": "not_applicable",
                      "label": "Not applicable (time already waived)"
                    }
                  ]
                }
              },
              {
                "id": "oppositionPosition",
                "label": "Prosecution Position",
                "type": "select",
                "required": true,
                "helpText": "What is the prosecution's position on this continuance?",
                "validation": {
                  "options": [
                    {
                      "value": "stipulated",
                      "label": "Stipulated (prosecution agrees)"
                    },
                    {
                      "value": "opposed",
                      "label": "Opposed"
                    },
                    {
                      "value": "unknown",
                      "label": "Unknown (not yet contacted)"
                    },
                    {
                      "value": "no_position",
                      "label": "No position taken"
                    }
                  ]
                }
              }
            ],
            "required": true,
            "helpText": "Explain why a continuance is needed"
          },
          {
            "id": "signatureBlock",
            "name": "Signature Block",
            "type": "user-input",
            "order": 7,
            "inputs": [
              {
                "id": "attorneyName",
                "label": "Attorney Name",
                "type": "text",
                "placeholder": "Full name as registered with bar",
                "required": true,
                "helpText": "Your full legal name as it appears on your bar card"
              },
              {
                "id": "firmName",
                "label": "Law Firm / Office Name",
                "type": "text",
                "placeholder": "e.g., Public Defender's Office",
                "required": false,
                "helpText": "Your law firm or office name"
              },
              {
                "id": "address",
                "label": "Business Address",
                "type": "textarea",
                "placeholder": "Street address, City, State ZIP",
                "required": true,
                "helpText": "Your business address for service",
                "validation": {
                  "maxLength": 200
                }
              },
              {
                "id": "phone",
                "label": "Telephone",
                "type": "text",
                "placeholder": "(555) 555-5555",
                "required": true,
                "helpText": "Your business telephone number"
              },
              {
                "id": "email",
                "label": "Email",
                "type": "text",
                "placeholder": "attorney@example.com",
                "required": true,
                "helpText": "Your professional email address"
              }
            ],
            "required": true,
            "helpText": "Enter your professional information for the signature block"
          }
        ],
        "courtSpecificRules": "California courts require line numbers in the left margin. Motions must be served at least 10 court days before the hearing unless good cause is shown for a shorter notice period."
      },
      {
        "jurisdiction": "CA",
        "courtType": "federal",
        "district": "CACD",
        "sections": [
          {
            "id": "caption",
            "name": "Caption",
            "type": "user-input",
            "order": 1,
            "inputs": [
              {
                "id": "courtName",
                "label": "Court Name",
                "type": "court-name",
                "placeholder": "e.g., Superior Court of California, County of Los Angeles",
                "required": true,
                "helpText": "The full name of the court where the case is pending"
              },
              {
                "id": "caseNumber",
                "label": "Case Number",
                "type": "case-number",
                "placeholder": "e.g., BA123456",
                "required": true,
                "helpText": "The assigned case or docket number"
              },
              {
                "id": "defendantName",
                "label": "Defendant Name",
                "type": "party-name",
                "placeholder": "Full legal name",
                "required": true,
                "helpText": "The defendant's full legal name as it appears in court records"
              }
            ],
            "required": true,
            "helpText": "Enter the court and case information for the document caption"
          },
          {
            "id": "hearingInfo",
            "name": "Hearing Information",
            "type": "user-input",
            "order": 2,
            "inputs": [
              {
                "id": "currentHearingDate",
                "label": "Current Hearing Date",
                "type": "date",
                "required": true,
                "helpText": "The date of the currently scheduled hearing"
              },
              {
                "id": "currentHearingTime",
                "label": "Current Hearing Time",
                "type": "text",
                "placeholder": "e.g., 8:30 AM",
                "required": true,
                "helpText": "The time of the currently scheduled hearing"
              },
              {
                "id": "hearingType",
                "label": "Type of Hearing",
                "type": "select",
                "required": true,
                "helpText": "Select the type of hearing to be continued",
                "validation": {
                  "options": [
                    {
                      "value": "arraignment",
                      "label": "Arraignment"
                    },
                    {
                      "value": "preliminary",
                      "label": "Preliminary Hearing"
                    },
                    {
                      "value": "pretrial",
                      "label": "Pre-Trial Conference"
                    },
                    {
                      "value": "motions",
                      "label": "Motion Hearing"
                    },
                    {
                      "value": "trial",
                      "label": "Trial"
                    },
                    {
                      "value": "sentencing",
                      "label": "Sentencing"
                    },
                    {
                      "value": "probation",
                      "label": "Probation Violation Hearing"
                    },
                    {
                      "value": "other",
                      "label": "Other"
                    }
                  ]
                }
              },
              {
                "id": "requestedDate",
                "label": "Requested New Date",
                "type": "date",
                "required": false,
                "helpText": "The specific date you are requesting, if known. Leave blank if requesting any available date."
              },
              {
                "id": "requestedTimeframe",
                "label": "Requested Timeframe",
                "type": "text",
                "placeholder": "e.g., 30 days, 2 weeks",
                "required": false,
                "helpText": "If no specific date, how much additional time is being requested"
              }
            ],
            "required": true,
            "helpText": "Provide details about the current hearing and requested continuance"
          },
          {
            "id": "reason",
            "name": "Reason for Continuance",
            "type": "user-input",
            "order": 3,
            "inputs": [
              {
                "id": "primaryReason",
                "label": "Primary Reason for Continuance",
                "type": "select",
                "required": true,
                "helpText": "Select the main reason for requesting a continuance",
                "validation": {
                  "options": [
                    {
                      "value": "attorney_unavailable",
                      "label": "Attorney Unavailability (scheduling conflict)"
                    },
                    {
                      "value": "witness_unavailable",
                      "label": "Witness Unavailable"
                    },
                    {
                      "value": "investigation_incomplete",
                      "label": "Investigation Not Complete"
                    },
                    {
                      "value": "discovery_pending",
                      "label": "Discovery Not Yet Received/Reviewed"
                    },
                    {
                      "value": "expert_needed",
                      "label": "Need to Retain/Consult Expert"
                    },
                    {
                      "value": "plea_negotiations",
                      "label": "Ongoing Plea Negotiations"
                    },
                    {
                      "value": "new_counsel",
                      "label": "Recently Retained/Appointed Counsel"
                    },
                    {
                      "value": "medical_emergency",
                      "label": "Medical Emergency or Health Issue"
                    },
                    {
                      "value": "family_emergency",
                      "label": "Family Emergency"
                    },
                    {
                      "value": "conflict_of_interest",
                      "label": "Conflict of Interest Discovered"
                    },
                    {
                      "value": "additional_preparation",
                      "label": "Need Additional Preparation Time"
                    },
                    {
                      "value": "other",
                      "label": "Other Good Cause"
                    }
                  ]
                }
              },
              {
                "id": "reasonExplanation",
                "label": "Detailed Explanation",
                "type": "textarea",
                "placeholder": "Provide specific facts supporting the need for a continuance...",
                "required": true,
                "helpText": "Explain the circumstances in detail. Be specific about dates, names, and factual circumstances.",
                "validation": {
                  "minLength": 50,
                  "maxLength": 2000
                }
              },
              {
                "id": "priorContinuances",
                "label": "Number of Prior Continuances",
                "type": "select",
                "required": true,
                "helpText": "How many times has this matter been previously continued?",
                "validation": {
                  "options": [
                    {
                      "value": "0",
                      "label": "None (first request)"
                    },
                    {
                      "value": "1",
                      "label": "One prior continuance"
                    },
                    {
                      "value": "2",
                      "label": "Two prior continuances"
                    },
                    {
                      "value": "3",
                      "label": "Three or more prior continuances"
                    }
                  ]
                }
              },
              {
                "id": "priorContinuanceReason",
                "label": "Reason for Prior Continuance(s)",
                "type": "textarea",
                "placeholder": "If applicable, briefly explain prior continuances...",
                "required": false,
                "helpText": "If there were prior continuances, explain who requested them and why",
                "validation": {
                  "maxLength": 500
                }
              },
              {
                "id": "custodyStatus",
                "label": "Defendant Custody Status",
                "type": "select",
                "required": true,
                "helpText": "Is the defendant currently in custody?",
                "validation": {
                  "options": [
                    {
                      "value": "out_of_custody",
                      "label": "Out of Custody (released)"
                    },
                    {
                      "value": "in_custody",
                      "label": "In Custody (detained)"
                    }
                  ]
                }
              },
              {
                "id": "speedyTrialWaiver",
                "label": "Speedy Trial Time Waiver",
                "type": "select",
                "required": true,
                "helpText": "Will the defendant waive speedy trial time for this continuance?",
                "validation": {
                  "options": [
                    {
                      "value": "waive",
                      "label": "Defendant waives time"
                    },
                    {
                      "value": "no_waive",
                      "label": "Defendant does not waive time"
                    },
                    {
                      "value": "not_applicable",
                      "label": "Not applicable (time already waived)"
                    }
                  ]
                }
              },
              {
                "id": "oppositionPosition",
                "label": "Prosecution Position",
                "type": "select",
                "required": true,
                "helpText": "What is the prosecution's position on this continuance?",
                "validation": {
                  "options": [
                    {
                      "value": "stipulated",
                      "label": "Stipulated (prosecution agrees)"
                    },
                    {
                      "value": "opposed",
                      "label": "Opposed"
                    },
                    {
                      "value": "unknown",
                      "label": "Unknown (not yet contacted)"
                    },
                    {
                      "value": "no_position",
                      "label": "No position taken"
                    }
                  ]
                }
              }
            ],
            "required": true,
            "helpText": "Explain why a continuance is needed"
          },
          {
            "id": "signatureBlock",
            "name": "Signature Block",
            "type": "user-input",
            "order": 7,
            "inputs": [
              {
                "id": "attorneyName",
                "label": "Attorney Name",
                "type": "text",
                "placeholder": "Full name as registered with bar",
                "required": true,
                "helpText": "Your full legal name as it appears on your bar card"
              },
              {
                "id": "firmName",
                "label": "Law Firm / Office Name",
                "type": "text",
                "placeholder": "e.g., Public Defender's Office",
                "required": false,
                "helpText": "Your law firm or office name"
              },
              {
                "id": "address",
                "label": "Business Address",
                "type": "textarea",
                "placeholder": "Street address, City, State ZIP",
                "required": true,
                "helpText": "Your business address for service",
                "validation": {
                  "maxLength": 200
                }
              },
              {
                "id": "phone",
                "label": "Telephone",
                "type": "text",
                "placeholder": "(555) 555-5555",
                "required": true,
                "helpText": "Your business telephone number"
              },
              {
                "id": "email",
                "label": "Email",
                "type": "text",
                "placeholder": "attorney@example.com",
                "required": true,
                "helpText": "Your professional email address"
              }
            ],
            "required": true,
            "helpText": "Enter your professional information for the signature block"
          }
        ],
        "courtSpecificRules": "CACD L.R. 11-3: 14pt font required. Pages numbered at bottom. Attorney header lines 1-7, court title on/below line 8. Double-spaced per L.R. 11-3.6."
      },
      {
        "jurisdiction": "CA",
        "courtType": "federal",
        "district": "NDCA",
        "sections": [
          {
            "id": "caption",
            "name": "Caption",
            "type": "user-input",
            "order": 1,
            "inputs": [
              {
                "id": "courtName",
                "label": "Court Name",
                "type": "court-name",
                "placeholder": "e.g., Superior Court of California, County of Los Angeles",
                "required": true,
                "helpText": "The full name of the court where the case is pending"
              },
              {
                "id": "caseNumber",
                "label": "Case Number",
                "type": "case-number",
                "placeholder": "e.g., BA123456",
                "required": true,
                "helpText": "The assigned case or docket number"
              },
              {
                "id": "defendantName",
                "label": "Defendant Name",
                "type": "party-name",
                "placeholder": "Full legal name",
                "required": true,
                "helpText": "The defendant's full legal name as it appears in court records"
              }
            ],
            "required": true,
            "helpText": "Enter the court and case information for the document caption"
          },
          {
            "id": "hearingInfo",
            "name": "Hearing Information",
            "type": "user-input",
            "order": 2,
            "inputs": [
              {
                "id": "currentHearingDate",
                "label": "Current Hearing Date",
                "type": "date",
                "required": true,
                "helpText": "The date of the currently scheduled hearing"
              },
              {
                "id": "currentHearingTime",
                "label": "Current Hearing Time",
                "type": "text",
                "placeholder": "e.g., 8:30 AM",
                "required": true,
                "helpText": "The time of the currently scheduled hearing"
              },
              {
                "id": "hearingType",
                "label": "Type of Hearing",
                "type": "select",
                "required": true,
                "helpText": "Select the type of hearing to be continued",
                "validation": {
                  "options": [
                    {
                      "value": "arraignment",
                      "label": "Arraignment"
                    },
                    {
                      "value": "preliminary",
                      "label": "Preliminary Hearing"
                    },
                    {
                      "value": "pretrial",
                      "label": "Pre-Trial Conference"
                    },
                    {
                      "value": "motions",
                      "label": "Motion Hearing"
                    },
                    {
                      "value": "trial",
                      "label": "Trial"
                    },
                    {
                      "value": "sentencing",
                      "label": "Sentencing"
                    },
                    {
                      "value": "probation",
                      "label": "Probation Violation Hearing"
                    },
                    {
                      "value": "other",
                      "label": "Other"
                    }
                  ]
                }
              },
              {
                "id": "requestedDate",
                "label": "Requested New Date",
                "type": "date",
                "required": false,
                "helpText": "The specific date you are requesting, if known. Leave blank if requesting any available date."
              },
              {
                "id": "requestedTimeframe",
                "label": "Requested Timeframe",
                "type": "text",
                "placeholder": "e.g., 30 days, 2 weeks",
                "required": false,
                "helpText": "If no specific date, how much additional time is being requested"
              }
            ],
            "required": true,
            "helpText": "Provide details about the current hearing and requested continuance"
          },
          {
            "id": "reason",
            "name": "Reason for Continuance",
            "type": "user-input",
            "order": 3,
            "inputs": [
              {
                "id": "primaryReason",
                "label": "Primary Reason for Continuance",
                "type": "select",
                "required": true,
                "helpText": "Select the main reason for requesting a continuance",
                "validation": {
                  "options": [
                    {
                      "value": "attorney_unavailable",
                      "label": "Attorney Unavailability (scheduling conflict)"
                    },
                    {
                      "value": "witness_unavailable",
                      "label": "Witness Unavailable"
                    },
                    {
                      "value": "investigation_incomplete",
                      "label": "Investigation Not Complete"
                    },
                    {
                      "value": "discovery_pending",
                      "label": "Discovery Not Yet Received/Reviewed"
                    },
                    {
                      "value": "expert_needed",
                      "label": "Need to Retain/Consult Expert"
                    },
                    {
                      "value": "plea_negotiations",
                      "label": "Ongoing Plea Negotiations"
                    },
                    {
                      "value": "new_counsel",
                      "label": "Recently Retained/Appointed Counsel"
                    },
                    {
                      "value": "medical_emergency",
                      "label": "Medical Emergency or Health Issue"
                    },
                    {
                      "value": "family_emergency",
                      "label": "Family Emergency"
                    },
                    {
                      "value": "conflict_of_interest",
                      "label": "Conflict of Interest Discovered"
                    },
                    {
                      "value": "additional_preparation",
                      "label": "Need Additional Preparation Time"
                    },
                    {
                      "value": "other",
                      "label": "Other Good Cause"
                    }
                  ]
                }
              },
              {
                "id": "reasonExplanation",
                "label": "Detailed Explanation",
                "type": "textarea",
                "placeholder": "Provide specific facts supporting the need for a continuance...",
                "required": true,
                "helpText": "Explain the circumstances in detail. Be specific about dates, names, and factual circumstances.",
                "validation": {
                  "minLength": 50,
                  "maxLength": 2000
                }
              },
              {
                "id": "priorContinuances",
                "label": "Number of Prior Continuances",
                "type": "select",
                "required": true,
                "helpText": "How many times has this matter been previously continued?",
                "validation": {
                  "options": [
                    {
                      "value": "0",
                      "label": "None (first request)"
                    },
                    {
                      "value": "1",
                      "label": "One prior continuance"
                    },
                    {
                      "value": "2",
                      "label": "Two prior continuances"
                    },
                    {
                      "value": "3",
                      "label": "Three or more prior continuances"
                    }
                  ]
                }
              },
              {
                "id": "priorContinuanceReason",
                "label": "Reason for Prior Continuance(s)",
                "type": "textarea",
                "placeholder": "If applicable, briefly explain prior continuances...",
                "required": false,
                "helpText": "If there were prior continuances, explain who requested them and why",
                "validation": {
                  "maxLength": 500
                }
              },
              {
                "id": "custodyStatus",
                "label": "Defendant Custody Status",
                "type": "select",
                "required": true,
                "helpText": "Is the defendant currently in custody?",
                "validation": {
                  "options": [
                    {
                      "value": "out_of_custody",
                      "label": "Out of Custody (released)"
                    },
                    {
                      "value": "in_custody",
                      "label": "In Custody (detained)"
                    }
                  ]
                }
              },
              {
                "id": "speedyTrialWaiver",
                "label": "Speedy Trial Time Waiver",
                "type": "select",
                "required": true,
                "helpText": "Will the defendant waive speedy trial time for this continuance?",
                "validation": {
                  "options": [
                    {
                      "value": "waive",
                      "label": "Defendant waives time"
                    },
                    {
                      "value": "no_waive",
                      "label": "Defendant does not waive time"
                    },
                    {
                      "value": "not_applicable",
                      "label": "Not applicable (time already waived)"
                    }
                  ]
                }
              },
              {
                "id": "oppositionPosition",
                "label": "Prosecution Position",
                "type": "select",
                "required": true,
                "helpText": "What is the prosecution's position on this continuance?",
                "validation": {
                  "options": [
                    {
                      "value": "stipulated",
                      "label": "Stipulated (prosecution agrees)"
                    },
                    {
                      "value": "opposed",
                      "label": "Opposed"
                    },
                    {
                      "value": "unknown",
                      "label": "Unknown (not yet contacted)"
                    },
                    {
                      "value": "no_position",
                      "label": "No position taken"
                    }
                  ]
                }
              }
            ],
            "required": true,
            "helpText": "Explain why a continuance is needed"
          },
          {
            "id": "signatureBlock",
            "name": "Signature Block",
            "type": "user-input",
            "order": 7,
            "inputs": [
              {
                "id": "attorneyName",
                "label": "Attorney Name",
                "type": "text",
                "placeholder": "Full name as registered with bar",
                "required": true,
                "helpText": "Your full legal name as it appears on your bar card"
              },
              {
                "id": "firmName",
                "label": "Law Firm / Office Name",
                "type": "text",
                "placeholder": "e.g., Public Defender's Office",
                "required": false,
                "helpText": "Your law firm or office name"
              },
              {
                "id": "address",
                "label": "Business Address",
                "type": "textarea",
                "placeholder": "Street address, City, State ZIP",
                "required": true,
                "helpText": "Your business address for service",
                "validation": {
                  "maxLength": 200
                }
              },
              {
                "id": "phone",
                "label": "Telephone",
                "type": "text",
                "placeholder": "(555) 555-5555",
                "required": true,
                "helpText": "Your business telephone number"
              },
              {
                "id": "email",
                "label": "Email",
                "type": "text",
                "placeholder": "attorney@example.com",
                "required": true,
                "helpText": "Your professional email address"
              }
            ],
            "required": true,
            "helpText": "Enter your professional information for the signature block"
          }
        ],
        "courtSpecificRules": "N.D. Cal.: 14pt font. Double-spaced. Pages numbered at bottom. CM/ECF electronic filing required."
      },
      {
        "jurisdiction": "CA",
        "courtType": "federal",
        "district": "EDCA",
        "sections": [
          {
            "id": "caption",
            "name": "Caption",
            "type": "user-input",
            "order": 1,
            "inputs": [
              {
                "id": "courtName",
                "label": "Court Name",
                "type": "court-name",
                "placeholder": "e.g., Superior Court of California, County of Los Angeles",
                "required": true,
                "helpText": "The full name of the court where the case is pending"
              },
              {
                "id": "caseNumber",
                "label": "Case Number",
                "type": "case-number",
                "placeholder": "e.g., BA123456",
                "required": true,
                "helpText": "The assigned case or docket number"
              },
              {
                "id": "defendantName",
                "label": "Defendant Name",
                "type": "party-name",
                "placeholder": "Full legal name",
                "required": true,
                "helpText": "The defendant's full legal name as it appears in court records"
              }
            ],
            "required": true,
            "helpText": "Enter the court and case information for the document caption"
          },
          {
            "id": "hearingInfo",
            "name": "Hearing Information",
            "type": "user-input",
            "order": 2,
            "inputs": [
              {
                "id": "currentHearingDate",
                "label": "Current Hearing Date",
                "type": "date",
                "required": true,
                "helpText": "The date of the currently scheduled hearing"
              },
              {
                "id": "currentHearingTime",
                "label": "Current Hearing Time",
                "type": "text",
                "placeholder": "e.g., 8:30 AM",
                "required": true,
                "helpText": "The time of the currently scheduled hearing"
              },
              {
                "id": "hearingType",
                "label": "Type of Hearing",
                "type": "select",
                "required": true,
                "helpText": "Select the type of hearing to be continued",
                "validation": {
                  "options": [
                    {
                      "value": "arraignment",
                      "label": "Arraignment"
                    },
                    {
                      "value": "preliminary",
                      "label": "Preliminary Hearing"
                    },
                    {
                      "value": "pretrial",
                      "label": "Pre-Trial Conference"
                    },
                    {
                      "value": "motions",
                      "label": "Motion Hearing"
                    },
                    {
                      "value": "trial",
                      "label": "Trial"
                    },
                    {
                      "value": "sentencing",
                      "label": "Sentencing"
                    },
                    {
                      "value": "probation",
                      "label": "Probation Violation Hearing"
                    },
                    {
                      "value": "other",
                      "label": "Other"
                    }
                  ]
                }
              },
              {
                "id": "requestedDate",
                "label": "Requested New Date",
                "type": "date",
                "required": false,
                "helpText": "The specific date you are requesting, if known. Leave blank if requesting any available date."
              },
              {
                "id": "requestedTimeframe",
                "label": "Requested Timeframe",
                "type": "text",
                "placeholder": "e.g., 30 days, 2 weeks",
                "required": false,
                "helpText": "If no specific date, how much additional time is being requested"
              }
            ],
            "required": true,
            "helpText": "Provide details about the current hearing and requested continuance"
          },
          {
            "id": "reason",
            "name": "Reason for Continuance",
            "type": "user-input",
            "order": 3,
            "inputs": [
              {
                "id": "primaryReason",
                "label": "Primary Reason for Continuance",
                "type": "select",
                "required": true,
                "helpText": "Select the main reason for requesting a continuance",
                "validation": {
                  "options": [
                    {
                      "value": "attorney_unavailable",
                      "label": "Attorney Unavailability (scheduling conflict)"
                    },
                    {
                      "value": "witness_unavailable",
                      "label": "Witness Unavailable"
                    },
                    {
                      "value": "investigation_incomplete",
                      "label": "Investigation Not Complete"
                    },
                    {
                      "value": "discovery_pending",
                      "label": "Discovery Not Yet Received/Reviewed"
                    },
                    {
                      "value": "expert_needed",
                      "label": "Need to Retain/Consult Expert"
                    },
                    {
                      "value": "plea_negotiations",
                      "label": "Ongoing Plea Negotiations"
                    },
                    {
                      "value": "new_counsel",
                      "label": "Recently Retained/Appointed Counsel"
                    },
                    {
                      "value": "medical_emergency",
                      "label": "Medical Emergency or Health Issue"
                    },
                    {
                      "value": "family_emergency",
                      "label": "Family Emergency"
                    },
                    {
                      "value": "conflict_of_interest",
                      "label": "Conflict of Interest Discovered"
                    },
                    {
                      "value": "additional_preparation",
                      "label": "Need Additional Preparation Time"
                    },
                    {
                      "value": "other",
                      "label": "Other Good Cause"
                    }
                  ]
                }
              },
              {
                "id": "reasonExplanation",
                "label": "Detailed Explanation",
                "type": "textarea",
                "placeholder": "Provide specific facts supporting the need for a continuance...",
                "required": true,
                "helpText": "Explain the circumstances in detail. Be specific about dates, names, and factual circumstances.",
                "validation": {
                  "minLength": 50,
                  "maxLength": 2000
                }
              },
              {
                "id": "priorContinuances",
                "label": "Number of Prior Continuances",
                "type": "select",
                "required": true,
                "helpText": "How many times has this matter been previously continued?",
                "validation": {
                  "options": [
                    {
                      "value": "0",
                      "label": "None (first request)"
                    },
                    {
                      "value": "1",
                      "label": "One prior continuance"
                    },
                    {
                      "value": "2",
                      "label": "Two prior continuances"
                    },
                    {
                      "value": "3",
                      "label": "Three or more prior continuances"
                    }
                  ]
                }
              },
              {
                "id": "priorContinuanceReason",
                "label": "Reason for Prior Continuance(s)",
                "type": "textarea",
                "placeholder": "If applicable, briefly explain prior continuances...",
                "required": false,
                "helpText": "If there were prior continuances, explain who requested them and why",
                "validation": {
                  "maxLength": 500
                }
              },
              {
                "id": "custodyStatus",
                "label": "Defendant Custody Status",
                "type": "select",
                "required": true,
                "helpText": "Is the defendant currently in custody?",
                "validation": {
                  "options": [
                    {
                      "value": "out_of_custody",
                      "label": "Out of Custody (released)"
                    },
                    {
                      "value": "in_custody",
                      "label": "In Custody (detained)"
                    }
                  ]
                }
              },
              {
                "id": "speedyTrialWaiver",
                "label": "Speedy Trial Time Waiver",
                "type": "select",
                "required": true,
                "helpText": "Will the defendant waive speedy trial time for this continuance?",
                "validation": {
                  "options": [
                    {
                      "value": "waive",
                      "label": "Defendant waives time"
                    },
                    {
                      "value": "no_waive",
                      "label": "Defendant does not waive time"
                    },
                    {
                      "value": "not_applicable",
                      "label": "Not applicable (time already waived)"
                    }
                  ]
                }
              },
              {
                "id": "oppositionPosition",
                "label": "Prosecution Position",
                "type": "select",
                "required": true,
                "helpText": "What is the prosecution's position on this continuance?",
                "validation": {
                  "options": [
                    {
                      "value": "stipulated",
                      "label": "Stipulated (prosecution agrees)"
                    },
                    {
                      "value": "opposed",
                      "label": "Opposed"
                    },
                    {
                      "value": "unknown",
                      "label": "Unknown (not yet contacted)"
                    },
                    {
                      "value": "no_position",
                      "label": "No position taken"
                    }
                  ]
                }
              }
            ],
            "required": true,
            "helpText": "Explain why a continuance is needed"
          },
          {
            "id": "signatureBlock",
            "name": "Signature Block",
            "type": "user-input",
            "order": 7,
            "inputs": [
              {
                "id": "attorneyName",
                "label": "Attorney Name",
                "type": "text",
                "placeholder": "Full name as registered with bar",
                "required": true,
                "helpText": "Your full legal name as it appears on your bar card"
              },
              {
                "id": "firmName",
                "label": "Law Firm / Office Name",
                "type": "text",
                "placeholder": "e.g., Public Defender's Office",
                "required": false,
                "helpText": "Your law firm or office name"
              },
              {
                "id": "address",
                "label": "Business Address",
                "type": "textarea",
                "placeholder": "Street address, City, State ZIP",
                "required": true,
                "helpText": "Your business address for service",
                "validation": {
                  "maxLength": 200
                }
              },
              {
                "id": "phone",
                "label": "Telephone",
                "type": "text",
                "placeholder": "(555) 555-5555",
                "required": true,
                "helpText": "Your business telephone number"
              },
              {
                "id": "email",
                "label": "Email",
                "type": "text",
                "placeholder": "attorney@example.com",
                "required": true,
                "helpText": "Your professional email address"
              }
            ],
            "required": true,
            "helpText": "Enter your professional information for the signature block"
          }
        ],
        "courtSpecificRules": "E.D. Cal. L.R. 130(b): 12pt font. Double-spaced. Pages numbered at bottom."
      },
      {
        "jurisdiction": "CA",
        "courtType": "federal",
        "district": "SDCA",
        "sections": [
          {
            "id": "caption",
            "name": "Caption",
            "type": "user-input",
            "order": 1,
            "inputs": [
              {
                "id": "courtName",
                "label": "Court Name",
                "type": "court-name",
                "placeholder": "e.g., Superior Court of California, County of Los Angeles",
                "required": true,
                "helpText": "The full name of the court where the case is pending"
              },
              {
                "id": "caseNumber",
                "label": "Case Number",
                "type": "case-number",
                "placeholder": "e.g., BA123456",
                "required": true,
                "helpText": "The assigned case or docket number"
              },
              {
                "id": "defendantName",
                "label": "Defendant Name",
                "type": "party-name",
                "placeholder": "Full legal name",
                "required": true,
                "helpText": "The defendant's full legal name as it appears in court records"
              }
            ],
            "required": true,
            "helpText": "Enter the court and case information for the document caption"
          },
          {
            "id": "hearingInfo",
            "name": "Hearing Information",
            "type": "user-input",
            "order": 2,
            "inputs": [
              {
                "id": "currentHearingDate",
                "label": "Current Hearing Date",
                "type": "date",
                "required": true,
                "helpText": "The date of the currently scheduled hearing"
              },
              {
                "id": "currentHearingTime",
                "label": "Current Hearing Time",
                "type": "text",
                "placeholder": "e.g., 8:30 AM",
                "required": true,
                "helpText": "The time of the currently scheduled hearing"
              },
              {
                "id": "hearingType",
                "label": "Type of Hearing",
                "type": "select",
                "required": true,
                "helpText": "Select the type of hearing to be continued",
                "validation": {
                  "options": [
                    {
                      "value": "arraignment",
                      "label": "Arraignment"
                    },
                    {
                      "value": "preliminary",
                      "label": "Preliminary Hearing"
                    },
                    {
                      "value": "pretrial",
                      "label": "Pre-Trial Conference"
                    },
                    {
                      "value": "motions",
                      "label": "Motion Hearing"
                    },
                    {
                      "value": "trial",
                      "label": "Trial"
                    },
                    {
                      "value": "sentencing",
                      "label": "Sentencing"
                    },
                    {
                      "value": "probation",
                      "label": "Probation Violation Hearing"
                    },
                    {
                      "value": "other",
                      "label": "Other"
                    }
                  ]
                }
              },
              {
                "id": "requestedDate",
                "label": "Requested New Date",
                "type": "date",
                "required": false,
                "helpText": "The specific date you are requesting, if known. Leave blank if requesting any available date."
              },
              {
                "id": "requestedTimeframe",
                "label": "Requested Timeframe",
                "type": "text",
                "placeholder": "e.g., 30 days, 2 weeks",
                "required": false,
                "helpText": "If no specific date, how much additional time is being requested"
              }
            ],
            "required": true,
            "helpText": "Provide details about the current hearing and requested continuance"
          },
          {
            "id": "reason",
            "name": "Reason for Continuance",
            "type": "user-input",
            "order": 3,
            "inputs": [
              {
                "id": "primaryReason",
                "label": "Primary Reason for Continuance",
                "type": "select",
                "required": true,
                "helpText": "Select the main reason for requesting a continuance",
                "validation": {
                  "options": [
                    {
                      "value": "attorney_unavailable",
                      "label": "Attorney Unavailability (scheduling conflict)"
                    },
                    {
                      "value": "witness_unavailable",
                      "label": "Witness Unavailable"
                    },
                    {
                      "value": "investigation_incomplete",
                      "label": "Investigation Not Complete"
                    },
                    {
                      "value": "discovery_pending",
                      "label": "Discovery Not Yet Received/Reviewed"
                    },
                    {
                      "value": "expert_needed",
                      "label": "Need to Retain/Consult Expert"
                    },
                    {
                      "value": "plea_negotiations",
                      "label": "Ongoing Plea Negotiations"
                    },
                    {
                      "value": "new_counsel",
                      "label": "Recently Retained/Appointed Counsel"
                    },
                    {
                      "value": "medical_emergency",
                      "label": "Medical Emergency or Health Issue"
                    },
                    {
                      "value": "family_emergency",
                      "label": "Family Emergency"
                    },
                    {
                      "value": "conflict_of_interest",
                      "label": "Conflict of Interest Discovered"
                    },
                    {
                      "value": "additional_preparation",
                      "label": "Need Additional Preparation Time"
                    },
                    {
                      "value": "other",
                      "label": "Other Good Cause"
                    }
                  ]
                }
              },
              {
                "id": "reasonExplanation",
                "label": "Detailed Explanation",
                "type": "textarea",
                "placeholder": "Provide specific facts supporting the need for a continuance...",
                "required": true,
                "helpText": "Explain the circumstances in detail. Be specific about dates, names, and factual circumstances.",
                "validation": {
                  "minLength": 50,
                  "maxLength": 2000
                }
              },
              {
                "id": "priorContinuances",
                "label": "Number of Prior Continuances",
                "type": "select",
                "required": true,
                "helpText": "How many times has this matter been previously continued?",
                "validation": {
                  "options": [
                    {
                      "value": "0",
                      "label": "None (first request)"
                    },
                    {
                      "value": "1",
                      "label": "One prior continuance"
                    },
                    {
                      "value": "2",
                      "label": "Two prior continuances"
                    },
                    {
                      "value": "3",
                      "label": "Three or more prior continuances"
                    }
                  ]
                }
              },
              {
                "id": "priorContinuanceReason",
                "label": "Reason for Prior Continuance(s)",
                "type": "textarea",
                "placeholder": "If applicable, briefly explain prior continuances...",
                "required": false,
                "helpText": "If there were prior continuances, explain who requested them and why",
                "validation": {
                  "maxLength": 500
                }
              },
              {
                "id": "custodyStatus",
                "label": "Defendant Custody Status",
                "type": "select",
                "required": true,
                "helpText": "Is the defendant currently in custody?",
                "validation": {
                  "options": [
                    {
                      "value": "out_of_custody",
                      "label": "Out of Custody (released)"
                    },
                    {
                      "value": "in_custody",
                      "label": "In Custody (detained)"
                    }
                  ]
                }
              },
              {
                "id": "speedyTrialWaiver",
                "label": "Speedy Trial Time Waiver",
                "type": "select",
                "required": true,
                "helpText": "Will the defendant waive speedy trial time for this continuance?",
                "validation": {
                  "options": [
                    {
                      "value": "waive",
                      "label": "Defendant waives time"
                    },
                    {
                      "value": "no_waive",
                      "label": "Defendant does not waive time"
                    },
                    {
                      "value": "not_applicable",
                      "label": "Not applicable (time already waived)"
                    }
                  ]
                }
              },
              {
                "id": "oppositionPosition",
                "label": "Prosecution Position",
                "type": "select",
                "required": true,
                "helpText": "What is the prosecution's position on this continuance?",
                "validation": {
                  "options": [
                    {
                      "value": "stipulated",
                      "label": "Stipulated (prosecution agrees)"
                    },
                    {
                      "value": "opposed",
                      "label": "Opposed"
                    },
                    {
                      "value": "unknown",
                      "label": "Unknown (not yet contacted)"
                    },
                    {
                      "value": "no_position",
                      "label": "No position taken"
                    }
                  ]
                }
              }
            ],
            "required": true,
            "helpText": "Explain why a continuance is needed"
          },
          {
            "id": "signatureBlock",
            "name": "Signature Block",
            "type": "user-input",
            "order": 7,
            "inputs": [
              {
                "id": "attorneyName",
                "label": "Attorney Name",
                "type": "text",
                "placeholder": "Full name as registered with bar",
                "required": true,
                "helpText": "Your full legal name as it appears on your bar card"
              },
              {
                "id": "firmName",
                "label": "Law Firm / Office Name",
                "type": "text",
                "placeholder": "e.g., Public Defender's Office",
                "required": false,
                "helpText": "Your law firm or office name"
              },
              {
                "id": "address",
                "label": "Business Address",
                "type": "textarea",
                "placeholder": "Street address, City, State ZIP",
                "required": true,
                "helpText": "Your business address for service",
                "validation": {
                  "maxLength": 200
                }
              },
              {
                "id": "phone",
                "label": "Telephone",
                "type": "text",
                "placeholder": "(555) 555-5555",
                "required": true,
                "helpText": "Your business telephone number"
              },
              {
                "id": "email",
                "label": "Email",
                "type": "text",
                "placeholder": "attorney@example.com",
                "required": true,
                "helpText": "Your professional email address"
              }
            ],
            "required": true,
            "helpText": "Enter your professional information for the signature block"
          }
        ],
        "courtSpecificRules": "S.D. Cal.: 14pt font. Double-spaced. Pages numbered at bottom. CM/ECF electronic filing required."
      }
    ],
    "estimatedCompletionTime": "10-15 minutes",
    "difficultyLevel": "basic",
    "requiresAttorneyVerification": true,
    "supportedJurisdictions": [
      "CA",
      "NY",
      "TX",
      "FL",
      "PA",
      "IL",
      "OH",
      "GA",
      "NC",
      "MI",
      "NJ",
      "VA",
      "WA",
      "AZ",
      "MA",
      "TN",
      "IN",
      "MD",
      "MO",
      "WI",
      "CO",
      "MN",
      "SC",
      "AL",
      "LA",
      "KY",
      "OR",
      "OK",
      "CT",
      "UT",
      "IA",
      "NV",
      "AR",
      "MS",
      "KS",
      "NM",
      "NE",
      "ID",
      "AK",
      "DE",
      "HI",
      "ME",
      "MT",
      "NH",
      "ND",
      "RI",
      "SD",
      "VT",
      "WV",
      "WY",
      "DC",
      "CACD",
      "NDCA",
      "EDCA",
      "SDCA",
      "SDNY",
      "EDNY",
      "NDNY",
      "WDNY",
      "TXND",
      "TXSD",
      "TXED",
      "TXWD",
      "FLSD",
      "FLMD",
      "FLND",
      "PAED",
      "PAMD",
      "PAWD",
      "ILND",
      "ILCD",
      "ILSD",
      "OHND",
      "OHSD",
      "GAND",
      "GAMD",
      "GASD",
      "EDNC",
      "MDNC",
      "WDNC",
      "EDMI",
      "WDMI",
      "DNJ",
      "EDVA",
      "WDVA",
      "EDWA",
      "WDWA",
      "DAZ",
      "DMA",
      "EDTN",
      "MDTN",
      "WDTN",
      "NDIN",
      "SDIN",
      "DMD",
      "EDMO",
      "WDMO",
      "EDWI",
      "WDWI",
      "DCO",
      "DMN",
      "DSC",
      "NDAL",
      "MDAL",
      "SDAL",
      "EDLA",
      "MDLA",
      "WDLA",
      "EDKY",
      "WDKY",
      "DOR",
      "NDOK",
      "EDOK",
      "WDOK",
      "DCT",
      "DUT",
      "NDIA",
      "SDIA",
      "DNV",
      "EDAR",
      "WDAR",
      "NDMS",
      "SDMS",
      "DKS",
      "DNM",
      "DNE",
      "DID",
      "DAK",
      "DDE",
      "DHI",
      "DME",
      "DMT",
      "DNH",
      "DND",
      "DRI",
      "DSD",
      "DVT",
      "NDWV",
      "SDWV",
      "DWY",
      "DDC"
    ]
  },
  {
    "id": "bond-motion-eoir",
    "name": "Motion for Bond Redetermination",
    "category": "immigration",
    "description": "Request a bond redetermination hearing in immigration court for a detained respondent. This motion asks the Immigration Judge to set, reduce, or eliminate the bond amount, arguing that the respondent is neither a flight risk nor a danger to the community. Governed by INA § 236(a), 8 C.F.R. § 1236.1(d), and Matter of Guerra, 24 I&N Dec. 37 (BIA 2006).",
    "version": "1.0.0",
    "lastUpdated": "2025-01-01T00:00:00.000Z",
    "estimatedCompletionTime": "25-35 minutes",
    "difficultyLevel": "intermediate",
    "requiresAttorneyVerification": true,
    "supportedJurisdictions": [
      "EOIR"
    ],
    "baseSections": [
      {
        "id": "caption",
        "name": "Case Caption",
        "type": "user-input",
        "order": 1,
        "required": true,
        "helpText": "Enter the immigration court and case information for the caption.",
        "inputs": [
          {
            "id": "immigrationCourt",
            "label": "Immigration Court",
            "type": "select",
            "required": true,
            "helpText": "Select the EOIR immigration court where the case is pending.",
            "validation": {
              "options": [
                {
                  "value": "arlington",
                  "label": "Arlington Immigration Court"
                },
                {
                  "value": "atlanta",
                  "label": "Atlanta Immigration Court"
                },
                {
                  "value": "baltimore",
                  "label": "Baltimore Immigration Court"
                },
                {
                  "value": "boston",
                  "label": "Boston Immigration Court"
                },
                {
                  "value": "buffalo",
                  "label": "Buffalo Immigration Court"
                },
                {
                  "value": "charlotte",
                  "label": "Charlotte Immigration Court"
                },
                {
                  "value": "chicago",
                  "label": "Chicago Immigration Court"
                },
                {
                  "value": "cleveland",
                  "label": "Cleveland Immigration Court"
                },
                {
                  "value": "dallas",
                  "label": "Dallas Immigration Court"
                },
                {
                  "value": "denver",
                  "label": "Denver Immigration Court"
                },
                {
                  "value": "detroit",
                  "label": "Detroit Immigration Court"
                },
                {
                  "value": "el_paso",
                  "label": "El Paso Immigration Court"
                },
                {
                  "value": "harlingen",
                  "label": "Harlingen Immigration Court"
                },
                {
                  "value": "houston",
                  "label": "Houston Immigration Court"
                },
                {
                  "value": "los_angeles",
                  "label": "Los Angeles Immigration Court"
                },
                {
                  "value": "memphis",
                  "label": "Memphis Immigration Court"
                },
                {
                  "value": "miami",
                  "label": "Miami Immigration Court"
                },
                {
                  "value": "newark",
                  "label": "Newark Immigration Court"
                },
                {
                  "value": "new_orleans",
                  "label": "New Orleans Immigration Court"
                },
                {
                  "value": "new_york_broadway",
                  "label": "New York City (Broadway) Immigration Court"
                },
                {
                  "value": "new_york_varick",
                  "label": "New York City (Varick) Immigration Court"
                },
                {
                  "value": "orlando",
                  "label": "Orlando Immigration Court"
                },
                {
                  "value": "philadelphia",
                  "label": "Philadelphia Immigration Court"
                },
                {
                  "value": "phoenix",
                  "label": "Phoenix Immigration Court"
                },
                {
                  "value": "portland",
                  "label": "Portland Immigration Court"
                },
                {
                  "value": "san_antonio",
                  "label": "San Antonio Immigration Court"
                },
                {
                  "value": "san_francisco",
                  "label": "San Francisco Immigration Court"
                },
                {
                  "value": "seattle",
                  "label": "Seattle Immigration Court"
                },
                {
                  "value": "other",
                  "label": "Other Immigration Court"
                }
              ]
            }
          },
          {
            "id": "immigrationCourtOther",
            "label": "Other Immigration Court Name",
            "type": "text",
            "required": false,
            "placeholder": "Enter court name if not listed above",
            "helpText": "Specify the court name if you selected 'Other'."
          },
          {
            "id": "respondentName",
            "label": "Respondent Name",
            "type": "party-name",
            "required": true,
            "placeholder": "Full legal name of respondent",
            "helpText": "The individual in removal proceedings (not 'Defendant')."
          },
          {
            "id": "aNumber",
            "label": "A-Number",
            "type": "a-number",
            "required": true,
            "placeholder": "XXX-XXX-XXX",
            "helpText": "The respondent's Alien Registration Number assigned by DHS.",
            "validation": {
              "pattern": "^\\d{3}-?\\d{3}-?\\d{3}$"
            }
          },
          {
            "id": "proceedingType",
            "label": "Proceeding Type",
            "type": "select",
            "required": true,
            "helpText": "Type of immigration proceeding.",
            "validation": {
              "options": [
                {
                  "value": "removal",
                  "label": "Removal Proceedings (INA § 240)"
                },
                {
                  "value": "deportation",
                  "label": "Deportation Proceedings (INA § 242, pre-IIRIRA)"
                },
                {
                  "value": "exclusion",
                  "label": "Exclusion Proceedings (INA § 236, pre-IIRIRA)"
                },
                {
                  "value": "bond",
                  "label": "Bond Proceedings (INA § 236)"
                },
                {
                  "value": "withholding_only",
                  "label": "Withholding-Only Proceedings (8 CFR 1208.2(c)(2))"
                }
              ]
            }
          }
        ]
      },
      {
        "id": "detentionInfo",
        "name": "Detention Information",
        "type": "user-input",
        "order": 2,
        "required": true,
        "helpText": "Provide details about the respondent's current detention.",
        "inputs": [
          {
            "id": "detentionFacility",
            "label": "Detention Facility",
            "type": "text",
            "required": true,
            "placeholder": "Name and location of ICE detention facility",
            "helpText": "Name and location of ICE detention facility."
          },
          {
            "id": "dateOfArrest",
            "label": "Date of Arrest",
            "type": "date",
            "required": true,
            "helpText": "Date respondent was taken into ICE custody."
          },
          {
            "id": "currentBondAmount",
            "label": "Current Bond Amount",
            "type": "select",
            "required": true,
            "helpText": "Current bond status or amount set by DHS or the Immigration Judge.",
            "validation": {
              "options": [
                {
                  "value": "no_bond_set",
                  "label": "No bond set (detained without bond)"
                },
                {
                  "value": "1500",
                  "label": "$1,500"
                },
                {
                  "value": "2500",
                  "label": "$2,500"
                },
                {
                  "value": "5000",
                  "label": "$5,000"
                },
                {
                  "value": "7500",
                  "label": "$7,500"
                },
                {
                  "value": "10000",
                  "label": "$10,000"
                },
                {
                  "value": "15000",
                  "label": "$15,000"
                },
                {
                  "value": "20000",
                  "label": "$20,000"
                },
                {
                  "value": "25000",
                  "label": "$25,000"
                },
                {
                  "value": "50000",
                  "label": "$50,000"
                },
                {
                  "value": "75000",
                  "label": "$75,000"
                },
                {
                  "value": "100000",
                  "label": "$100,000"
                },
                {
                  "value": "over_100000",
                  "label": "Over $100,000"
                },
                {
                  "value": "mandatory_detention",
                  "label": "Mandatory detention (INA § 236(c))"
                }
              ]
            }
          },
          {
            "id": "requestedBondAmount",
            "label": "Requested Bond Amount",
            "type": "select",
            "required": true,
            "helpText": "Bond amount requested by the respondent.",
            "validation": {
              "options": [
                {
                  "value": "release_on_recognizance",
                  "label": "Release on own recognizance"
                },
                {
                  "value": "1500",
                  "label": "$1,500"
                },
                {
                  "value": "2500",
                  "label": "$2,500"
                },
                {
                  "value": "5000",
                  "label": "$5,000"
                },
                {
                  "value": "7500",
                  "label": "$7,500"
                },
                {
                  "value": "10000",
                  "label": "$10,000"
                },
                {
                  "value": "15000",
                  "label": "$15,000"
                },
                {
                  "value": "20000",
                  "label": "$20,000"
                },
                {
                  "value": "other_amount",
                  "label": "Other amount"
                }
              ]
            }
          },
          {
            "id": "requestedBondAmountOther",
            "label": "Other Requested Bond Amount",
            "type": "text",
            "required": false,
            "placeholder": "Enter requested bond amount",
            "helpText": "Specify the requested bond amount if you selected 'Other amount'."
          },
          {
            "id": "priorBondHearing",
            "label": "Prior Bond Hearing",
            "type": "select",
            "required": true,
            "helpText": "Has a prior bond hearing been held in this case?",
            "validation": {
              "options": [
                {
                  "value": "no",
                  "label": "No prior bond hearing"
                },
                {
                  "value": "yes_denied",
                  "label": "Yes - bond denied"
                },
                {
                  "value": "yes_set_higher",
                  "label": "Yes - bond set at higher amount"
                },
                {
                  "value": "yes_reduced",
                  "label": "Yes - bond previously reduced"
                }
              ]
            }
          },
          {
            "id": "mandatoryDetentionChallenge",
            "label": "Mandatory Detention Challenge",
            "type": "select",
            "required": true,
            "helpText": "If applicable, indicate the basis for challenging mandatory detention.",
            "validation": {
              "options": [
                {
                  "value": "not_applicable",
                  "label": "Not applicable"
                },
                {
                  "value": "misidentified_236c",
                  "label": "Respondent misidentified as mandatory detention"
                },
                {
                  "value": "joseph_hearing",
                  "label": "Joseph hearing requested (reasonable cause)"
                },
                {
                  "value": "changed_circumstances",
                  "label": "Changed circumstances since last hearing"
                }
              ]
            }
          }
        ]
      },
      {
        "id": "filingInfo",
        "name": "Filing Information",
        "type": "user-input",
        "order": 3,
        "required": true,
        "helpText": "Specify the filing method and hearing details.",
        "inputs": [
          {
            "id": "filingMethod",
            "label": "Filing Method",
            "type": "select",
            "required": true,
            "helpText": "ECAS e-filing is mandatory for attorneys. Paper filing may be used where ECAS is unavailable.",
            "validation": {
              "options": [
                {
                  "value": "ecas",
                  "label": "ECAS E-Filing (Electronic)"
                },
                {
                  "value": "paper",
                  "label": "Paper Filing"
                }
              ]
            }
          },
          {
            "id": "hearingDate",
            "label": "Bond Hearing Date",
            "type": "date",
            "required": false,
            "helpText": "Date of scheduled bond hearing, if set."
          },
          {
            "id": "opposingCounsel",
            "label": "DHS Trial Attorney",
            "type": "text",
            "required": false,
            "placeholder": "DHS Trial Attorney name",
            "helpText": "DHS Trial Attorney name, if known."
          }
        ]
      },
      {
        "id": "respondentBackground",
        "name": "Respondent's Background",
        "type": "user-input",
        "order": 4,
        "required": true,
        "helpText": "Provide background information about the respondent to support the bond request.",
        "inputs": [
          {
            "id": "immigrationStatus",
            "label": "Immigration Status",
            "type": "select",
            "required": true,
            "helpText": "Respondent's immigration status at the time of arrest.",
            "validation": {
              "options": [
                {
                  "value": "lpr",
                  "label": "Lawful Permanent Resident"
                },
                {
                  "value": "visa_holder",
                  "label": "Visa holder"
                },
                {
                  "value": "asylee",
                  "label": "Asylee/Refugee"
                },
                {
                  "value": "tps",
                  "label": "TPS holder"
                },
                {
                  "value": "daca",
                  "label": "DACA recipient"
                },
                {
                  "value": "undocumented",
                  "label": "Undocumented"
                },
                {
                  "value": "other",
                  "label": "Other status"
                }
              ]
            }
          },
          {
            "id": "yearsInUS",
            "label": "Years in the United States",
            "type": "select",
            "required": true,
            "helpText": "Approximate length of time the respondent has resided in the United States.",
            "validation": {
              "options": [
                {
                  "value": "less_1",
                  "label": "Less than 1 year"
                },
                {
                  "value": "1_5",
                  "label": "1-5 years"
                },
                {
                  "value": "5_10",
                  "label": "5-10 years"
                },
                {
                  "value": "10_20",
                  "label": "10-20 years"
                },
                {
                  "value": "over_20",
                  "label": "Over 20 years"
                }
              ]
            }
          },
          {
            "id": "familyTies",
            "label": "Family Ties",
            "type": "textarea",
            "required": true,
            "placeholder": "Describe family ties in the US including US citizen/LPR family members, dependents, etc.",
            "helpText": "Describe family ties in the US including US citizen/LPR family members, dependents, etc.",
            "validation": {
              "minLength": 50,
              "maxLength": 2000
            }
          },
          {
            "id": "employmentHistory",
            "label": "Employment History",
            "type": "textarea",
            "required": true,
            "placeholder": "Describe employment history and current/prospective employment",
            "helpText": "Describe employment history and current/prospective employment.",
            "validation": {
              "minLength": 30,
              "maxLength": 1500
            }
          },
          {
            "id": "communityTies",
            "label": "Community Ties",
            "type": "textarea",
            "required": false,
            "placeholder": "Describe community ties: property ownership, church, organizations, etc.",
            "helpText": "Describe community ties: property ownership, church, organizations, etc.",
            "validation": {
              "maxLength": 1500
            }
          },
          {
            "id": "criminalHistory",
            "label": "Criminal History",
            "type": "select",
            "required": true,
            "helpText": "Respondent's criminal history, if any.",
            "validation": {
              "options": [
                {
                  "value": "none",
                  "label": "No criminal history"
                },
                {
                  "value": "minor_offenses",
                  "label": "Minor offenses only (traffic, misdemeanors)"
                },
                {
                  "value": "prior_conviction",
                  "label": "Prior conviction(s)"
                },
                {
                  "value": "pending_charges",
                  "label": "Pending criminal charges"
                }
              ]
            }
          },
          {
            "id": "criminalHistoryDetails",
            "label": "Criminal History Details",
            "type": "textarea",
            "required": false,
            "placeholder": "If any criminal history, provide details including dispositions",
            "helpText": "If any criminal history, provide details including dispositions.",
            "validation": {
              "maxLength": 2000
            }
          },
          {
            "id": "reliefSought",
            "label": "Relief Sought",
            "type": "select",
            "required": true,
            "helpText": "Form of relief from removal being pursued by the respondent.",
            "validation": {
              "options": [
                {
                  "value": "asylum",
                  "label": "Asylum"
                },
                {
                  "value": "withholding",
                  "label": "Withholding of Removal"
                },
                {
                  "value": "cat",
                  "label": "CAT Protection"
                },
                {
                  "value": "cancellation_lpr",
                  "label": "Cancellation (LPR)"
                },
                {
                  "value": "cancellation_non_lpr",
                  "label": "Cancellation (Non-LPR)"
                },
                {
                  "value": "adjustment",
                  "label": "Adjustment of Status"
                },
                {
                  "value": "voluntary_departure",
                  "label": "Voluntary Departure"
                },
                {
                  "value": "other",
                  "label": "Other relief"
                }
              ]
            }
          }
        ]
      },
      {
        "id": "signatureBlock",
        "name": "Signature Block",
        "type": "user-input",
        "order": 8,
        "required": true,
        "helpText": "Enter the attorney's information for the signature block.",
        "inputs": [
          {
            "id": "attorneyName",
            "label": "Attorney Name",
            "type": "party-name",
            "required": true,
            "placeholder": "Full legal name"
          },
          {
            "id": "barNumber",
            "label": "State Bar Number",
            "type": "text",
            "required": true,
            "placeholder": "Bar number"
          },
          {
            "id": "firmName",
            "label": "Law Firm / Organization",
            "type": "text",
            "required": false,
            "placeholder": "Firm or organization name"
          },
          {
            "id": "eoirNumber",
            "label": "EOIR Attorney ID Number",
            "type": "text",
            "required": false,
            "placeholder": "EOIR registration number",
            "helpText": "EOIR Attorney ID number."
          },
          {
            "id": "address",
            "label": "Mailing Address",
            "type": "textarea",
            "required": true,
            "placeholder": "Street address\nCity, State ZIP"
          },
          {
            "id": "phone",
            "label": "Telephone",
            "type": "text",
            "required": true,
            "placeholder": "(555) 123-4567"
          },
          {
            "id": "email",
            "label": "Email Address",
            "type": "text",
            "required": true,
            "placeholder": "attorney@example.com"
          },
          {
            "id": "signingDate",
            "label": "Date",
            "type": "date",
            "required": true,
            "helpText": "Date the motion is signed."
          }
        ]
      }
    ]
  }
];

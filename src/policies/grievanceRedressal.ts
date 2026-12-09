import type { PolicyDocument } from './types';

export const grievanceRedressalPolicy: PolicyDocument = {
  "slug": "grievance-redressal",
  "fileName": "grievance-redressal.md",
  "title": "Grievance Redressal Policy",
  "category": "CUSTOMER_POLICY",
  "version": "1.0.0",
  "lastUpdated": "2026-12-09",
  "summary": "Consumer Protection (E-Commerce) Rules grievance officer escalation and resolution process.",
  "sections": [
    {
      "id": "overview",
      "heading": "Overview",
      "blocks": [
        {
          "type": "paragraph",
          "text": "In compliance with the **Consumer Protection Act, 2019**, the **Consumer Protection (E-Commerce) Rules, 2020**, and applicable Indian IT and data protection regulations, we maintain a structured Grievance Redressal mechanism."
        }
      ]
    },
    {
      "id": "1-grievance-officer-details",
      "heading": "1. Grievance Officer Details",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Name:** `[GRIEVANCE_OFFICER_NAME]`",
            "**Designation:** Grievance Officer, `[REGISTERED_COMPANY_NAME]`",
            "**Email:** `[GRIEVANCE_OFFICER_EMAIL]`",
            "**Telephone:** `[GRIEVANCE_OFFICER_PHONE]`",
            "**Address:** `[REGISTERED_OFFICE_ADDRESS]`"
          ]
        }
      ]
    },
    {
      "id": "2-how-to-submit-a-complaint",
      "heading": "2. How to Submit a Complaint",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Level 1 — Customer Support:** Submit a ticket via **Help & Support** in the app/website or email `[SUPPORT_EMAIL]` with your Booking Reference / Payment ID.",
            "**Level 2 — Escalation to Grievance Officer:** If your concern is not resolved satisfactorily at Level 1, escalate to the Grievance Officer quoting your Support Ticket Reference."
          ]
        }
      ]
    },
    {
      "id": "3-statutory-acknowledgement-redressal-timelines-india",
      "heading": "3. Statutory Acknowledgement & Redressal Timelines (India)",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Complaint Reference Number:** Every complaint is assigned a unique tracking reference number.",
            "**Acknowledgement:** Within **48 hours** of receipt of the complaint, as required under the Consumer Protection (E-Commerce) Rules, 2020.",
            "**Resolution:** Within **1 month (30 days)** from the date of receipt of the complaint."
          ]
        }
      ]
    }
  ]
};

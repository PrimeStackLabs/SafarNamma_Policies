import type { PolicyDocument } from './types';

export const partnerTermsPolicy: PolicyDocument = {
  "slug": "partner-terms",
  "fileName": "partner-terms.md",
  "title": "Vendor & Travel Partner Terms",
  "category": "PARTNER_POLICY",
  "version": "1.0.0",
  "lastUpdated": "2026-12-09",
  "summary": "Onboarding, inventory parity, commission settlements, and SLA obligations for travel partners.",
  "sections": [
    {
      "id": "overview",
      "heading": "Overview",
      "blocks": [
        {
          "type": "paragraph",
          "text": "These Partner Terms govern travel suppliers, hotels, airline consolidators, bus operators, cab operators, and activity providers (\"Partner\") integrating with **we** (`[REGISTERED_COMPANY_NAME]`)."
        }
      ]
    },
    {
      "id": "1-partner-registration-verification",
      "heading": "1. Partner Registration & Verification",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Partners must complete business identity verification (KYC, GSTIN/tax registration, operating licenses, and bank settlement details) before being linked to live travel services in we Admin Dashboard."
        }
      ]
    },
    {
      "id": "2-service-listings-pricing-booking-acceptance",
      "heading": "2. Service Listings, Pricing & Booking Acceptance",
      "blocks": [
        {
          "type": "list",
          "items": [
            "Partners must provide accurate inventory, room/seat availability, fare rules, and tax disclosures.",
            "Confirmed bookings accepted via API or Partner Portal must be honored without undisclosed surcharges."
          ]
        }
      ]
    },
    {
      "id": "3-cancellations-refunds-service-standards",
      "heading": "3. Cancellations, Refunds & Service Standards",
      "blocks": [
        {
          "type": "list",
          "items": [
            "Partners must honor their published cancellation slabs and process approved refunds promptly so we can settle customer refunds within statutory timelines.",
            "Persistent booking failures, overbooking, or API downtime may result in immediate **Unlinking** or suspension of the Partner's service from us."
          ]
        }
      ]
    },
    {
      "id": "4-commissions-settlements",
      "heading": "4. Commissions & Settlements",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Commission percentages, tax deductions (TDS/TCS/GST where applicable), and settlement cycles are governed by the commercial addendum agreed between we and the Partner and tracked in we Financial Management ledger."
        }
      ]
    },
    {
      "id": "5-data-protection-confidentiality",
      "heading": "5. Data Protection & Confidentiality",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Partners receive customer passenger data strictly for booking fulfillment and must protect it under applicable Indian data protection law, without unauthorized marketing reuse or third-party resale."
        }
      ]
    },
    {
      "id": "6-dispute-handling-suspension-termination",
      "heading": "6. Dispute Handling, Suspension & Termination",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Disputes are governed by Indian law with jurisdiction at **[JURISDICTION_CITY_AND_STATE]**. we may unlink or terminate a Partner immediately for fraud, regulatory non-compliance, or material breach while preserving historical booking and settlement obligations."
        }
      ]
    }
  ]
};

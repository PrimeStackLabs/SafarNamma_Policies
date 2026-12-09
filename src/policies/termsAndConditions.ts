import type { PolicyDocument } from './types';

export const termsAndConditionsPolicy: PolicyDocument = {
  "slug": "terms-and-conditions",
  "fileName": "terms-and-conditions.md",
  "title": "Terms & Conditions",
  "category": "CUSTOMER_POLICY",
  "version": "1.0.0",
  "lastUpdated": "2026-12-09",
  "summary": "Platform eligibility, booking rules, pricing, liabilities, and dispute resolution.",
  "sections": [
    {
      "id": "overview",
      "heading": "Overview",
      "blocks": [
        {
          "type": "blockquote",
          "text": "**Legal Review Notice:** This document reflects the operational architecture of our services. Unresolved configuration placeholders (e.g., `[REGISTERED_COMPANY_NAME]`) must be replaced via Admin Legal Configuration and reviewed by qualified legal counsel before production publication."
        }
      ]
    },
    {
      "id": "1-introduction-platform-identification",
      "heading": "1. Introduction & Platform Identification",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Welcome to **we** (\"Platform\"), operated by **[REGISTERED_COMPANY_NAME]** (CIN: `[CIN_NUMBER]`, GSTIN: `[GSTIN_NUMBER]`), having its registered office at **[REGISTERED_OFFICE_ADDRESS]** (\"we\", \"we\", \"us\", \"our\"). we are an online travel aggregation and booking platform accessible via our web portal and Android mobile application that enables customers to search, compare, and book travel services offered by independent third-party travel suppliers."
        }
      ]
    },
    {
      "id": "2-user-eligibility",
      "heading": "2. User Eligibility",
      "blocks": [
        {
          "type": "paragraph",
          "text": "You must be at least 18 years of age and legally competent to contract under the Indian Contract Act, 1872 to create an account or make bookings on our website and mobile app. Bookings for minors must be made by a parent or legal guardian."
        }
      ]
    },
    {
      "id": "3-account-registration-authentication",
      "heading": "3. Account Registration & Authentication",
      "blocks": [
        {
          "type": "paragraph",
          "text": "we supports authentication via:"
        },
        {
          "type": "list",
          "items": [
            "Mobile number One-Time Password (OTP) verification,",
            "Email address and password registration (passwords stored using bcrypt hashing), and",
            "Google Sign-In OAuth."
          ]
        },
        {
          "type": "paragraph",
          "text": "You are responsible for maintaining the confidentiality of your account credentials and all activity conducted under your account."
        }
      ]
    },
    {
      "id": "4-customer-responsibilities",
      "heading": "4. Customer Responsibilities",
      "blocks": [
        {
          "type": "paragraph",
          "text": "You agree to:"
        },
        {
          "type": "list",
          "items": [
            "Provide accurate, complete passenger details matching government-issued photo IDs or passports,",
            "Verify travel dates, routes, baggage rules, and visa/entry requirements prior to payment,",
            "Refrain from automated scraping, fraudulent transactions, chargeback abuse, or reselling tickets without authorization."
          ]
        }
      ]
    },
    {
      "id": "5-booking-procedures-confirmation-ticket-issuance",
      "heading": "5. Booking Procedures, Confirmation & Ticket Issuance",
      "blocks": [
        {
          "type": "paragraph",
          "text": "we follows a four-stage booking lifecycle:"
        },
        {
          "type": "list",
          "items": [
            "**Search & Fare Revalidation:** Displayed fares are revalidated with the travel provider and held under an ephemeral lock window where supported.",
            "**Booking Requested / Pending:** A reservation record is created in `PENDING` state awaiting payment confirmation.",
            "**Booking Confirmed:** Upon verified payment and supplier confirmation, the booking transitions to `CONFIRMED`.",
            "**Ticket / Voucher Issued:** Supplier PNR, e-ticket number, or hotel voucher is generated and delivered in-app and via notification channels."
          ]
        },
        {
          "type": "paragraph",
          "text": "A booking is **not confirmed** merely by initiating payment; confirmation occurs only after verified payment and supplier acceptance."
        }
      ]
    },
    {
      "id": "6-travel-service-availability",
      "heading": "6. Travel Service Availability",
      "blocks": [
        {
          "type": "paragraph",
          "text": "we dynamically manages travel service verticals (Flights, Hotels, Buses, Trains, Cabs, Holiday Packages, Activities, Airport Transfers, Villas, Forex, Visa, and Travel Insurance). Services may be temporarily disabled or unlinked due to supplier maintenance, regulatory changes, or operational controls. Unlinking a service blocks new bookings only and does not cancel previously confirmed reservations."
        }
      ]
    },
    {
      "id": "7-pricing-taxes-additional-charges",
      "heading": "7. Pricing, Taxes & Additional Charges",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Total payable fares include base fare, applicable statutory taxes (such as GST on travel services), supplier surcharges, and clearly disclosed we convenience/service fees shown before payment checkout. Dynamic supplier fare fluctuations may occur prior to ticket issuance."
        }
      ]
    },
    {
      "id": "8-payment-obligations",
      "heading": "8. Payment Obligations",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Payments are processed in Indian Rupees (INR) through our authorized payment gateway partner (**Razorpay**, supporting UPI, Credit/Debit Cards, and NetBanking). Payment verification uses server-side cryptographic signature checks (HMAC-SHA256)."
        }
      ]
    },
    {
      "id": "9-cancellation-refund-conditions",
      "heading": "9. Cancellation & Refund Conditions",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Cancellations and refunds are governed by the specific **Cancellation Policy** and **Refund Policy** published on our website and mobile app and the applicable fare rules of the respective airline, hotel, bus operator, railway authority, or travel supplier."
        }
      ]
    },
    {
      "id": "10-third-party-travel-provider-responsibilities",
      "heading": "10. Third-Party Travel Provider Responsibilities",
      "blocks": [
        {
          "type": "paragraph",
          "text": "we act as a technology intermediary connecting travellers with airlines (e.g., via Duffel/GDS), hotels (e.g., via Hotelbeds/partners), bus operators, authorized railway booking partners, cab operators, and tour operators. The actual travel service is fulfilled by the respective third-party provider, who remains responsible for operational delivery, delays, schedule changes, and safety."
        }
      ]
    },
    {
      "id": "11-fraudulent-bookings-suspension-termination",
      "heading": "11. Fraudulent Bookings, Suspension & Termination",
      "blocks": [
        {
          "type": "paragraph",
          "text": "we reserve the right to cancel suspected fraudulent bookings, suspend accounts involved in payment abuse or policy violations, and cooperate with law enforcement or financial institutions."
        }
      ]
    },
    {
      "id": "12-limitation-of-liability-force-majeure",
      "heading": "12. Limitation of Liability & Force Majeure",
      "blocks": [
        {
          "type": "paragraph",
          "text": "To the maximum extent permitted under applicable Indian law (including the Consumer Protection Act, 2019), we are not liable for indirect or consequential losses arising from third-party supplier failures, weather disruptions, strikes, epidemics, natural disasters, government orders, or other force majeure events. Nothing in these Terms excludes liability that cannot legally be excluded under Indian law."
        }
      ]
    },
    {
      "id": "13-dispute-resolution-governing-law-jurisdiction",
      "heading": "13. Dispute Resolution, Governing Law & Jurisdiction",
      "blocks": [
        {
          "type": "paragraph",
          "text": "These Terms are governed by the laws of India. Subject to consumer rights under the Consumer Protection Act, 2019, courts located in **[JURISDICTION_CITY_AND_STATE]** shall have jurisdiction over disputes arising under these Terms."
        }
      ]
    },
    {
      "id": "14-contact-grievance-redressal",
      "heading": "14. Contact & Grievance Redressal",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Customer Support:** `[SUPPORT_EMAIL]` | `[SUPPORT_PHONE]`",
            "**Grievance Officer:** `[GRIEVANCE_OFFICER_NAME]` (`[GRIEVANCE_OFFICER_EMAIL]` | `[GRIEVANCE_OFFICER_PHONE]`)"
          ]
        }
      ]
    },
    {
      "id": "15-policy-modifications",
      "heading": "15. Policy Modifications",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Material updates to these Terms are published as a new numbered version with an updated effective date. Continued use or new bookings after publication require acceptance of the updated version."
        }
      ]
    }
  ]
};

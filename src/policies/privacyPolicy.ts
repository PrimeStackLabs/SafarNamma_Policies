import type { PolicyDocument } from './types';

export const privacyPolicy: PolicyDocument = {
  "slug": "privacy-policy",
  "fileName": "privacy-policy.md",
  "title": "Privacy Policy",
  "category": "CUSTOMER_POLICY",
  "version": "1.0.0",
  "lastUpdated": "2026-12-09",
  "summary": "Personal data collection, Razorpay & provider sharing, retention, and user privacy rights.",
  "sections": [
    {
      "id": "overview",
      "heading": "Overview",
      "blocks": [
        {
          "type": "paragraph",
          "text": "This Privacy Policy explains how **[REGISTERED_COMPANY_NAME]** (\"we\", \"we\", \"us\") collects, uses, shares, protects, and retains personal data when you use the **we** website and the **Android mobile application** (package: `com.makemytripmobile`)."
        }
      ]
    },
    {
      "id": "a-information-we-collect",
      "heading": "A. Information We Collect",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Based on the actual functionality of our services, we collect only the data necessary to provide travel booking and account services:"
        },
        {
          "type": "list",
          "items": [
            "**Account & Profile Information:** Full name, email address, mobile phone number, preferred language/currency, and profile edits.",
            "**Authentication Data:** Mobile OTP verification sessions, bcrypt-hashed passwords (for email login), and Google Sign-In profile data (name, email, and Google user identifier) if you choose Google Sign-In.",
            "**Travel & Passenger Information:** Search queries (origin, destination, travel dates, cabin/room preferences) and passenger details you supply for bookings (first/last name, age, gender, seat/berth preferences, contact email/phone).",
            "**Payment Transaction References:** Payment order IDs, Razorpay payment IDs, payment method type (e.g., UPI, Card, NetBanking), amounts, tax breakdowns, and refund references. **we do not store your raw credit/debit card numbers, CVV, or UPI PIN.**",
            "**Technical & Diagnostic Data:** IP address, HTTP request logs, API error diagnostics, and app client platform identifier (e.g., `ANDROID_APK` or `WEB_PORTAL`).",
            "**Customer Support & Grievance Communications:** Support ticket messages, cancellation reasons, and grievance submissions.",
            "**Location Information:** The Android app currently declares **only** `android.permission.INTERNET`. It does **not** request GPS or background location permissions (`ACCESS_FINE_LOCATION` / `ACCESS_COARSE_LOCATION`). City/airport selections are entered manually by the user."
          ]
        }
      ]
    },
    {
      "id": "b-how-we-use-information",
      "heading": "B. How We Use Information",
      "blocks": [
        {
          "type": "paragraph",
          "text": "We process your personal data to:"
        },
        {
          "type": "list",
          "items": [
            "Create and authenticate your user account,",
            "Execute travel searches and live fare revalidations,",
            "Create reservations, process payments via Razorpay, and issue PNRs/e-tickets/vouchers,",
            "Send booking confirmations, status updates, and operational notifications,",
            "Process cancellations, refunds, and customer support requests,",
            "Prevent duplicate payments, fraud, and unauthorized access,",
            "Comply with statutory tax, accounting, and legal obligations in India (including the Digital Personal Data Protection Act, 2023 and Consumer Protection (E-Commerce) Rules, 2020)."
          ]
        }
      ]
    },
    {
      "id": "c-information-sharing",
      "heading": "C. Information Sharing",
      "blocks": [
        {
          "type": "paragraph",
          "text": "We share relevant data strictly on a need-to-know basis with:"
        },
        {
          "type": "list",
          "items": [
            "**Travel Service Suppliers:** Airlines (via Duffel/GDS), Hotels (via Hotelbeds/property partners), Bus Operators, Authorized Railway Booking Partners (IRCTC), Cab Operators, and Holiday/Activity Partners — solely to fulfill your booking.",
            "**Payment Gateway:** Razorpay (to process payments and refunds).",
            "**Authentication & Hosting Infrastructure:** Google OAuth (when you use Google Sign-In), Render cloud hosting, and PostgreSQL database hosting.",
            "**Legal & Regulatory Authorities:** Where required by applicable law, court order, or statutory audit."
          ]
        },
        {
          "type": "paragraph",
          "text": "We do **not** sell your personal data and we do **not** integrate third-party advertising SDKs in the Android app."
        }
      ]
    },
    {
      "id": "d-data-protection-security",
      "heading": "D. Data Protection & Security",
      "blocks": [
        {
          "type": "list",
          "items": [
            "All production API communication is encrypted in transit over HTTPS/TLS.",
            "Passwords are salted and hashed with bcrypt; provider API credentials are encrypted at rest using AES-256-GCM.",
            "Administrative operations are protected by Role-Based Access Control (RBAC: `SUPER_ADMIN`, `ADMIN`, `OPERATIONS`, `FINANCE`, `CUSTOMER_SUPPORT`) and recorded in immutable audit logs.",
            "Payment signatures are verified server-side via HMAC-SHA256.",
            "In the event of a personal data breach affecting your rights, we will investigate promptly and notify affected users and relevant authorities as required by applicable law."
          ]
        }
      ]
    },
    {
      "id": "e-data-retention",
      "heading": "E. Data Retention",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Active Account & Profile Data:** Retained while your account remains active.",
            "**Deleted Accounts:** Upon verified account deletion, personal identifiers (name, email, phone, saved travelers) are deleted or irreversibly anonymized.",
            "**Mandatory Legal/Accounting Retention:** Tax invoices, payment transaction references, refund ledgers, and statutory audit logs are retained for the period required under Indian tax, accounting, and commercial laws (typically up to 8 years under the Income Tax Act / GST framework) in anonymized or restricted form."
          ]
        }
      ]
    },
    {
      "id": "f-your-privacy-rights",
      "heading": "F. Your Privacy Rights",
      "blocks": [
        {
          "type": "paragraph",
          "text": "You have the right to:"
        },
        {
          "type": "list",
          "items": [
            "Access and review your personal data in your profile,",
            "Correct inaccurate profile information directly in-app or via support,",
            "Request permanent **Account Deletion** directly inside the Android app (**Profile → Legal & Support → Delete Account**) or publicly on our website at `/legal/account-deletion`,",
            "Withdraw consent where processing relies on consent,",
            "Raise privacy complaints with our Privacy Team or Grievance Officer."
          ]
        }
      ]
    },
    {
      "id": "g-children-minors",
      "heading": "G. Children & Minors",
      "blocks": [
        {
          "type": "paragraph",
          "text": "we are intended for users aged 18 and older. We do not knowingly allow minors to register accounts independently. Travel bookings containing minor passenger details must be submitted by a parent or legal guardian."
        }
      ]
    },
    {
      "id": "h-international-data-transfers",
      "heading": "H. International Data Transfers",
      "blocks": [
        {
          "type": "paragraph",
          "text": "When you book international flights or overseas hotels, necessary passenger and reservation details are transferred to international travel suppliers (such as Duffel, Hotelbeds, or overseas airlines/hotels) solely to fulfill your requested booking, subject to contractual safeguards."
        }
      ]
    },
    {
      "id": "i-privacy-contact-information",
      "heading": "I. Privacy Contact Information",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Privacy Team:** `[PRIVACY_CONTACT_EMAIL]`",
            "**Grievance Officer:** `[GRIEVANCE_OFFICER_NAME]` (`[GRIEVANCE_OFFICER_EMAIL]` | `[GRIEVANCE_OFFICER_PHONE]`)",
            "**Registered Office:** `[REGISTERED_OFFICE_ADDRESS]`"
          ]
        }
      ]
    }
  ]
};

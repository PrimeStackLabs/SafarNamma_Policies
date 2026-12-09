import type { PolicyDocument } from './types';

export const accountDeletionPolicy: PolicyDocument = {
  "slug": "account-deletion",
  "fileName": "account-deletion.md",
  "title": "Account Deletion Policy",
  "category": "CUSTOMER_POLICY",
  "version": "1.0.0",
  "lastUpdated": "2026-12-09",
  "summary": "Self-service in-app and website permanent account deletion and statutory retention exceptions.",
  "sections": [
    {
      "id": "overview",
      "heading": "Overview",
      "blocks": [
        {
          "type": "paragraph",
          "text": "we provide a permanent, self-service **Account Deletion** mechanism in full alignment with user privacy rights and Google Play Store requirements. **Account deletion is permanent and is distinct from temporary account deactivation.**"
        }
      ]
    },
    {
      "id": "1-how-to-request-account-deletion",
      "heading": "1. How to Request Account Deletion",
      "blocks": [
        {
          "type": "paragraph",
          "text": "You can initiate account deletion without needing to contact customer support as the only option:"
        },
        {
          "type": "list",
          "items": [
            "**In the Android App:** Open **Profile → Legal & Support → Delete Account**.",
            "**On the website (Public URL, no app install required):** Visit `/legal/account-deletion` and submit your registered email address or phone number."
          ]
        }
      ]
    },
    {
      "id": "2-identity-verification",
      "heading": "2. Identity Verification",
      "blocks": [
        {
          "type": "paragraph",
          "text": "To prevent unauthorized deletion of your account, we verify your identity via your active authenticated session or a one-time verification code sent/issued for your deletion request."
        }
      ]
    },
    {
      "id": "3-what-data-is-deleted-or-anonymized",
      "heading": "3. What Data Is Deleted or Anonymized",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Upon verification and completion of your request:"
        },
        {
          "type": "list",
          "items": [
            "Your user profile personal identifiers (full name, email address, phone number, avatar, date of birth) are deleted or irreversibly anonymized,",
            "Saved co-travellers, wishlists, search history, and notification preferences are deleted,",
            "Active login sessions and tokens are revoked."
          ]
        }
      ]
    },
    {
      "id": "4-legal-accounting-retention-exceptions",
      "heading": "4. Legal & Accounting Retention Exceptions",
      "blocks": [
        {
          "type": "paragraph",
          "text": "In accordance with Indian tax, accounting, anti-fraud, and dispute-resolution laws, certain records **cannot be immediately purged** and are retained in restricted/anonymized form for the statutory retention period:"
        },
        {
          "type": "list",
          "items": [
            "GST invoices and tax records,",
            "Payment transaction references and refund settlement logs,",
            "Active/upcoming bookings with unresolved refunds or open legal/chargeback disputes."
          ]
        }
      ]
    },
    {
      "id": "5-request-status-confirmation",
      "heading": "5. Request Status & Confirmation",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Each request receives a unique tracking code (`DEL-...`). Once processed, you receive confirmation and the request status updates to `COMPLETED`."
        }
      ]
    }
  ]
};

import type { PolicyDocument } from './types';

export const paymentPolicy: PolicyDocument = {
  "slug": "payment-policy",
  "fileName": "payment-policy.md",
  "title": "Payment Policy",
  "category": "CUSTOMER_POLICY",
  "version": "1.0.0",
  "lastUpdated": "2026-12-09",
  "summary": "Razorpay payment methods, HMAC-SHA256 verification, security, taxes, and payment disputes.",
  "sections": [
    {
      "id": "1-supported-payment-methods-gateway",
      "heading": "1. Supported Payment Methods & Gateway",
      "blocks": [
        {
          "type": "paragraph",
          "text": "we process payments in Indian Rupees (**INR**) using **Razorpay**, supporting:"
        },
        {
          "type": "list",
          "items": [
            "UPI (Google Pay, PhonePe, Paytm, BHIM UPI),",
            "Credit Cards & Debit Cards (Visa, MasterCard, RuPay),",
            "NetBanking across supported Indian banks."
          ]
        },
        {
          "type": "paragraph",
          "text": "*(Because we sells real-world physical travel services, payments are processed through Razorpay rather than Google Play In-App Billing, in compliance with Google Play's Payments Policy for physical goods and services.)*"
        }
      ]
    },
    {
      "id": "2-payment-confirmation-transaction-ids",
      "heading": "2. Payment Confirmation & Transaction IDs",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Every payment attempt generates a unique Razorpay Order ID (`order_...`) and, upon completion, a Payment ID (`pay_...`). we verifies every payment server-side using HMAC-SHA256 cryptographic signature validation before issuing tickets."
        }
      ]
    },
    {
      "id": "3-taxes-additional-fees",
      "heading": "3. Taxes & Additional Fees",
      "blocks": [
        {
          "type": "paragraph",
          "text": "All applicable statutory taxes (e.g., GST) and we convenience fees are itemized clearly in the fare breakdown prior to payment authorization."
        }
      ]
    },
    {
      "id": "4-failed-duplicate-transactions",
      "heading": "4. Failed & Duplicate Transactions",
      "blocks": [
        {
          "type": "list",
          "items": [
            "Failed payments do not create confirmed bookings. If funds were debited on a failed transaction, banks typically reverse them automatically or we reconciles and initiates a refund.",
            "Idempotency keys prevent accidental duplicate booking charges. Any verified duplicate debit is refunded in full to the original source."
          ]
        }
      ]
    },
    {
      "id": "5-payment-security-unauthorized-transactions",
      "heading": "5. Payment Security & Unauthorized Transactions",
      "blocks": [
        {
          "type": "list",
          "items": [
            "All payment traffic is transmitted over encrypted HTTPS/TLS connections.",
            "we never stores your CVV, full card number, or UPI PIN.",
            "Report any suspected unauthorized transaction immediately to `[SUPPORT_EMAIL]` or `[GRIEVANCE_OFFICER_EMAIL]` along with your Payment ID and Booking Reference."
          ]
        }
      ]
    }
  ]
};

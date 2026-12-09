import type { PolicyDocument } from './types';

export const refundPolicy: PolicyDocument = {
  "slug": "refund-policy",
  "fileName": "refund-policy.md",
  "title": "Refund Policy",
  "category": "CUSTOMER_POLICY",
  "version": "1.0.0",
  "lastUpdated": "2026-12-09",
  "summary": "Refund eligibility, deductions, failed/duplicate transactions, and settlement timelines.",
  "sections": [
    {
      "id": "1-refund-eligibility-request-procedure",
      "heading": "1. Refund Eligibility & Request Procedure",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Refund eligibility is determined by the specific cancellation rules of the travel provider (airline, hotel, bus operator, railway authority, cab or package supplier) and the status of your booking. You may submit a cancellation and refund request via **My Trips** in the app/website or via customer support."
        }
      ]
    },
    {
      "id": "2-refund-calculation",
      "heading": "2. Refund Calculation",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Approved refunds are calculated as:"
        },
        {
          "type": "list",
          "items": [
            "**Total Paid Amount** minus:",
            "Applicable third-party supplier cancellation penalty,",
            "Non-refundable we convenience/service fees (where disclosed at checkout),",
            "Non-refundable payment gateway charges (only where legally and contractually applicable)."
          ]
        }
      ]
    },
    {
      "id": "3-full-partial-refunds",
      "heading": "3. Full & Partial Refunds",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Full Refunds:** Issued for failed bookings where payment was captured but supplier confirmation failed, duplicate payments verified by reconciliation, or supplier-cancelled services where full refund is authorized.",
            "**Partial Refunds:** Issued where only part of an itinerary is cancelled or where supplier cancellation penalties apply."
          ]
        }
      ]
    },
    {
      "id": "4-failed-transactions-duplicate-payments-booking-failures",
      "heading": "4. Failed Transactions, Duplicate Payments & Booking Failures",
      "blocks": [
        {
          "type": "list",
          "items": [
            "If your bank/UPI account is debited but the booking fails to confirm with the travel supplier, we flags the transaction for automatic reconciliation and initiates a refund to the original payment source.",
            "Duplicate payments detected via idempotency/order checks are refunded in full upon verification."
          ]
        }
      ]
    },
    {
      "id": "5-refund-approval-tracking-destination",
      "heading": "5. Refund Approval, Tracking & Destination",
      "blocks": [
        {
          "type": "list",
          "items": [
            "Refunds are processed back to the **original payment instrument** (UPI ID, Credit/Debit Card, or Bank Account) via Razorpay.",
            "You can track refund status (`PENDING`, `PROCESSED`, `REJECTED`) in **My Trips** or on the **Refund Status** page."
          ]
        }
      ]
    },
    {
      "id": "6-estimated-refund-timelines",
      "heading": "6. Estimated Refund Timelines",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Refund timelines depend on two separate stages and are **not guaranteed as fixed dates**:"
        },
        {
          "type": "list",
          "items": [
            "**Travel Provider Processing Time:** Time taken by the airline, hotel, or operator to confirm cancellation and release funds to us.",
            "**Payment Gateway & Bank Settlement Time:** Once initiated by us via Razorpay, banks/card issuers typically take an estimated 5–10 business days (UPI may settle sooner) to credit your statement, depending on your bank's settlement cycle."
          ]
        }
      ]
    }
  ]
};

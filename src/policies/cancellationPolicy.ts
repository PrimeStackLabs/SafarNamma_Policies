import type { PolicyDocument } from './types';

export const cancellationPolicy: PolicyDocument = {
  "slug": "cancellation-policy",
  "fileName": "cancellation-policy.md",
  "title": "Cancellation Policy",
  "category": "CUSTOMER_POLICY",
  "version": "1.0.0",
  "lastUpdated": "2026-12-09",
  "summary": "Service-specific cancellation terms for Flights, Hotels, Buses, Trains, Cabs, Holidays & Activities.",
  "sections": [
    {
      "id": "overview",
      "heading": "Overview",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Cancellation eligibility, deadlines, and penalty charges depend strictly on the **specific fare rules and cancellation policy of the underlying travel provider** displayed to you during fare revalidation and before payment checkout. we do not guarantee universal free cancellation."
        }
      ]
    },
    {
      "id": "1-flights",
      "heading": "1. Flights",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Airline Fare Rules:** Governed by the operating airline and fare family (Saver, Flex, Business, Non-Refundable) retrieved at revalidation.",
            "**Charges:** Applicable airline cancellation penalty plus any disclosed we cancellation processing fee.",
            "**Partial Cancellation:** Permitted only where supported by the airline ticket fare rules (e.g., cancelling one passenger or one leg of a multi-segment itinerary).",
            "**No-Show Conditions:** Failure to board or cancel before the airline's check-in cutoff window may result in forfeiture of the base fare; only statutory refundable airport taxes (where applicable) may be claimed per airline policy."
          ]
        }
      ]
    },
    {
      "id": "2-hotels",
      "heading": "2. Hotels",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Free Cancellation Deadlines:** Displayed per room rate plan prior to booking. Cancellations made after the deadline incur the property's stated retention charge.",
            "**Non-Refundable Rates:** Clearly labelled before checkout; generally carry 100% cancellation penalty.",
            "**Check-In / Check-Out & No-Show:** Failure to check in on the scheduled date without prior notice is treated as a no-show under hotel policy and may forfeit the booking amount.",
            "**Partial Cancellation:** Reducing nights or rooms is subject to hotel approval and applicable modification/cancellation rules."
          ]
        }
      ]
    },
    {
      "id": "3-buses",
      "heading": "3. Buses",
      "blocks": [
        {
          "type": "list",
          "items": [
            "Governed by the respective bus operator's cancellation slab based on hours remaining prior to scheduled departure.",
            "No refunds are typically permitted after bus departure or for missed boarding at the designated boarding point."
          ]
        }
      ]
    },
    {
      "id": "4-trains",
      "heading": "4. Trains",
      "blocks": [
        {
          "type": "list",
          "items": [
            "Governed strictly by **Indian Railways (IRCTC)** / authorized railway booking provider refund and cancellation rules (including confirmed, RAC, and Waitlisted ticket slabs, Tatkal non-refundable rules, and chart-preparation cutoffs).",
            "Payment gateway charges and authorized booking convenience fees are generally non-refundable unless required by railway rules."
          ]
        }
      ]
    },
    {
      "id": "5-cabs-airport-transfers",
      "heading": "5. Cabs & Airport Transfers",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Before Driver Assignment:** Cancellation terms displayed at booking apply.",
            "**After Driver Assignment / Near Pickup:** Operator cancellation charges may apply.",
            "**Driver Cancellation:** If an assigned operator/driver cancels and no replacement is provided, you are eligible for a full refund of the prepaid amount.",
            "**Waiting & No-Show Charges:** Waiting time beyond the operator's free grace window or customer no-show is charged per operator tariff."
          ]
        }
      ]
    },
    {
      "id": "6-holiday-packages",
      "heading": "6. Holiday Packages",
      "blocks": [
        {
          "type": "list",
          "items": [
            "Subject to package-specific cancellation slabs disclosed in the itinerary, advance deposit conditions, and underlying airline/hotel supplier penalties. Custom itineraries may carry non-refundable supplier components."
          ]
        }
      ]
    },
    {
      "id": "7-tours-activities",
      "heading": "7. Tours & Activities",
      "blocks": [
        {
          "type": "list",
          "items": [
            "Governed by the activity operator's cancellation window.",
            "Weather-related or operator-initiated cancellations are eligible for rescheduling or refund in accordance with operator policy."
          ]
        }
      ]
    },
    {
      "id": "important-note",
      "heading": "Important Note",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Always review the live provider cancellation rules shown on the booking review screen before confirming payment."
        }
      ]
    }
  ]
};

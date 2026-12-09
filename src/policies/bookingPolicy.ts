import type { PolicyDocument } from './types';

export const bookingPolicy: PolicyDocument = {
  "slug": "booking-policy",
  "fileName": "booking-policy.md",
  "title": "Booking Policy",
  "category": "CUSTOMER_POLICY",
  "version": "1.0.0",
  "lastUpdated": "2026-12-09",
  "summary": "Live availability, fare revalidation, booking status lifecycle, and ticket issuance.",
  "sections": [
    {
      "id": "1-search-availability-price-changes",
      "heading": "1. Search, Availability & Price Changes",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Live search results display inventory and fares retrieved from travel suppliers. Because travel inventory is dynamic, prices and seat/room availability are revalidated prior to payment. If a supplier fare changes during revalidation, we displays the updated fare breakdown before you pay."
        }
      ]
    },
    {
      "id": "2-clear-distinction-of-booking-statuses",
      "heading": "2. Clear Distinction of Booking Statuses",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Booking Requested / Pending (`PENDING`):** Reservation created and held temporarily awaiting verified payment. No ticket is issued yet.",
            "**Booking Confirmed (`CONFIRMED`):** Payment is verified (`PAID`) and the travel supplier has accepted the reservation.",
            "**Ticket / Voucher Issued:** Supplier PNR, e-ticket number, coach/berth allocation, or hotel voucher is generated and attached to your booking record.",
            "**Booking Failed / Cancelled (`CANCELLED` / `REFUNDED`):** Supplier could not confirm inventory or booking was cancelled; eligible refunds are initiated automatically."
          ]
        }
      ]
    },
    {
      "id": "3-passenger-information-accuracy-travel-documents",
      "heading": "3. Passenger Information Accuracy & Travel Documents",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Passengers must ensure names, ages, genders, and ID/passport numbers match official travel documents. Airlines and railway authorities may deny boarding for mismatched details. International travellers are solely responsible for valid passports, visas, transit permits, and health/vaccination documents."
        }
      ]
    },
    {
      "id": "4-modifications-supplier-confirmation",
      "heading": "4. Modifications & Supplier Confirmation",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Date changes, name corrections, or room modifications are subject to supplier availability, fare differences, and modification fees."
        }
      ]
    },
    {
      "id": "5-notifications",
      "heading": "5. Notifications",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Booking status updates, PNRs, and e-tickets are delivered via in-app notifications and your registered contact email/phone."
        }
      ]
    }
  ]
};

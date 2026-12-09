import type { PolicyDocument } from './types';

export const travelDisclaimerPolicy: PolicyDocument = {
  "slug": "travel-disclaimer",
  "fileName": "travel-disclaimer.md",
  "title": "Travel Disclaimer",
  "category": "CUSTOMER_POLICY",
  "version": "1.0.0",
  "lastUpdated": "2026-12-09",
  "summary": "Third-party supplier schedules, weather/force majeure, and travel document responsibilities.",
  "sections": [
    {
      "id": "1-role-of-we",
      "heading": "1. Role of our services",
      "blocks": [
        {
          "type": "paragraph",
          "text": "we operates as an online travel technology platform aggregating travel options from independent airlines, hotels, bus operators, railway reservation providers, cab operators, and tour operators."
        }
      ]
    },
    {
      "id": "2-operational-changes-third-party-suppliers",
      "heading": "2. Operational Changes & Third-Party Suppliers",
      "blocks": [
        {
          "type": "list",
          "items": [
            "Flight timings, aircraft changes, gate updates, and airline cancellations are controlled solely by the operating airline.",
            "Hotel check-in rules, room allocations, amenity maintenance, and local property policies are controlled by the hotel partner.",
            "Train and bus schedules, delays, boarding point changes, and route diversions are controlled by the respective railway authority or bus operator."
          ]
        }
      ]
    },
    {
      "id": "3-weather-force-majeure-travel-documents",
      "heading": "3. Weather, Force Majeure & Travel Documents",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Weather disruptions, airspace closures, civil unrest, natural disasters, and force majeure events may impact travel plans. Travellers are responsible for verifying valid photo IDs, passports, visas, transit rules, and accurate passenger details prior to departure."
        }
      ]
    },
    {
      "id": "4-consumer-rights-preserved",
      "heading": "4. Consumer Rights Preserved",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Nothing in this Travel Disclaimer waives or restricts statutory consumer rights or excludes liability that cannot legally be excluded under the Consumer Protection Act, 2019 or other applicable Indian law."
        }
      ]
    }
  ]
};

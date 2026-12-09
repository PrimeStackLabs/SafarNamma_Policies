import type { PolicyDocument } from './types';

export const cookiePolicy: PolicyDocument = {
  "slug": "cookie-policy",
  "fileName": "cookie-policy.md",
  "title": "Cookie Policy", 
  "category": "CUSTOMER_POLICY",
  "version": "1.0.0",
  "lastUpdated": "2026-12-09",
  "summary": "Essential, authentication, session, and preference storage on the web platform.",
  "sections": [
    {
      "id": "overview",
      "heading": "Overview",
      "blocks": [
        {
          "type": "paragraph",
          "text": "This Cookie Policy explains how the **we** website uses cookies and browser storage technologies."
        }
      ]
    },
    {
      "id": "1-essential-session-storage",
      "heading": "1. Essential & Session Storage",
      "blocks": [
        {
          "type": "paragraph",
          "text": "We use strictly necessary browser storage (`localStorage` / `sessionStorage` and essential HTTP cookies) to:"
        },
        {
          "type": "list",
          "items": [
            "Maintain your authenticated session token (`auth_session_token`) and active user session,",
            "Preserve post-login redirect targets (`pp_after_auth`),",
            "Protect form submissions and API security."
          ]
        }
      ]
    },
    {
      "id": "2-preference-storage",
      "heading": "2. Preference Storage",
      "blocks": [
        {
          "type": "paragraph",
          "text": "Used to remember user interface selections such as search filters and admin dashboard view preferences."
        }
      ]
    },
    {
      "id": "3-analytics-marketing-cookies",
      "heading": "3. Analytics & Marketing Cookies",
      "blocks": [
        {
          "type": "paragraph",
          "text": "we currently does **not** deploy third-party advertising networks or cross-site marketing tracking cookies. If optional analytics cookies are introduced in the future, this Cookie Policy will be updated to a new version and explicit consent will be requested before enabling non-essential cookies."
        }
      ]
    },
    {
      "id": "4-managing-cookies",
      "heading": "4. Managing Cookies",
      "blocks": [
        {
          "type": "paragraph",
          "text": "You may clear or block cookies through your browser settings at any time; however, disabling essential authentication storage will prevent you from staying signed in to your user account."
        }
      ]
    }
  ]
};

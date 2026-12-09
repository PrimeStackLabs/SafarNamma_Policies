export type { PolicyDocument, PolicySection, PolicyBlock } from './types';
import { termsAndConditionsPolicy } from './termsAndConditions';
import { privacyPolicy } from './privacyPolicy';
import { cancellationPolicy } from './cancellationPolicy';
import { refundPolicy } from './refundPolicy';
import { paymentPolicy } from './paymentPolicy';
import { bookingPolicy } from './bookingPolicy';
import { cookiePolicy } from './cookiePolicy';
import { accountDeletionPolicy } from './accountDeletion';
import { grievanceRedressalPolicy } from './grievanceRedressal';
import { travelDisclaimerPolicy } from './travelDisclaimer';
import { partnerTermsPolicy } from './partnerTerms';

export const ALL_POLICY_DOCUMENTS = [
  termsAndConditionsPolicy,
  privacyPolicy,
  cancellationPolicy,
  refundPolicy,
  paymentPolicy,
  bookingPolicy,
  cookiePolicy,
  accountDeletionPolicy,
  grievanceRedressalPolicy,
  travelDisclaimerPolicy,
  partnerTermsPolicy,
];

export const POLICY_BY_SLUG = Object.fromEntries(
  ALL_POLICY_DOCUMENTS.map((doc) => [doc.slug, doc])
);

export {
  termsAndConditionsPolicy,
  privacyPolicy,
  cancellationPolicy,
  refundPolicy,
  paymentPolicy,
  bookingPolicy,
  cookiePolicy,
  accountDeletionPolicy,
  grievanceRedressalPolicy,
  travelDisclaimerPolicy,
  partnerTermsPolicy,
};

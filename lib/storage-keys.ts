/** Browser storage keys shared between pages. */

/** sessionStorage: the order just placed, handed from checkout to the order page (so it shows without a refetch). */
export const ORDER_KEY = (number: string) => `ps-order-${number}`;

/** localStorage: name / phone / address remembered on this device for the next checkout (never payment details). */
export const SAVED_CONTACT_KEY = "ps-checkout-contact-v1";

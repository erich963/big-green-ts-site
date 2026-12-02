// Formspree endpoints for each site form.
// All forms currently share one Formspree form; the hidden "_subject" and
// "Form" fields tell submissions apart. To split them into separate Formspree
// forms later, create the form in Formspree and paste its ID here.
const FORMSPREE_BASE = "https://formspree.io/f/";

export const FORM_ENDPOINTS = {
  quote: FORMSPREE_BASE + "mpqoqqvl",
  event: FORMSPREE_BASE + "mpqoqqvl",
  contact: FORMSPREE_BASE + "mpqoqqvl",
  order: FORMSPREE_BASE + "mpqoqqvl",
} as const;

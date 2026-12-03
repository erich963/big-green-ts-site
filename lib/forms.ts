// Formspree endpoints for each site form.
// All forms share one Formspree form (Big Green T's - Master Form, owned by info@); the hidden "_subject" and
// "Form" fields tell submissions apart. To split them into separate Formspree
// forms later, create the form in Formspree and paste its ID here.
const FORMSPREE_BASE = "https://formspree.io/f/";

export const FORM_ENDPOINTS = {
  quote: FORMSPREE_BASE + "xwlbeokp",
  event: FORMSPREE_BASE + "xwlbeokp",
  contact: FORMSPREE_BASE + "xwlbeokp",
  order: FORMSPREE_BASE + "xwlbeokp",
} as const;

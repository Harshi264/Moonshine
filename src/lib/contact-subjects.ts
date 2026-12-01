export const CONTACT_SUBJECTS = [
  { slug: "general", label: "General inquiry" },
  { slug: "custom", label: "Custom order" },
  { slug: "bulk", label: "Bulk or corporate gifting" },
  { slug: "order", label: "Order help" },
  { slug: "collaboration", label: "Collaboration" },
  { slug: "other", label: "Other" },
] as const;

export type ContactSubjectSlug = (typeof CONTACT_SUBJECTS)[number]["slug"];

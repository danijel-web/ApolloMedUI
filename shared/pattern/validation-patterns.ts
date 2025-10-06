export const ValidationPatterns = {
  /** Letters + spaces (names, simple labels) */
  alphaSpaces: /^[A-Za-z\s]+$/,

  /** Letters, numbers, spaces (simple titles/labels) */
  alphaNumSpaces: /^[A-Za-z0-9\s]*$/,

  /** Letters, numbers, spaces, and common punctuation . , ! ? - */
  alphaNumSpacesPunct: /^[A-Za-z0-9\s.,!?-]*$/,

  /** Lowercase slug or sub-slug: "acme", "my-org", "foo-bar-1" */
  slug: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,

  /** Basic domain like "sub.example.com" */
  domain: /^([a-z0-9]+(?:-[a-z0-9]+)*\.)+[a-z]{2,}$/,

  /** Email (reasonable app-level check; rely on backend for strictness) */
  email:
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,

  /** International phone (digits, +, (), spaces, hyphens) */
  phoneIntl:
    /^[+()\-.\s\d]*$/,

  /** UUID v4-ish (lenient) */
  uuid:
    /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,

  /** ISO date YYYY-MM-DD (no range validation) */
  isoDate: /^\d{4}-\d{2}-\d{2}$/,

  /** 24h time HH:mm(:ss optional) */
  time24: /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/,

  /** Alphanumeric codes with optional hyphens/underscores (IDs, codes) */
  code: /^[A-Za-z0-9-_]+$/,

  /** Any printable (use sparingly) */
  anyPrintable: /^[\s\S]*$/,

  /** Example: patient ID like 123456-789A */
  patientId: /^\d{6}-\d{3}[A-Z]$/,

} as const;

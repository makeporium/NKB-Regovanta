// Shared choices for every enquiry form (DEV-13). Options match the six priority hubs.
export const SERVICE_OPTIONS = [
  "CDSCO India – registration & licensing",
  "US FDA – 510(k) & registration",
  "EU MDR / CE marking",
  "IVD regulatory (IVDR / CDSCO / FDA)",
  "Cosmetics regulatory",
  "ISO 13485 / QMS / MDSAP",
  "Other / not sure",
] as const;

export const TARGET_MARKET_OPTIONS = [
  "India",
  "United States",
  "European Union",
  "United Kingdom",
  "Canada",
  "Australia",
  "Brazil",
  "Saudi Arabia",
  "UAE",
  "New Zealand",
  "Multiple / Other",
] as const;

export const PRODUCT_TYPE_OPTIONS = [
  "Medical device",
  "In vitro diagnostic (IVD)",
  "Software / SaMD",
  "Pharmaceutical",
  "Cosmetic",
  "Other",
] as const;

export const WHATSAPP_NUMBER = "919180351425";
export const whatsappUrl = (text = "Hello NKB Regovanta, I would like to discuss a regulatory project.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

import { z } from "zod";

// Lead payload accepted from the site form. The dashboard ignores extra fields,
// but the site rejects anything it does not expect (no interest, no message).
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^[0-9+().\-\s]+$/;

export const leadSchema = z.object({
  first_name: z.string().trim().min(1).max(80),
  last_name: z.string().trim().min(1).max(80),
  email: z.string().trim().toLowerCase().max(254).regex(emailPattern),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(phonePattern)
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 7 && digits.length <= 20;
    }),
  is_broker: z.boolean(),
  consent: z.literal(true),
  consent_text: z.string().trim().min(1).max(500),
  utm_source: z.string().max(200).optional().default(""),
  utm_medium: z.string().max(200).optional().default(""),
  utm_campaign: z.string().max(200).optional().default(""),
  utm_term: z.string().max(200).optional().default(""),
  utm_content: z.string().max(200).optional().default(""),
  landing_page_url: z.string().trim().max(500).regex(/^https?:\/\//),
  website: z.string().max(200).optional().default(""),
});

export type LeadInput = z.infer<typeof leadSchema>;

// Same values the browser-side schema uses so messages stay aligned.
export const fieldMessages = {
  name: "Enter your first name.",
  last_name: "Enter your last name.",
  email: "Enter a valid email address.",
  phone: "Enter a phone number with at least 7 digits.",
  broker: "Choose Yes or No.",
  consent: "Please tick the box to continue.",
} as const;

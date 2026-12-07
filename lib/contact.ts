import { z } from "zod";

// The phone and email rules every form uses. The store app
// (client/src/features/shared/utils/contactValidation.ts), the setup app
// (onb/src/lib/schemas/contact.ts) and the server (server/src/common/phone.ts) check the
// same; keep them in step.

// A phone number as people write it: digits, with a + only at the start, and spaces,
// hyphens, dots or brackets between them. 9 to 15 digits: a local number with its leading
// 0 (024 123 4567) up to the international maximum (+233 24 123 4567 has 12).
export const PHONE_MIN_DIGITS = 9;
export const PHONE_MAX_DIGITS = 15;
const PHONE_CHARACTERS = /^\+?[0-9\s\-().]+$/;

const countDigits = (value: string) => value.replace(/\D/g, "").length;

export const phoneSchema = z
  .string({ error: "Phone number is required" })
  .trim()
  .min(1, "Phone number is required")
  .regex(
    PHONE_CHARACTERS,
    "Use only digits, spaces, hyphens and brackets, with + only at the start"
  )
  .refine(
    (value) =>
      countDigits(value) >= PHONE_MIN_DIGITS &&
      countDigits(value) <= PHONE_MAX_DIGITS,
    `Phone number must have ${PHONE_MIN_DIGITS} to ${PHONE_MAX_DIGITS} digits`
  );

const isEmail = (value: string) => z.email().safeParse(value).success;

// The longest email address that can be delivered
const EMAIL_MAX_LENGTH = 254;

export const emailSchema = z
  .string({ error: "Email is required" })
  .trim()
  .min(1, "Email is required")
  .max(EMAIL_MAX_LENGTH, "Email address is too long")
  .refine(isEmail, "Please enter a valid email address");

// Blank is fine, but a filled-in email must be valid
export const optionalEmailSchema = z
  .string()
  .trim()
  .max(EMAIL_MAX_LENGTH, "Email address is too long")
  .refine(
    (value) => value === "" || isEmail(value),
    "Please enter a valid email address"
  )
  .optional();

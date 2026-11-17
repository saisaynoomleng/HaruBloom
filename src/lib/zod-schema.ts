import * as z from 'zod';

/* ============================ */
/* ========== Helper ========== */
/* ============================ */

const EmailSchema = z
  .email({ error: 'Must be a valid email address' })
  .min(1, { error: 'Email is required' });

const PasswordSchema = z
  .string()
  .min(8, { error: 'Password must have at least 8 characters' })
  .max(128, { error: 'Password cannot exceed 128 characters' });

/* ============================ */
/* ======== Share Forms ======= */
/* ============================ */
export const NewsletterFormSchema = z.object({
  email: EmailSchema,
});
export type NewsletterFormInput = z.input<typeof NewsletterFormSchema>;

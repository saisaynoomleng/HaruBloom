import * as z from 'zod';
import { passwordRules, usernameRules } from './helper';

/* ============================ */
/* ========== Helper ========== */
/* ============================ */

const EmailSchema = z
  .email({ error: 'Must be a valid email address' })
  .min(1, { error: 'Email is required' });

const PasswordSchema = z
  .string()
  .min(8, { error: 'Password must have at least 8 characters' })
  .max(128, { error: 'Password cannot exceed 128 characters' })
  .superRefine((password, ctx) => {
    passwordRules.forEach((rule) => {
      if (!rule.test(password)) {
        ctx.addIssue({
          code: 'custom',
          message: rule.label,
        });
      }
    });
  });

const UsernameSchema = z
  .string()
  .min(1, { error: 'Username is required' })
  .refine((username) => usernameRules.every((rule) => rule.test(username)), {
    error: 'Username requirement does not meet',
  });

/* ============================ */
/* ======== Share Forms ======= */
/* ============================ */
export const NewsletterFormSchema = z.object({
  email: EmailSchema,
});
export type NewsletterFormInput = z.input<typeof NewsletterFormSchema>;

export const ContactUsFormSchema = z.object({
  name: z.string().min(1, { error: 'Name is required' }),
  email: EmailSchema,
  topic: z.enum([
    'general_question',
    'bug',
    'billing',
    'feature_request',
    'partnership',
    'other',
  ]),
  subject: z.string().min(1, { error: 'Subject is required' }),
  message: z
    .string()
    .min(10, { error: 'Message must have at least 10 characters' })
    .max(3000, { error: 'Message cannot exceeds 3000 characters' }),
});
export type ContactUsFormInput = z.input<typeof ContactUsFormSchema>;
export type ContactUsFormOutput = z.output<typeof ContactUsFormSchema>;

export const SignInFormSchema = z.object({
  email: EmailSchema,
  password: z.string().min(1, { error: 'Password is required' }),
  remember: z.boolean().default(false),
});
export type SignInFormInput = z.input<typeof SignInFormSchema>;

export const SignUpFormSchema = z
  .object({
    name: z.string().min(1, { error: 'Full name is required' }),
    username: UsernameSchema,
    email: EmailSchema,
    password: PasswordSchema,
    confirmPassword: z
      .string()
      .min(1, { error: 'Confirm Password is required' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: 'Passwords must match',
    path: ['confirmPassword'],
  });
export type SignUpFormInput = z.input<typeof SignUpFormSchema>;

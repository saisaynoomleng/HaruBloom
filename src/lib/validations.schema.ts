import * as z from 'zod';
import {
  CEFRLevelValues,
  difficultyValues,
  frequencyValues,
  partOfSpeechValues,
  VocabularyDefinitionSchema,
  VocabularyExampleSchema,
  VocabularyWordFamilySchema,
  // frequencyValues,
  // partOfSpeech,
  // partOfSpeechValues,
  // VocabularyDefinitionSchema,
  // VocabularyExampleSchema,
  // VocabularyWordFamilySchema,
} from '@/db/schema';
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

const OtpSchema = z
  .string()
  .min(1, { error: 'OTP is required' })
  .max(6, { error: 'OTP has only 6 characters' });

/* ============================ */
/* ======== Share Forms ======= */
/* ============================ */
export const NewsletterFormSchema = z.object({
  email: EmailSchema,
});
export type NewsletterFormInput = z.input<typeof NewsletterFormSchema>;

export const ContactsFormSchema = z.object({
  name: z.string().min(1, { error: 'Name is required' }),
  email: EmailSchema,
  topic: z.enum(['general_question', 'billing', 'partnership', 'other']),
  subject: z.string().min(1, { error: 'Subject is required' }),
  message: z
    .string()
    .min(10, { error: 'Message must have at least 10 characters' })
    .max(3000, { error: 'Message cannot exceeds 3000 characters' }),
});
export type ContactsFormInput = z.input<typeof ContactsFormSchema>;

export const SignInFormSchema = z.object({
  username: z.string().min(1, { error: 'Username is requried' }),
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

/* ============================ */
/* ==== Reset Password Form === */
/* ============================ */
export const RequestPasswordResetFormSchema = z.object({
  email: EmailSchema,
});
export type RequestPasswordResetFormInput = z.input<
  typeof RequestPasswordResetFormSchema
>;

export const CheckVerificationFormSchema =
  RequestPasswordResetFormSchema.extend({
    type: z.literal('forget-password'),
    otp: OtpSchema,
  });
export type CheckVerificationFormInput = z.input<
  typeof CheckVerificationFormSchema
>;

export const ResetPasswordFormSchema = z
  .object({
    email: EmailSchema,
    otp: OtpSchema,
    password: PasswordSchema,
    confirmPassword: z
      .string()
      .min(1, { error: 'Confirm password is required' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: 'Passwords must match',
    path: ['confirmPassword'],
  });
export type ResetPasswordFormInput = z.input<typeof ResetPasswordFormSchema>;

/* ============================ */
/* ===== Postgres Tables  ===== */
/* ============================ */
export const ImportantPointsSchema = z.object({
  title: z.string(),
  content: z.string(),
  examples: z.array(z.string()).default([]),
});

export const VocabularySchema = z.object({
  word: z.string(),
  definition: z.string(),
  example: z.string().nullable(),
  partOfSpeech: z.string().nullable(),
});

export const GrammarSchema = z.object({
  topic: z.string(),
  explanation: z.string(),
  examples: z.array(z.string()).default([]),
});

export const RecommendedReadingSchema = z.object({
  title: z.string(),
  description: z.string(),
  type: z.enum(['article', 'video', 'exercise', 'lesson']),
  url: z.url().nullable(),
});

export const SessionSummaryContentSchema = z.object({
  title: z.string(),
  overview: z.string(),
  ImportantPoints: z.array(ImportantPointsSchema),
  vocabulary: z.array(VocabularySchema),
  grammar: z.array(GrammarSchema),
  recommendedReadings: z.array(RecommendedReadingSchema),
  nextSteps: z.array(z.string()),
});

export type SessionSummaryContent = z.infer<typeof SessionSummaryContentSchema>;

/* ================================== */
/* ======== User Info Forms  ======== */
/* ================================== */
export const UserInfoFormSchema = z.object({
  name: z.string().min(1, { error: 'Name is required' }),
  username: z.string().min(1, { error: 'Username is required' }),
});
export type UserInfoFormInput = z.input<typeof UserInfoFormSchema>;

export const UserProfileImageFormSchema = z.object({
  image: z.instanceof(File).optional().nullable(),
  imageUrl: z.string().nullable().optional(),
});
export type UserProfileImageFormInput = z.input<
  typeof UserProfileImageFormSchema
>;

export const RequestEmailChangeFormSchema = z
  .object({
    oldEmail: EmailSchema,
    newEmail: EmailSchema,
  })
  .refine((data) => data.oldEmail !== data.newEmail, {
    error: 'New email cannot be the same as old email',
    path: ['newEmail'],
  });
export type RequestChangeEmailFormInput = z.input<
  typeof RequestEmailChangeFormSchema
>;

export const ChangeEmailFormSchema = z.object({
  newEmail: EmailSchema,
  otp: OtpSchema,
});
export type ChangeEmailFormInput = z.input<typeof ChangeEmailFormSchema>;

export const ChangePasswordFormSchema = z
  .object({
    newPassword: PasswordSchema,
    currentPassword: z
      .string()
      .min(1, { error: 'Old password is required to verify' }),
    revokeOtherSessions: z.boolean().default(true),
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    error: 'New password cannot be the same as old password',
    path: ['newPassword'],
  });
export type ChangePasswordFormInput = z.input<typeof ChangePasswordFormSchema>;

export const TestimonialFormSchema = z.object({
  title: z
    .string()
    .min(1, { error: 'Title is required' })
    .max(255, { error: 'Title cannot exceeds 255 characters' }),
  body: z
    .string()
    .min(10, { error: 'Description must have at least 10 characters' })
    .max(5000, { error: 'Description cannot exceeds 5000 characters' }),
});
export type TestimonialFormInput = z.input<typeof TestimonialFormSchema>;

export const FeatureRequestFormSchema = z.object({
  title: z.string(),
  body: z
    .string()
    .min(10, { error: 'Description must have at least 10 characters' })
    .max(10000, { error: 'Description cannot exceeds 10,000 characters' }),
  category: z.enum([
    'ai_chat_and_conversation',
    'grammar_and_vocabulary',
    'speaking_and_pronunciation',
    'flashcards_and_learning_tools',
    'dashboard_and_progress',
    'other',
  ]),
});
export type FeatureRequestFormInput = z.input<typeof FeatureRequestFormSchema>;

export const ReportIssueFormSchema = z.object({
  title: z.string(),
  body: z
    .string()
    .min(10, { error: 'Description must have at least 10 characters' })
    .max(10000, { error: 'Description cannot exceeds 10,000 characters' }),
  category: z.enum([
    'ai_chat_and_conversation',
    'account_and_authentication',
    'subscription_and_billing',
    'flashcards_and_learning_tools',
    'ui_and_design',
    'other',
  ]),
  image: z.instanceof(File).optional().nullable(),
});
export type ReportIssueFormInput = z.input<typeof ReportIssueFormSchema>;

/* ================================== */
/* ====== User Bloomlist Forms  ===== */
/* ================================== */
export const CreateBloomlistFormSchema = z.object({
  name: z.string().min(1, { error: 'Todo List name is required' }),
});
export type CreateBloomlistFormInput = z.input<
  typeof CreateBloomlistFormSchema
>;

export const EditBloomlistFormSchema = CreateBloomlistFormSchema.extend({
  id: z.uuid(),
  name: z.string(),
});
export type EditBloomlistFormInput = z.input<typeof EditBloomlistFormSchema>;

export const CreateTodoFormSchema = z.object({
  listId: z.uuid(),
  name: z.string().min(1, { error: 'Task name is required' }),
  priority: z.enum(['low', 'medium', 'high']).nullable().optional(),
  body: z.string().optional().nullable().optional(),
  dueAt: z.coerce.date().nullable().optional(),
  status: z.enum(['complete', 'new']),
});
export type CreateTodoFormInput = z.input<typeof CreateTodoFormSchema>;
export type CreateTodoFormOutput = z.output<typeof CreateTodoFormSchema>;

export const EditTodoFormSchema = CreateTodoFormSchema.omit({
  status: true,
}).extend({
  id: z.uuid(),
  status: z.enum(['complete', 'new']),
});
export type EditTodoFormInput = z.input<typeof EditTodoFormSchema>;
export type EditTodoFormOutput = z.output<typeof EditTodoFormSchema>;

/* ================================== */
/* ====== User BloomTags Forms  ===== */
/* ================================== */
export const CreateBloomTagFormSchema = z.object({
  name: z.string().min(1, { error: 'Name is required' }),
  colorCode: z.string().regex(/^#[0-9a-fA-F]{6}$/, { error: 'Invalid color' }),
});
export type CreateBloomTagFormInput = z.input<typeof CreateBloomTagFormSchema>;

export const EditBloomTagFormSchema = CreateBloomTagFormSchema.extend({
  id: z.uuid(),
});
export type EditBloomTagFormInput = z.input<typeof EditBloomTagFormSchema>;

/* ================================== */
/* ===== User Vocabulary Forms  ===== */
/* ================================== */

export const VocabularyFormSchema = z.object({
  name: z.string().min(1, { error: 'Vocabulary is required' }),
  phoneticInEnglish: z
    .string()
    .min(1, { error: 'Phonetic in English is required.' }),
  phoneticInBurmese: z
    .string()
    .min(1, { error: 'Phonetic in Burmese is required.' }),
  contexts: z.array(
    z
      .string()
      .min(1, { error: 'Definition in Burmese must have at least 1 entry.' }),
  ),
  partOfSpeech: z.enum(partOfSpeechValues),
  level: z.enum(CEFRLevelValues),
  difficulty: z.enum(difficultyValues),
  definitions: z.array(VocabularyDefinitionSchema),
  usages: z.array(
    z.string().min(1, { error: 'Usage must have at least 1 entry.' }),
  ),
  examples: z.array(VocabularyExampleSchema),
  wordFamilies: z.array(VocabularyWordFamilySchema),
  collocations: z.array(
    z.string().min(1, { error: 'Collocation must have at least 1 entry.' }),
  ),
  synonyms: z.array(
    z.string().min(1, { error: 'Synonyms must have at least 1 entry.' }),
  ),
  antonyms: z.array(
    z.string().min(1, { error: 'Antonyms must have at least 1 entry.' }),
  ),
  frequency: z.enum(frequencyValues),
  isFeatured: z.boolean().default(false),
});
export type VocabularyFormInput = z.input<typeof VocabularyFormSchema>;
export type VocabularyFormOutput = z.output<typeof VocabularyFormSchema>;

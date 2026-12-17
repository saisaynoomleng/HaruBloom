import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';
import {
  admin as adminPlugin,
  emailOTP,
  username,
  haveIBeenPwned,
} from 'better-auth/plugins';
import { activationEmail } from '@/actions/user/activation-email.action';
import { validateUserEmail } from '@/actions/user/validate-user-email.action';
import db from '@/db';
import { AccountTable, UserTable } from '@/db/schema';
import { VerificationTable } from '@/db/schema/verification.schema';
import { accessControl, admin, superadmin, user } from './access-control';
import { env } from './env/server';
import { redisSecondaryStorage } from './redis';
import { deleteUserVerificationEmail } from '@/actions/user/delete-verification-email.action';

export const auth = betterAuth({
  plugins: [
    adminPlugin({
      ac: accessControl,
      roles: {
        admin,
        user,
        superadmin,
      },
    }),
    haveIBeenPwned({
      enabled: true,
      customPasswordCompromisedMessage:
        'Your password has been compromised. Please choose a different password that is more secure.',
    }),
    username(),
    emailOTP({
      overrideDefaultEmailVerification: true,
      async sendVerificationOTP({ email, otp, type }) {
        if (type === 'forget-password') {
          void validateUserEmail({ email, otp, purpose: type });
        }
        if (type === 'change-email') {
          void validateUserEmail({ email, otp, purpose: type });
        }
        if (type === 'email-verification') {
          void validateUserEmail({ email, otp, purpose: type });
        }
      },
      expiresIn: env.BETTER_AUTH_EXPIRES_IN,
      changeEmail: {
        enabled: true,
      },
    }),
    nextCookies(),
  ],

  appName: 'HaruBloom',
  baseURL: env.BETTER_AUTH_URL,
  basePath: '/api/auth',
  secret: env.BETTER_AUTH_SECRET,

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    autoSignIn: true,
  },

  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      void activationEmail({ name: user.name, email: user.email, url });
    },
    sendOnSignUp: true,
    sendOnSignIn: false,
    autoSignInAfterVerification: true,
    expiresIn: env.BETTER_AUTH_EXPIRES_IN,
  },

  user: {
    modelName: 'users',
    fields: {
      email: 'email',
      name: 'name',
      image: 'imageUrl',
    },
    deleteUser: {
      enabled: true,
      sendDeleteAccountVerification: async ({ user, url }) => {
        void deleteUserVerificationEmail({
          name: user.name,
          email: user.email,
          url,
        });
      },
    },
  },

  session: {
    modelName: 'sessions',
    fields: {
      userId: 'userId',
    },
    expiresIn: env.BETTER_AUTH_SESSION_EXPIRES_IN,
    updateAge: env.BETTER_AUTH_UPDATE_AGE,
    storeSessionInDatabase: false,
    cookieCache: {
      enabled: true,
      maxAge: 300,
    },
  },

  account: {
    modelName: 'accounts',
    fields: {
      userId: 'userId',
    },
    encryptOAuthTokens: true,
    storeStateStrategy: 'database',
    accountLinking: {
      enabled: true,
      trustedProviders: ['google', 'facebook', 'linkedin', 'email-password'],
      allowDifferentEmails: false,
    },
  },

  socialProviders: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
  },

  verification: {
    modelName: 'verifications',
    disableCleanup: false,
    storeIdentifier: 'hashed',
    storeInDatabase: true,
  },

  rateLimit: {
    enabled: true,
    window: 10,
    max: 100,
    storage: 'secondary-storage',
    modelName: 'rateLimits',
    customRules: {
      '/get-session': false,
    },
  },

  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: {
      users: UserTable,
      accounts: AccountTable,
      verifications: VerificationTable,
    },
  }),

  secondaryStorage: redisSecondaryStorage,

  advanced: {
    cookiePrefix: 'harubloom',
    database: {
      generateId: 'uuid',
    },
    useSecureCookies: true,
  },
});

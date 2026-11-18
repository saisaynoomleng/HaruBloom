import { createAuthClient } from 'better-auth/react';
import { emailOTPClient, adminClient } from 'better-auth/client/plugins';
import { username } from 'better-auth/plugins';

export const authClient = createAuthClient({
  plugins: [emailOTPClient(), adminClient(), username()],
});

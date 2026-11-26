// 'use server';

// import { renderDeleteuserVerificationEmail } from '@/components/emails/templates/DeleteUserVerificationEmail';
// import { emailClient } from '@/lib/email-client';
// import { env } from '@/lib/env/server';
// import { SendEmailCommand } from '@aws-sdk/client-ses';
// import { getUserAuth } from '../auth.action';
// import { auth } from '@/lib/auth';

// export const deleteUserVerificationEmail = async () => {
//   try {
//     const authData = await getUserAuth();

//     if (!authData?.session) {
//       return;
//     }

//     const { user } = authData;

//     const token = await auth.api.generateToken();

//   } catch (error) {
//     console.error('deleteUserVerificationEmail error', error);
//   }
// };

// // const html = await renderDeleteuserVerificationEmail({
// //   name,
// //   url,
// //   expireAt,
// // });
// // await emailClient.send(
// //   new SendEmailCommand({
// //     Source: env.NOREPLY_EMAIL,

// //     Destination: {
// //       ToAddresses: [email],
// //     },

// //     Message: {
// //       Subject: {
// //         Data: `Confirm your account deletion`,
// //         Charset: 'utf-8',
// //       },

// //       Body: {
// //         Html: {
// //           Data: html,
// //           Charset: 'utf-8s',
// //         },
// //       },
// //     },
// //   }),
// // );

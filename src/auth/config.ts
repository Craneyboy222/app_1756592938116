import NextAuth, { NextAuthOptions } from 'next-auth';
import GitHubProvider from 'next-auth/providers/github';
import GoogleProvider from 'next-auth/providers/google';
export function buildAuthOptions(): NextAuthOptions {
  const providers = [];
  if (process.env.GITHUB_ID && process.env.GITHUB_SECRET){ providers.push(GitHubProvider({ clientId: process.env.GITHUB_ID!, clientSecret: process.env.GITHUB_SECRET! })); }
  if (process.env.GOOGLE_ID && process.env.GOOGLE_SECRET){ providers.push(GoogleProvider({ clientId: process.env.GOOGLE_ID!, clientSecret: process.env.GOOGLE_SECRET! })); }
  return {
    providers,
    session: { strategy: 'jwt' },
    cookies: { sessionToken: { name: '__Host-next-auth.session-token', options: { httpOnly: true, sameSite: 'lax', path: '/', secure: true } } },
    callbacks: {
      async session({ session, token }){ (session as any).userId = token.sub; return session; },
    },
  };
}

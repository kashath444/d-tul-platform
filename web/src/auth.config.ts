import GitHub from "next-auth/providers/github";
import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    }),
  ],
  callbacks: {
    // Basic authorized check for middleware
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isAssessmentPage = nextUrl.pathname.startsWith("/assessments");
      
      // We don't force absolute block here, the "Lock" is handled in the UI
      return true; 
    },
  },
} satisfies NextAuthConfig;

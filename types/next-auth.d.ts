import type { DefaultSession } from "next-auth";

// Avisa ao TypeScript que session.user tem um "id"
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"];
  }
}

import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

// No Next.js 16 o antigo middleware.ts se chama proxy.ts.
// Ele roda ANTES das páginas e aplica o callback "authorized" do auth.config.ts.
export default NextAuth(authConfig).auth;

export const config = {
  // Roda em todas as rotas, exceto API, arquivos estáticos e imagens
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};

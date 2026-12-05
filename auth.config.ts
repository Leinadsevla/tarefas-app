import type { NextAuthConfig } from "next-auth";

// Configuração "leve": sem banco de dados.
// É usada pelo proxy.ts (que roda antes de cada página) e pelo auth.ts.
export const authConfig = {
  pages: {
    signIn: "/login", // para onde mandar quem não está logado
  },
  session: { strategy: "jwt" },
  trustHost: true, // evita o erro "UntrustedHost" ao rodar npm start fora da Vercel
  providers: [], // os providers ficam no auth.ts
  callbacks: {
    // Decide se a rota pode ser acessada
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isPrivate = nextUrl.pathname.startsWith("/tarefas");
      const isAuthPage =
        nextUrl.pathname === "/login" || nextUrl.pathname === "/cadastro";

      // Rota privada: só entra logado (senão vai para /login)
      if (isPrivate) return isLoggedIn;

      // Já logado tentando abrir login/cadastro: manda para /tarefas
      if (isAuthPage && isLoggedIn) {
        return Response.redirect(new URL("/tarefas", nextUrl));
      }

      return true;
    },
    // Coloca o id do usuário dentro da sessão
    session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;

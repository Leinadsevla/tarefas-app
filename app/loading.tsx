// Mostrado enquanto uma página carrega dados (sessão, banco).
// Também funciona como o <Suspense> exigido pelo Next.js 16 (cacheComponents).
export default function Loading() {
  return <p className="muted center">Carregando...</p>;
}

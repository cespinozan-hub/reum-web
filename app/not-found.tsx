import Link from "next/link";

export default function NotFound() {
  return (
    <main className="text-center py-20">
      <h1 className="text-6xl font-black">404</h1>

      <p className="mt-4">Esta página no existe.</p>

      <Link href="/" className="inline-block mt-6 border px-6 py-3 rounded">
        Volver al inicio
      </Link>
    </main>
  );
}

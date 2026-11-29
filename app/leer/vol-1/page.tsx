import Link from "next/link";

export default function LeerVol1() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-4 mb-6">
          <Link href="/" className="border px-4 py-2 rounded">
            Inicio
          </Link>

          <Link href="/ediciones" className="border px-4 py-2 rounded">
            Archivo Histórico
          </Link>

          <a
            href="/periodicos/vol-1.pdf"
            download
            className="bg-black text-white px-4 py-2 rounded"
          >
            Descargar PDF
          </a>
        </div>

        <h1 className="text-5xl font-black mb-2">Vol. 1</h1>

        <p className="text-gray-600 mb-8">Construyendo la alternativa</p>

        <iframe
          src="/periodicos/vol-1.pdf"
          className="w-full h-[85vh] border rounded-xl"
        />
      </div>
    </main>
  );
}

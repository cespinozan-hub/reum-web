import Image from "next/image";
import Link from "next/link";
import { getEdiciones } from "../lib/ediciones";

export default function Ediciones() {
  const ediciones = getEdiciones();

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-5xl font-bold mb-10">Biblioteca REUM</h1>
      <p className="text-gray-600 mt-4 mb-10">
        Archivo digital de publicaciones, documentos y periódicos de REUM.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {ediciones.map((edicion) => (
          <div
            key={edicion.slug}
            className="border rounded-xl overflow-hidden shadow-sm"
          >
            <Image
              src={edicion.portada}
              alt={edicion.titulo}
              width={500}
              height={700}
              className="w-full"
            />

            <div className="p-6">
              <p className="uppercase text-xs tracking-widest text-gray-500">
                Publicación
              </p>

              <h2 className="text-3xl font-black mt-2">{edicion.titulo}</h2>

              <p className="text-sm text-gray-500 mt-3">{edicion.fecha}</p>

              <p className="mt-5 text-gray-700">{edicion.descripcion}</p>

              <Link
                href={`/ediciones/${edicion.slug}`}
                className="inline-block mt-6 bg-black text-white px-5 py-3 rounded-lg font-semibold"
              >
                Ver edición
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

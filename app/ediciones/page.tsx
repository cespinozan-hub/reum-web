import Image from "next/image";
import Link from "next/link";
import { ediciones } from "../data/ediciones";

export default function Ediciones() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-5xl font-bold mb-10">Ediciones</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {ediciones.map((edicion) => (
          <div
            key={edicion.id}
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
              <h2 className="text-2xl font-bold">{edicion.titulo}</h2>

              <p className="mt-3">{edicion.descripcion}</p>

              <Link
                href={`/ediciones/${edicion.slug}`}
                className="inline-block mt-5 bg-black text-white px-4 py-2 rounded"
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

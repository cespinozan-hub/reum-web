import Image from "next/image";
import { ediciones } from "./data/ediciones";

export default function Home() {
  const ultimaEdicion = ediciones[0];

  return (
    <main className="min-h-screen bg-white">
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col items-center">
          <Image
            src="/logos/reum-logo.png"
            alt="REUM"
            width={260}
            height={260}
            priority
          />

          <h1 className="text-7xl font-black mt-6 tracking-tight">REUM</h1>

          <p className="text-xl mt-4 text-gray-600">
            Rebeldía Estudiantil UTEM
          </p>
        </div>

        <div className="mt-16 border rounded-xl p-8">
          <h2 className="text-4xl font-bold mb-8">Última edición</h2>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <Image
              src={ultimaEdicion.portada}
              alt={ultimaEdicion.titulo}
              width={450}
              height={650}
              className="rounded-lg border"
            />

            <div>
              <h3 className="text-3xl font-bold">{ultimaEdicion.titulo}</h3>

              <p className="mt-4 text-lg">{ultimaEdicion.descripcion}</p>

              <div className="flex gap-4 mt-8">
                <a
                  href={ultimaEdicion.pdf}
                  target="_blank"
                  className="bg-black text-white px-5 py-3 rounded"
                >
                  Leer PDF
                </a>

                <a
                  href={ultimaEdicion.pdf}
                  download
                  className="border px-5 py-3 rounded"
                >
                  Descargar
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

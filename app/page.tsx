import Image from "next/image";
import Link from "next/link";
import { getEdiciones } from "./lib/ediciones";

export default function Home() {
  const ultimaEdicion = getEdiciones()[0];

  return (
    <main className="min-h-screen bg-white">
      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/logos/reum-logo.png"
            alt="REUM"
            width={260}
            height={260}
            priority
          />

          <h1 className="text-7xl font-black tracking-tight mt-6">REUM</h1>

          <p className="text-xl mt-3 text-gray-600">
            Rebeldía Estudiantil UTEM
          </p>

          <div className="mt-8">
            <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
              Revista Digital
            </p>

            <h2 className="text-3xl font-bold mt-3">
              Construyendo la alternativa
            </h2>
          </div>
        </div>
      </section>

      {/* ULTIMA EDICION */}

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="border rounded-2xl overflow-hidden bg-white shadow-sm">
          <div className="p-8 border-b">
            <p className="uppercase tracking-[0.25em] text-sm text-gray-500">
              Publicación Actual
            </p>

            <h2 className="text-5xl font-black mt-2">Última Edición</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 p-8">
            <div>
              <Image
                src={ultimaEdicion.portada}
                alt={ultimaEdicion.titulo}
                width={500}
                height={700}
                className="rounded-xl border mx-auto"
              />
            </div>

            <div className="flex flex-col justify-center">
              <p className="uppercase tracking-widest text-gray-500">
                Edición Actual
              </p>

              <h3 className="text-4xl font-black mt-2">
                {ultimaEdicion.titulo}
              </h3>

              <p className="mt-5 text-lg">{ultimaEdicion.descripcion}</p>

              <p className="mt-6 text-gray-600 leading-relaxed">
                Publicación digital de REUM dedicada a la organización
                estudiantil, el análisis de la realidad universitaria y la
                construcción de espacios de discusión y formación política.
              </p>

              <div className="flex flex-wrap gap-4 mt-10">
                <Link
                  href="/leer/vol-1"
                  className="bg-black text-white px-6 py-3 rounded-lg font-semibold"
                >
                  Leer Online
                </Link>

                <a
                  href={ultimaEdicion.pdf}
                  download
                  className="border px-6 py-3 rounded-lg font-semibold"
                >
                  Descargar
                </a>

                <Link
                  href={`/ediciones/${ultimaEdicion.slug}`}
                  className="border px-6 py-3 rounded-lg font-semibold"
                >
                  Ver edición
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCION REUM */}

      <section className="bg-gray-50 border-y">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-4xl font-black mb-8">Sobre REUM</h2>

          <div className="max-w-4xl text-lg leading-relaxed space-y-6">
            <p>
              Somos un colectivo de estudiantes que busca fortalecer la
              organización estudiantil y generar espacios de participación,
              discusión y formación.
            </p>

            <p>
              A través de publicaciones, actividades e iniciativas colectivas
              buscamos aportar al debate sobre la educación, la realidad
              universitaria y las necesidades del movimiento estudiantil.
            </p>
          </div>
        </div>
      </section>

      {/* ARTÍCULOS DESTACADOS */}

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-10">
          <p className="uppercase tracking-[0.25em] text-sm text-gray-500">
            Vol. 1
          </p>

          <h2 className="text-5xl font-black mt-2">Artículos Destacados</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Link
            href="/articulos/movilizacion-utem-2026"
            className="border rounded-xl p-6 hover:shadow-md transition block"
          >
            <h3 className="font-bold text-xl">Movilización en la UTEM 2026</h3>

            <p className="mt-4 text-gray-600">
              Organización estudiantil y la necesidad de reconstruir el
              movimiento estudiantil.
            </p>

            <p className="mt-5 text-sm font-semibold">Leer artículo →</p>
          </Link>

          <Link
            href="/articulos/que-nos-dejo-la-movilizacion"
            className="border rounded-xl p-6 hover:shadow-md transition block"
          >
            <h3 className="font-bold text-xl">
              ¿Qué nos dejó la movilización?
            </h3>

            <p className="mt-4 text-gray-600">
              Reflexiones sobre la experiencia de lucha, organización y
              participación estudiantil.
            </p>

            <p className="mt-5 text-sm font-semibold">Leer artículo →</p>
          </Link>

          <Link
            href="/articulos/mas-alla-de-los-recortes"
            className="border rounded-xl p-6 hover:shadow-md transition block"
          >
            <h3 className="font-bold text-xl">Más allá de los recortes</h3>

            <p className="mt-4 text-gray-600">
              Debate sobre educación, precarización y mercantilización del
              conocimiento.
            </p>

            <p className="mt-5 text-sm font-semibold">Leer artículo →</p>
          </Link>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/articulos"
            className="inline-block border px-6 py-3 rounded-lg font-semibold hover:bg-black hover:text-white transition"
          >
            Ver todos los artículos
          </Link>
        </div>
      </section>
    </main>
  );
}

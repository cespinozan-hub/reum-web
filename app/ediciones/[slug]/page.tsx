import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ediciones } from "../../data/ediciones";

export function generateStaticParams() {
  return ediciones.map((edicion) => ({
    slug: edicion.slug,
  }));
}

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function EdicionPage({ params }: Props) {
  const { slug } = await params;

  const edicion = ediciones.find((e) => e.slug === slug);

  if (!edicion) {
    notFound();
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        <Image
          src={edicion.portada}
          alt={edicion.titulo}
          width={500}
          height={700}
          className="rounded-xl border shadow-sm"
        />

        <div>
          <p className="uppercase tracking-widest text-gray-500">Edición</p>

          <h1 className="text-5xl font-black mt-2">{edicion.titulo}</h1>

          <p className="text-gray-500 mt-3">{edicion.fecha}</p>

          <p className="text-lg mt-6 leading-relaxed">{edicion.descripcion}</p>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
            <p className="text-sm uppercase tracking-widest text-gray-500">
              Contenido
            </p>

            <p className="mt-2">
              Esta edición aborda organización estudiantil, movilización
              universitaria y debate sobre educación y conocimiento.
            </p>
          </div>

          <div className="mt-8 border-t pt-6">
            <h2 className="font-bold text-xl mb-4">Artículos destacados</h2>

            <div className="space-y-4">
              <Link
                href="/articulos/movilizacion-utem-2026"
                className="block border p-4 rounded-lg hover:bg-gray-50 transition"
              >
                <h3 className="font-semibold">Movilización en la UTEM 2026</h3>

                <p className="text-sm text-gray-600 mt-2">
                  Organización estudiantil y reconstrucción del movimiento
                  estudiantil.
                </p>
              </Link>

              <Link
                href="/articulos/que-nos-dejo-la-movilizacion"
                className="block border p-4 rounded-lg hover:bg-gray-50 transition"
              >
                <h3 className="font-semibold">
                  ¿Qué nos dejó la movilización?
                </h3>

                <p className="text-sm text-gray-600 mt-2">
                  Reflexiones y aprendizajes del proceso.
                </p>
              </Link>

              <Link
                href="/articulos/mas-alla-de-los-recortes"
                className="block border p-4 rounded-lg hover:bg-gray-50 transition"
              >
                <h3 className="font-semibold">Más allá de los recortes</h3>

                <p className="text-sm text-gray-600 mt-2">
                  Educación, precarización y conocimiento.
                </p>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="/leer/vol-1"
              className="bg-black text-white px-6 py-3 rounded-lg font-semibold"
            >
              Leer Online
            </a>

            <a
              href={edicion.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="border px-6 py-3 rounded-lg font-semibold"
            >
              Abrir PDF
            </a>

            <a
              href={edicion.pdf}
              download
              className="border px-6 py-3 rounded-lg font-semibold"
            >
              Descargar
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

import Image from "next/image";
import { notFound } from "next/navigation";
import { ediciones } from "../../data/ediciones";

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
      <div className="grid md:grid-cols-2 gap-10">
        <Image
          src={edicion.portada}
          alt={edicion.titulo}
          width={500}
          height={700}
          className="rounded-lg border"
        />

        <div>
          <h1 className="text-5xl font-bold">{edicion.titulo}</h1>

          <p className="mt-4 text-lg">{edicion.descripcion}</p>

          <div className="flex gap-4 mt-8">
            <a
              href={edicion.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white px-5 py-3 rounded"
            >
              Leer PDF
            </a>

            <a href={edicion.pdf} download className="border px-5 py-3 rounded">
              Descargar
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

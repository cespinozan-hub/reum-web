import Link from "next/link";
import { notFound } from "next/navigation";
import { articulos } from "@/app/data/articulos";

export function generateStaticParams() {
  return articulos.map((articulo) => ({
    slug: articulo.slug,
  }));
}

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ArticuloPage({ params }: Props) {
  const { slug } = await params;

  const articulo = articulos.find((a) => a.slug === slug);

  if (!articulo) {
    notFound();
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-10">
        <Link href="/articulos" className="text-gray-600 hover:text-black">
          ← Volver a artículos
        </Link>
      </div>

      <header className="border-b pb-8">
        <p className="uppercase tracking-widest text-gray-500">
          {articulo.edicion}
        </p>

        <h1 className="text-5xl font-black mt-3">{articulo.titulo}</h1>

        <p className="text-xl text-gray-600 mt-5">{articulo.resumen}</p>

        <div className="mt-6 flex gap-4 text-sm text-gray-500">
          <span>{articulo.autor}</span>

          <span>•</span>

          <span>{articulo.fecha}</span>
        </div>
      </header>

      <div className="mt-8 p-6 border-l-4 border-black bg-gray-50">
        <p className="text-lg italic">
          La organización estudiantil no puede existir únicamente cuando estalla
          una coyuntura, debe construirse de forma permanente.
        </p>
      </div>

      <article className="mt-10 space-y-8">
        {articulo.contenido.map((parrafo, index) => (
          <p key={index} className="text-lg leading-8 text-gray-800">
            {parrafo}
          </p>
        ))}
      </article>

      <section className="border-t mt-16 pt-8">
        <h2 className="font-bold text-xl mb-4">Continuar explorando</h2>

        <div className="flex flex-wrap gap-4">
          <Link href="/articulos" className="border px-5 py-3 rounded-lg">
            Todos los artículos
          </Link>

          <Link href="/ediciones/vol-1" className="border px-5 py-3 rounded-lg">
            Ver edición completa
          </Link>

          <Link
            href="/leer/vol-1"
            className="bg-black text-white px-5 py-3 rounded-lg"
          >
            Leer revista
          </Link>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import ProgresoLectura from "@/app/components/ProgresoLectura";
import {
  getArticulo,
  getArticulos,
  slugDeEdicion,
  type Bloque,
} from "@/app/lib/articulos";

export function generateStaticParams() {
  return getArticulos().map((articulo) => ({
    slug: articulo.slug,
  }));
}

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

function Texto({ texto }: { texto: string }) {
  const partes = texto.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {partes.map((parte, i) => {
        if (parte.startsWith("**") && parte.endsWith("**")) {
          return <strong key={i}>{parte.slice(2, -2)}</strong>;
        }
        if (parte.startsWith("*") && parte.endsWith("*") && parte.length > 2) {
          return <em key={i}>{parte.slice(1, -1)}</em>;
        }
        return parte;
      })}
    </>
  );
}

function BloqueArticulo({
  bloque,
  primerParrafo,
}: {
  bloque: Bloque;
  primerParrafo: boolean;
}) {
  switch (bloque.tipo) {
    case "subtitulo":
      return (
        <h2 className="font-display uppercase text-3xl md:text-4xl leading-[1.05] mt-16 mb-6">
          <Texto texto={bloque.texto} />
        </h2>
      );
    case "cita":
      return (
        <blockquote className="my-14 md:-mx-24 border-y-4 border-black py-7 font-display uppercase text-3xl md:text-5xl leading-[1.05]">
          <Texto texto={bloque.texto} />
        </blockquote>
      );
    case "imagen":
      return (
        <figure className="my-12 md:-mx-24">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={bloque.src} alt={bloque.alt} className="w-full" />
          {bloque.alt && (
            <figcaption className="mt-2 text-sm text-gray-600">
              {bloque.alt}
            </figcaption>
          )}
        </figure>
      );
    default:
      return (
        <p className={primerParrafo ? "capitular mb-6" : "mb-6"}>
          <Texto texto={bloque.texto} />
        </p>
      );
  }
}

export default async function ArticuloPage({ params }: Props) {
  const { slug } = await params;

  const articulo = getArticulo(slug);

  if (!articulo) {
    notFound();
  }

  const todos = getArticulos();
  const posicion = todos.findIndex((a) => a.slug === slug);
  const siguiente =
    todos.length > 1 ? todos[(posicion + 1) % todos.length] : undefined;
  const mismaEdicion = todos.filter(
    (a) => a.edicion === articulo.edicion && a.slug !== slug,
  );
  const indicePrimerParrafo = articulo.bloques.findIndex(
    (b) => b.tipo === "parrafo",
  );

  return (
    <main>
      <ProgresoLectura />

      <header className="bg-black text-white">
        <div className="max-w-5xl mx-auto px-6 pt-10 pb-14 md:pb-24">
          <Link
            href="/articulos"
            className="text-sm text-white/70 hover:text-white"
          >
            Volver a artículos
          </Link>

          <p className="mt-14 md:mt-24 text-white/70">{articulo.edicion}</p>

          <h1 className="font-display uppercase text-5xl sm:text-6xl md:text-8xl leading-[0.95] mt-3 break-words">
            {articulo.titulo}
          </h1>

          {articulo.bajada && (
            <p className="font-serif italic text-xl md:text-3xl leading-snug text-white/90 mt-8 max-w-3xl">
              {articulo.bajada}
            </p>
          )}

          <p className="mt-10 text-sm text-white/70">
            Por {articulo.autor}, {articulo.fecha}. {articulo.minutos} min de
            lectura.
          </p>
        </div>
      </header>

      <article className="max-w-2xl mx-auto px-6 py-16 font-serif text-[1.2rem] leading-[1.8]">
        {articulo.bloques.map((bloque, i) => (
          <BloqueArticulo
            key={i}
            bloque={bloque}
            primerParrafo={i === indicePrimerParrafo}
          />
        ))}
      </article>

      {siguiente && (
        <Link
          href={`/articulos/${siguiente.slug}`}
          className="block bg-black text-white hover:bg-neutral-900 transition-colors"
        >
          <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
            <p className="text-white/70">Siguiente artículo</p>
            <p className="font-display uppercase text-4xl md:text-7xl leading-[0.98] mt-3">
              {siguiente.titulo}
            </p>
            {siguiente.bajada && (
              <p className="font-serif italic text-xl text-white/80 mt-5 max-w-2xl">
                {siguiente.bajada}
              </p>
            )}
          </div>
        </Link>
      )}

      <section className="max-w-5xl mx-auto px-6 py-14">
        {mismaEdicion.length > 1 && (
          <div className="mb-12">
            <h2 className="font-display uppercase text-2xl mb-4">
              También en {articulo.edicion}
            </h2>
            <ul className="divide-y border-y">
              {mismaEdicion.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/articulos/${a.slug}`}
                    className="block py-4 font-serif text-xl hover:underline"
                  >
                    {a.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-4">
          <Link href="/articulos" className="border px-5 py-3 rounded-lg">
            Todos los artículos
          </Link>

          <Link
            href={`/ediciones/${slugDeEdicion(articulo.edicion)}`}
            className="border px-5 py-3 rounded-lg"
          >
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

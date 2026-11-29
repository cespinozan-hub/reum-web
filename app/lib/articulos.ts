import fs from "node:fs";
import matter from "gray-matter";
import path from "node:path";

export type Bloque =
  | { tipo: "parrafo"; texto: string }
  | { tipo: "subtitulo"; texto: string }
  | { tipo: "cita"; texto: string }
  | { tipo: "imagen"; src: string; alt: string };

export type Articulo = {
  slug: string;
  titulo: string;
  bajada: string;
  edicion: string;
  autor: string;
  fecha: string;
  orden: number;
  minutos: number;
  bloques: Bloque[];
};

const DIRECTORIO = path.join(process.cwd(), "content", "articulos");

function aBloques(cuerpo: string): Bloque[] {
  return cuerpo
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b): Bloque => {
      const unaLinea = b.replace(/\n/g, " ");
      if (b.startsWith("## ")) {
        return { tipo: "subtitulo", texto: unaLinea.slice(3) };
      }
      if (b.startsWith(">")) {
        return { tipo: "cita", texto: unaLinea.replace(/>\s?/g, "").trim() };
      }
      const imagen = b.match(/^!\[(.*?)\]\((.+?)\)$/);
      if (imagen) {
        return { tipo: "imagen", alt: imagen[1], src: imagen[2] };
      }
      return { tipo: "parrafo", texto: unaLinea };
    });
}

function leerArticulo(archivo: string): Articulo {
  const raw = fs.readFileSync(path.join(DIRECTORIO, archivo), "utf8");
  const { data: datos, content } = matter(raw);
  const cuerpo = content.replace(/\r\n/g, "\n");
  const bloques = aBloques(cuerpo);
  const palabras = cuerpo.split(/\s+/).filter(Boolean).length;

  return {
    slug: archivo.replace(/\.md$/, ""),
    titulo: String(datos.titulo ?? archivo),
    bajada: String(datos.bajada ?? ""),
    edicion: String(datos.edicion ?? ""),
    autor: String(datos.autor ?? "REUM"),
    fecha: String(datos.fecha ?? ""),
    orden: Number(datos.orden) || 0,
    minutos: Math.max(1, Math.round(palabras / 200)),
    bloques,
  };
}

export function getArticulos(): Articulo[] {
  if (!fs.existsSync(DIRECTORIO)) return [];
  return fs
    .readdirSync(DIRECTORIO)
    .filter((f) => f.endsWith(".md"))
    .map(leerArticulo)
    .sort((a, b) => a.orden - b.orden || a.titulo.localeCompare(b.titulo));
}

export function getArticulo(slug: string): Articulo | undefined {
  return getArticulos().find((a) => a.slug === slug);
}

export function slugDeEdicion(edicion: string): string {
  return edicion.toLowerCase().replace(/[.\s]+/g, "-").replace(/-$/, "");
}

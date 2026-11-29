import fs from "node:fs";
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

function limpiarValor(valor: string): string {
  const v = valor.trim();
  if (v.startsWith('"') && v.endsWith('"') && v.length >= 2) {
    try {
      return JSON.parse(v);
    } catch {
      return v.slice(1, -1);
    }
  }
  if (v.startsWith("'") && v.endsWith("'") && v.length >= 2) {
    return v.slice(1, -1).replace(/''/g, "'");
  }
  return v;
}

function separarFrontmatter(raw: string) {
  const texto = raw.replace(/\r\n/g, "\n");
  const match = texto.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { datos: {} as Record<string, string>, cuerpo: texto };

  const datos: Record<string, string> = {};
  for (const linea of match[1].split("\n")) {
    const i = linea.indexOf(":");
    if (i === -1) continue;
    datos[linea.slice(0, i).trim()] = limpiarValor(linea.slice(i + 1));
  }
  return { datos, cuerpo: match[2] };
}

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
  const { datos, cuerpo } = separarFrontmatter(raw);
  const bloques = aBloques(cuerpo);
  const palabras = cuerpo.split(/\s+/).filter(Boolean).length;

  return {
    slug: archivo.replace(/\.md$/, ""),
    titulo: datos.titulo ?? archivo,
    bajada: datos.bajada ?? "",
    edicion: datos.edicion ?? "",
    autor: datos.autor ?? "REUM",
    fecha: datos.fecha ?? "",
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

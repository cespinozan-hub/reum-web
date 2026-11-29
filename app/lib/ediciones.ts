import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Edicion = {
  slug: string;
  titulo: string;
  fecha: string;
  descripcion: string;
  portada: string;
  pdf: string;
  orden: number;
};

const DIRECTORIO = path.join(process.cwd(), "content", "ediciones");

// Devuelve las ediciones de la más nueva a la más antigua.
export function getEdiciones(): Edicion[] {
  if (!fs.existsSync(DIRECTORIO)) return [];

  return fs
    .readdirSync(DIRECTORIO)
    .filter((archivo) => archivo.endsWith(".md"))
    .map((archivo): Edicion => {
      const { data } = matter(
        fs.readFileSync(path.join(DIRECTORIO, archivo), "utf8"),
      );
      return {
        slug: archivo.replace(/\.md$/, ""),
        titulo: String(data.titulo ?? archivo),
        fecha: String(data.fecha ?? ""),
        descripcion: String(data.descripcion ?? ""),
        portada: String(data.portada ?? ""),
        pdf: String(data.pdf ?? ""),
        orden: Number(data.orden) || 0,
      };
    })
    .sort((a, b) => b.orden - a.orden);
}

import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Proyecto = CollectionEntry<'proyectos'>;

/** "es/nativy" -> "nativy" */
export const slugOf = (p: Proyecto) => p.id.split('/').slice(1).join('/');

/** Proyectos publicados de un idioma, ordenados por `orden`. */
export async function getProyectos(lang: Lang): Promise<Proyecto[]> {
  const all = await getCollection(
    'proyectos',
    (p) => p.id.startsWith(`${lang}/`) && !p.data.borrador,
  );
  return all.sort((a, b) => a.data.orden - b.data.orden);
}

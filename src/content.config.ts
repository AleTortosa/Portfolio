import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * PROYECTOS
 * Un archivo .md por proyecto y por idioma:
 *   src/content/proyectos/es/nativy.md
 *   src/content/proyectos/en/nativy.md
 * El nombre del archivo es la URL: /es/proyectos/nativy/
 * Si falta un campo obligatorio, Astro avisa al arrancar.
 */
const proyectos = defineCollection({
  loader: glob({ base: './src/content/proyectos', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      /** Una o dos frases. Sale en la tarjeta del listado y en la cabecera del detalle. */
      resumen: z.string(),
      /** Ej.: "Trabajo de fin de grado", "Proyecto personal", "Cliente" */
      tipo: z.string(),
      /** Ej.: "Diseño + desarrollo" */
      rol: z.string(),
      anio: z.string().optional(),
      /** Orden en el listado (1 = primero) */
      orden: z.number(),
      portada: image(),
      portadaAlt: z.string(),
      stack: z.array(z.string()),
      enlaces: z
        .object({
          demo: z.string().optional(),
          codigo: z.string().optional(),
          web: z.string().optional(),
        })
        .default({}),
      /** Notas numeradas sobre la portada. x/y en % de la imagen. */
      anotaciones: z
        .array(z.object({ x: z.number(), y: z.number(), texto: z.string() }))
        .default([]),
      /** true = no se publica */
      borrador: z.boolean().default(false),
    }),
});

export const collections = { proyectos };

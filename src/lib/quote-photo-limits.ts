/**
 * El tope de fotos, en su propio archivo.
 *
 * `quote-photo.ts` corre solo en el servidor: importa la clave privada de
 * Supabase. La pantalla necesita el mismo número, así que vive acá, donde
 * los dos lo pueden leer sin arrastrar nada del servidor al navegador.
 */

/** Fotos por cotización. Más que esto no agrega información, solo demora. */
export const MAX_FOTOS = 6;

import type { PersonajeDetalle, RespuestaPersonajes } from "../types/personaje";

const urlApi = import.meta.env.VITE_API_URL;

export async function obtenerPersonajes(
  busqueda: string,
  pagina: number,
): Promise<RespuestaPersonajes> {
  const url = new URL(urlApi);
  const busquedaLimpia = busqueda.trim();

  url.searchParams.set("page", String(pagina));

  if (busquedaLimpia.length > 0) {
    url.searchParams.set("name", busquedaLimpia);
  }

  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    if (respuesta.status === 404) {
      return {
        info: {
          count: 0,
          pages: 0,
          next: null,
          prev: null,
        },
        results: [],
      };
    }

    throw new Error("No se pudo obtener la informacion de la API.");
  }

  return respuesta.json() as Promise<RespuestaPersonajes>;
}

export async function obtenerPersonajePorId(id: string): Promise<PersonajeDetalle> {
  const url = new URL(`${urlApi}/${id}`);
  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error("No se pudo obtener el detalle del personaje.");
  }

  return respuesta.json() as Promise<PersonajeDetalle>;
}

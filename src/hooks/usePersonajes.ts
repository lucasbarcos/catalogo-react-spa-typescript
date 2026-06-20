import { useEffect, useState } from "react";
import { obtenerPersonajes } from "../services/apiPersonajes";
import type { InfoPersonajes, Personaje } from "../types/personaje";

interface UsePersonajesResultado {
  personajes: Personaje[];
  info: InfoPersonajes | null;
  cargando: boolean;
  error: string | null;
}

export function usePersonajes(
  busqueda: string,
  pagina: number,
): UsePersonajesResultado {
  const [personajes, setPersonajes] = useState<Personaje[]>([]);
  const [info, setInfo] = useState<InfoPersonajes | null>(null);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let componenteActivo = true;

    const cargarPersonajes = async () => {
      try {
        setCargando(true);
        setError(null);
        const datos = await obtenerPersonajes(busqueda, pagina);

        if (componenteActivo) {
          setPersonajes(datos.results);
          setInfo(datos.info);
        }
      } catch (errorPeticion) {
        if (componenteActivo) {
          const mensaje =
            errorPeticion instanceof Error
              ? errorPeticion.message
              : "Ocurrio un error inesperado.";
          setError(mensaje);
          setInfo(null);
        }
      } finally {
        if (componenteActivo) {
          setCargando(false);
        }
      }
    };

    cargarPersonajes();

    return () => {
      componenteActivo = false;
    };
  }, [busqueda, pagina]);

  return { personajes, info, cargando, error };
}

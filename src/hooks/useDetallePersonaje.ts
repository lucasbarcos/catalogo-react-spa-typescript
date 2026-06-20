import { useEffect, useState } from "react";
import { obtenerPersonajePorId } from "../services/apiPersonajes";
import type { PersonajeDetalle } from "../types/personaje";

interface UseDetallePersonajeResultado {
  personaje: PersonajeDetalle | null;
  cargando: boolean;
  error: string | null;
}

export function useDetallePersonaje(id: string | undefined): UseDetallePersonajeResultado {
  const [personaje, setPersonaje] = useState<PersonajeDetalle | null>(null);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let componenteActivo = true;

    const cargarDetalle = async () => {
      if (id === undefined) {
        setError("No se encontro el identificador del personaje.");
        setCargando(false);
        return;
      }

      try {
        setCargando(true);
        setError(null);
        const datos = await obtenerPersonajePorId(id);

        if (componenteActivo) {
          setPersonaje(datos);
        }
      } catch (errorPeticion) {
        if (componenteActivo) {
          const mensaje =
            errorPeticion instanceof Error
              ? errorPeticion.message
              : "Ocurrio un error inesperado.";
          setError(mensaje);
        }
      } finally {
        if (componenteActivo) {
          setCargando(false);
        }
      }
    };

    cargarDetalle();

    return () => {
      componenteActivo = false;
    };
  }, [id]);

  return { personaje, cargando, error };
}

import { TarjetaPersonaje } from "./TarjetaPersonaje";
import type { Personaje } from "../types/personaje";

interface ListaPersonajesProps {
  personajes: Personaje[];
}

export function ListaPersonajes({ personajes }: ListaPersonajesProps) {
  if (personajes.length === 0) {
    return <p className="mensaje-vacio">No se encontraron personajes.</p>;
  }

  return (
    <section className="grilla-personajes" aria-label="Resultados de personajes">
      {personajes.map((personaje) => (
        <TarjetaPersonaje key={personaje.id} personaje={personaje} />
      ))}
    </section>
  );
}

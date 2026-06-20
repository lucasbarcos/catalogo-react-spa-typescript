import type { ChangeEvent } from "react";

interface BuscadorProps {
  valorBusqueda: string;
  alCambiarBusqueda: (valor: string) => void;
}

export function Buscador({
  valorBusqueda,
  alCambiarBusqueda,
}: BuscadorProps) {
  const manejarCambio = (evento: ChangeEvent<HTMLInputElement>) => {
    alCambiarBusqueda(evento.target.value);
  };

  return (
    <div className="formulario-busqueda">
      <label htmlFor="busqueda-personaje">Buscar por nombre</label>
      <div className="fila-busqueda">
        <input
          id="busqueda-personaje"
          type="text"
          placeholder="Ej: Morty, Summer, Rick"
          value={valorBusqueda}
          onChange={manejarCambio}
        />
      </div>
    </div>
  );
}

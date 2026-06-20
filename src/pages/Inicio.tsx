import { useState } from "react";
import { Buscador } from "../components/Buscador";
import { ListaPersonajes } from "../components/ListaPersonajes";
import { Paginacion } from "../components/Paginacion";
import { usePersonajes } from "../hooks/usePersonajes";

export function Inicio() {
  const [busqueda, setBusqueda] = useState<string>("");
  const [paginaActual, setPaginaActual] = useState<number>(1);
  const { personajes, info, cargando, error } = usePersonajes(
    busqueda,
    paginaActual,
  );
  const totalPaginas = info?.pages ?? 0;

  const cambiarBusqueda = (valor: string) => {
    setBusqueda(valor);
    setPaginaActual(1);
  };

  const cambiarPagina = (pagina: number) => {
    setPaginaActual(pagina);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Buscador
        valorBusqueda={busqueda}
        alCambiarBusqueda={cambiarBusqueda}
      />

      {cargando && <p className="mensaje-estado">Cargando personajes...</p>}
      {error !== null && <p className="mensaje-estado mensaje-error">{error}</p>}
      {!cargando && error === null && (
        <>
          <ListaPersonajes personajes={personajes} />
          <Paginacion
            paginaActual={paginaActual}
            totalPaginas={totalPaginas}
            alCambiarPagina={cambiarPagina}
          />
        </>
      )}
    </>
  );
}

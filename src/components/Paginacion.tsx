interface PaginacionProps {
  paginaActual: number;
  totalPaginas: number;
  alCambiarPagina: (pagina: number) => void;
}

const obtenerPaginasVisibles = (
  paginaActual: number,
  totalPaginas: number,
): Array<number | "..."> => {
  if (totalPaginas <= 7) {
    return Array.from({ length: totalPaginas }, (_, indice) => indice + 1);
  }

  const paginas = new Set<number>([
    1,
    totalPaginas,
    paginaActual - 1,
    paginaActual,
    paginaActual + 1,
  ]);

  const paginasOrdenadas = Array.from(paginas)
    .filter((pagina) => pagina >= 1 && pagina <= totalPaginas)
    .sort((a, b) => a - b);

  return paginasOrdenadas.reduce<Array<number | "...">>((resultado, pagina) => {
    const ultimaPagina = resultado[resultado.length - 1];

    if (typeof ultimaPagina === "number" && pagina - ultimaPagina > 1) {
      resultado.push("...");
    }

    resultado.push(pagina);
    return resultado;
  }, []);
};

export function Paginacion({
  paginaActual,
  totalPaginas,
  alCambiarPagina,
}: PaginacionProps) {
  if (totalPaginas <= 1) {
    return null;
  }

  const paginasVisibles = obtenerPaginasVisibles(paginaActual, totalPaginas);

  return (
    <nav className="paginacion" aria-label="Paginacion de personajes">
      <div className="numeros-pagina">
        {paginasVisibles.map((pagina, indice) =>
          pagina === "..." ? (
            <span key={`separador-${indice}`}>...</span>
          ) : (
            <button
              className={pagina === paginaActual ? "pagina-activa" : ""}
              key={pagina}
              type="button"
              onClick={() => alCambiarPagina(pagina)}
            >
              {pagina}
            </button>
          ),
        )}
      </div>
    </nav>
  );
}

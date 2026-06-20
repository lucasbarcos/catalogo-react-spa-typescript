import { Link, useParams } from "react-router-dom";
import { useDetallePersonaje } from "../hooks/useDetallePersonaje";
import { useFavoritos } from "../hooks/useFavoritos";

export function DetallePersonaje() {
  const { id } = useParams<"id">();
  const { personaje, cargando, error } = useDetallePersonaje(id);
  const { esFavorito, alternarFavorito } = useFavoritos();

  if (cargando) {
    return <p className="mensaje-estado">Cargando detalle...</p>;
  }

  if (error !== null) {
    return (
      <section className="panel-detalle">
        <p className="mensaje-estado mensaje-error">{error}</p>
        <Link className="enlace-volver" to="/">
          Volver al inicio
        </Link>
      </section>
    );
  }

  if (personaje === null) {
    return (
      <section className="panel-detalle">
        <p className="mensaje-estado">No se encontro el personaje.</p>
        <Link className="enlace-volver" to="/">
          Volver al inicio
        </Link>
      </section>
    );
  }

  const favorito = esFavorito(personaje.id);
  const tieneTipo = personaje.type.trim().length > 0;

  return (
    <section className="panel-detalle">
      <Link className="enlace-volver" to="/">
        Volver al inicio
      </Link>
      <article className="detalle-personaje">
        <img src={personaje.image} alt={`Retrato de ${personaje.name}`} />
        <div className="detalle-contenido">
          <div className="fila-titulo">
            <h2>{personaje.name}</h2>
            <span className={`estado estado-${personaje.status.toLowerCase()}`}>
              {personaje.status}
            </span>
          </div>

          <p>{personaje.species}</p>

          <div className="lista-datos">
            <div>
              <p className="titulo-dato">Origen</p>
              <p className="valor-dato">{personaje.origin.name}</p>
            </div>
            <div>
              <p className="titulo-dato">Ubicacion</p>
              <p className="valor-dato">{personaje.location.name}</p>
            </div>
            <div>
              <p className="titulo-dato">Genero</p>
              <p className="valor-dato">{personaje.gender}</p>
            </div>
            {tieneTipo && (
              <div>
                <p className="titulo-dato">Tipo</p>
                <p className="valor-dato">{personaje.type}</p>
              </div>
            )}
            <div>
              <p className="titulo-dato">Episodios</p>
              <p className="valor-dato">{personaje.episode.length}</p>
            </div>
          </div>

          <button
            className={`boton-favorito ${favorito ? "boton-favorito-activo" : ""}`}
            type="button"
            onClick={() => alternarFavorito(personaje)}
          >
            {favorito ? "Favorito agregado" : "Agregar a favoritos"}
          </button>
        </div>
      </article>
    </section>
  );
}

import type { KeyboardEvent, MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useFavoritos } from "../hooks/useFavoritos";
import type { Personaje } from "../types/personaje";

interface TarjetaPersonajeProps {
  personaje: Personaje;
}

export function TarjetaPersonaje({ personaje }: TarjetaPersonajeProps) {
  const navigate = useNavigate();
  const { esFavorito, alternarFavorito } = useFavoritos();
  const favorito = esFavorito(personaje.id);
  const rutaDetalle = `/item/${personaje.id}`;

  const abrirDetalle = () => {
    navigate(rutaDetalle);
  };

  const manejarTecla = (evento: KeyboardEvent<HTMLElement>) => {
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      abrirDetalle();
    }
  };

  const manejarFavorito = (evento: MouseEvent<HTMLButtonElement>) => {
    evento.stopPropagation();
    alternarFavorito(personaje);
  };

  const detenerTeclaBoton = (evento: KeyboardEvent<HTMLButtonElement>) => {
    evento.stopPropagation();
  };

  return (
    <article
      className={`tarjeta-personaje tarjeta-${personaje.status.toLowerCase()}`}
      onClick={abrirDetalle}
      onKeyDown={manejarTecla}
      role="button"
      tabIndex={0}
    >
      <img src={personaje.image} alt={`Retrato de ${personaje.name}`} />
      <div className="contenido-tarjeta">
        <div className="fila-titulo">
          <h2>{personaje.name}</h2>
          <span className={`estado estado-${personaje.status.toLowerCase()}`}>
            {personaje.status}
          </span>
        </div>
        <p>{personaje.species}</p>
        <div className="acciones-tarjeta">
          <span className="enlace-detalle">Ver detalle</span>
          <button
            className={`boton-favorito ${favorito ? "boton-favorito-activo" : ""}`}
            type="button"
            onClick={manejarFavorito}
            onKeyDown={detenerTeclaBoton}
          >
            {favorito ? "Favorito agregado" : "Agregar favorito"}
          </button>
        </div>
      </div>
    </article>
  );
}

import { NavLink } from "react-router-dom";
import { useFavoritos } from "../hooks/useFavoritos";
import { useTema } from "../hooks/useTema";

export function Encabezado() {
  const { cantidadFavoritos } = useFavoritos();
  const { tema, alternarTema } = useTema();

  return (
    <header className="encabezado">
      <div>
        <p className="subtitulo">Rick and Morty API</p>
        <h1>Explorador de personajes</h1>
      </div>
      <nav className="navegacion">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/login">Login</NavLink>
        <span>Favoritos: {cantidadFavoritos}</span>
        <button
          className="boton-tema"
          type="button"
          onClick={alternarTema}
          aria-label="Cambiar modo claro u oscuro"
          title="Cambiar modo"
        >
          <span aria-hidden="true">☾</span>
          {tema === "claro" ? "Oscuro" : "Claro"}
        </button>
      </nav>
    </header>
  );
}

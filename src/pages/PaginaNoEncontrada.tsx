import { Link } from "react-router-dom";

export function PaginaNoEncontrada() {
  return (
    <section className="pagina-no-encontrada">
      <p className="subtitulo">Error 404</p>
      <h2>Pagina no encontrada</h2>
      <p>La direccion ingresada no existe dentro de la aplicacion.</p>
      <Link className="enlace-volver" to="/">
        Volver al inicio
      </Link>
    </section>
  );
}

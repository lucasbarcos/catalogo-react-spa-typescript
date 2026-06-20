interface PiePaginaProps {
  autor: string;
  anio: number;
}

export function PiePagina({ autor, anio }: PiePaginaProps) {
  return (
    <footer className="pie-pagina">
      <p>
        React-js. {anio} - {autor}
      </p>
    </footer>
  );
}

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { TemaContext, type Tema, type TemaContexto } from "./tema";

interface TemaProviderProps {
  children: ReactNode;
}

const obtenerTemaInicial = (): Tema => {
  const temaGuardado = window.localStorage.getItem("tema");
  return temaGuardado === "oscuro" ? "oscuro" : "claro";
};

export function TemaProvider({ children }: TemaProviderProps) {
  const [tema, setTema] = useState<Tema>(obtenerTemaInicial);

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    window.localStorage.setItem("tema", tema);
  }, [tema]);

  const alternarTema = () => {
    setTema((temaActual) => (temaActual === "claro" ? "oscuro" : "claro"));
  };

  const valorContexto = useMemo<TemaContexto>(
    () => ({
      tema,
      alternarTema,
    }),
    [tema],
  );

  return (
    <TemaContext.Provider value={valorContexto}>
      {children}
    </TemaContext.Provider>
  );
}

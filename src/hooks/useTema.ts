import { useContext } from "react";
import { TemaContext, type TemaContexto } from "../context/tema";

export function useTema(): TemaContexto {
  const contexto = useContext(TemaContext);

  if (contexto === undefined) {
    throw new Error("useTema debe usarse dentro de TemaProvider.");
  }

  return contexto;
}

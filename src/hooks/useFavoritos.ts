import { useContext } from "react";
import { FavoritosContext, type FavoritosContexto } from "../context/favoritos";

export function useFavoritos(): FavoritosContexto {
  const contexto = useContext(FavoritosContext);

  if (contexto === undefined) {
    throw new Error("useFavoritos debe usarse dentro de FavoritosProvider.");
  }

  return contexto;
}

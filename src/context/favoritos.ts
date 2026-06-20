import { createContext } from "react";
import type { Personaje } from "../types/personaje";

export interface FavoritosContexto {
  favoritos: Personaje[];
  cantidadFavoritos: number;
  esFavorito: (id: number) => boolean;
  alternarFavorito: (personaje: Personaje) => void;
}

export const FavoritosContext = createContext<FavoritosContexto | undefined>(
  undefined,
);

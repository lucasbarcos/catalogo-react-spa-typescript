import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { FavoritosContext, type FavoritosContexto } from "./favoritos";
import type { Personaje } from "../types/personaje";

interface FavoritosProviderProps {
  children: ReactNode;
}

export function FavoritosProvider({ children }: FavoritosProviderProps) {
  const [favoritos, setFavoritos] = useState<Personaje[]>([]);

  const esFavorito = useCallback((id: number) => {
    return favoritos.some((personaje) => personaje.id === id);
  }, [favoritos]);

  const alternarFavorito = useCallback((personaje: Personaje) => {
    setFavoritos((favoritosActuales) => {
      const yaExiste = favoritosActuales.some(
        (favorito) => favorito.id === personaje.id,
      );

      if (yaExiste) {
        return favoritosActuales.filter((favorito) => favorito.id !== personaje.id);
      }

      return [...favoritosActuales, personaje];
    });
  }, []);

  const valorContexto = useMemo<FavoritosContexto>(
    () => ({
      favoritos,
      cantidadFavoritos: favoritos.length,
      esFavorito,
      alternarFavorito,
    }),
    [alternarFavorito, esFavorito, favoritos],
  );

  return (
    <FavoritosContext.Provider value={valorContexto}>
      {children}
    </FavoritosContext.Provider>
  );
}

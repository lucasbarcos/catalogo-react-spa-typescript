import { createContext } from "react";

export type Tema = "claro" | "oscuro";

export interface TemaContexto {
  tema: Tema;
  alternarTema: () => void;
}

export const TemaContext = createContext<TemaContexto | undefined>(undefined);

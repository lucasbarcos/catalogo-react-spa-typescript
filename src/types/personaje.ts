export interface Personaje {
  id: number;
  name: string;
  status: "Alive" | "Dead" | "unknown";
  species: string;
  gender: "Female" | "Male" | "Genderless" | "unknown";
  image: string;
  location: {
    name: string;
  };
  origin: {
    name: string;
  };
}

export interface PersonajeDetalle extends Personaje {
  type: string;
  episode: string[];
  url: string;
  created: string;
}

export interface InfoPersonajes {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface RespuestaPersonajes {
  info: InfoPersonajes;
  results: Personaje[];
}

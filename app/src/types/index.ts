export interface Character {
  name: string;
  height: string;
  mass: string;
  hair_color: string;
  skin_color: string;
  eye_color: string;
  birth_year: string;
  gender: string;
  homeworld: string;
  films: string[];
  species: string[];
  vehicles: string[];
  starships: string[];
  created: string;
  edited: string;
  url: string;
}

export interface Planet {
  name: string;
  climate: string;
  terrain: string;
  residents: string[];
}

export interface CharacterDetails extends Character {
  homeworldData?: Planet;
  filmCount?: number;
}

export interface FilterOptions {
  homeworld: string;
  film: string;
  species: string;
}
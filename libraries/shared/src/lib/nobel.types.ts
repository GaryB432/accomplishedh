export interface Affiliation {
  city: string;
  name: string;
  country: string;
}

export interface Laureate {
  id: string;
  born: string;
  died: string;
  prizes: Prize[];
  surname: string;
  bornCity?: string;
  diedCity?: string;
  firstname: string;
  bornCountry: string;
  diedCountry?: string;
  bornCountryCode: string;
  diedCountryCode?: string;
  gender: "female" | "male" | "org";
}

export interface Prize {
  url?: string;
  year: string;
  share: string;
  portrait: "tbd";
  category: string;
  motivation: string;
  affiliations: Affiliation[];
}

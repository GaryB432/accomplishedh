import type { FowRootCategoryV1 } from "./dto.types";

export type AccomplishedHuman = {
  serial: string | undefined;
  wb: { id: string; type: "item" };
  name: string;
  images: { caption: string; size: number; src: string }[];
  notes?: string[];
};

export type EsteemedIndividual = AccomplishedHuman & {
  bullshit: boolean;
  inventory: FowRootCategoryV1[];
  knownFor: string;
  dob: string;
  yob: string;
};

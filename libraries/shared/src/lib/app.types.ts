import type { Portrait } from "./shared";
import type { FowRootCategoryV1 } from "./dto.types";

export type RequireOneField<T, K extends keyof T> = Partial<T> &
  Required<Pick<T, K>>;

export type AccomplishedHuman = {
  serial?: string | undefined;
  wb: { id: string; type: "item" };
  name: string;
  images: { caption: string; size: number; src: string }[];
  notes?: string[];
};

export type EsteemedIndividual = AccomplishedHuman & {
  inventory: FowRootCategoryV1[];
  portrait?: Portrait;
  knownFor: string;
  dob: string;
  yob: string;
};

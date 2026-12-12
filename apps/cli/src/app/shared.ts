import type { Portrait } from "@accomplishedh/shared";

export interface SharedOptions {
  dryRun?: boolean;
  verbose?: boolean;
}

export type EsteemedIndividual = {
  dob: string;
  id: string;
  name: string;
  serial: string | undefined;
  portrait: Portrait;
};

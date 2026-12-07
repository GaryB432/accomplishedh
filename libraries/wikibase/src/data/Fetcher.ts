import { batchify } from "@accomplishedh/shared";

import type { WikibaseResponse } from "../types/responses";

import { USER_AGENT, type Entities } from "../types";
import { fromDictionary } from "../logic/translators";
import { entities_get_url, type EntityPropertyName } from "./urls";

export interface IDataFetcher {
  fetchLabels(
    ids: Record<string, unknown> | string[],
  ): Promise<Record<string, string>>;
  fetchEntities(
    ids: Record<string, unknown> | string[],
    props: EntityPropertyName[],
  ): Promise<Entities | undefined>;
}

export class DataFetcher implements IDataFetcher {
  private readonly fetcher: typeof globalThis.fetch;
  public constructor(fetcher: typeof globalThis.fetch) {
    this.fetcher = fetcher;
  }
  public async fetchEntities(
    ids: Record<string, unknown> | string[],
    props: EntityPropertyName[],
  ): Promise<Entities | undefined> {
    const sids = Array.isArray(ids) ? ids : Object.keys(ids);
    if (sids.length === 0 || props.length === 0) {
      console.log("do not get empty arrays");
      return {};
    }
    const entityUrl = entities_get_url({
      ids: sids,
      props,
    });

    const headers = {
      Accept: "application/sparql-results+json",
      "User-Agent": USER_AGENT,
    };

    const response = await this.fetcher(entityUrl, { headers });
    const entityData = (await response.json()) as WikibaseResponse;

    if (entityData.success === 1) {
      return entityData.entities!;
    } else {
      const { error, warnings } = entityData;
      if (warnings) {
        Object.keys(warnings).forEach((k) => {
          console.warn(`${k} warning(s):`);
          Object.values(warnings[k]!).forEach((w) => console.warn(w));
        });
      }
      if (error) {
        console.error(error?.info);
        throw new Error("see above");
      }
    }
    return {};
  }

  public async fetchLabels(
    ids: Record<string, unknown> | string[],
  ): Promise<Record<string, string>> {
    const sids = Array.isArray(ids) ? ids : Object.keys(ids);
    const label_record: Record<string, string> = {};
    if (sids.length > 0) {
      const batches = batchify(sids);
      for (const batch of batches) {
        const labeled_people = await this.fetchEntities(batch, ["labels"]);

        for (const ent of Object.values(labeled_people ?? {})) {
          label_record[ent.id] = fromDictionary(ent.labels);
        }
      }
    }
    return label_record;
  }
}

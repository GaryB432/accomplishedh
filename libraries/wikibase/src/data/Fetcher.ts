import { batchify } from "@accomplishedh/shared";

import type { WikibaseResponse } from "../types/responses";

import { USER_AGENT } from "../constants";
import { fromDictionary } from "../logic/translators";
import {
  entities_get_url,
  thumbnail_query_url,
  type EntityPropertyName,
} from "./urls";
import {
  type CommonsPage,
  type CommonsResponse,
  type Entities,
  type ItemEntity,
} from "../types";

const reset = "\x1b[0m";

const banner = [
  "",
  "                                        _ _     _              _ _    _ ",
  "     /\\                                | (_)   | |            | | |  | |",
  "    /  \\   ___ ___ ___  _ __ ___  _ __ | |_ ___| |__   ___  __| | |__| |",
  "   / /\\ \\ / __/ __/ _ \\| '_ ` _ \\| '_ \\| | / __| '_ \\ / _ \\/ _` |  __  |",
  "  / ____ \\ (_| (_| (_) | | | | | | |_) | | \\__ \\ | | |  __/ (_| | |  | |",
  " /_/    \\_\\___\\___\\___/|_| |_| |_| .__/|_|_|___/_| |_|\\___|\\__,_|_|  |_|",
  "                                 | |                                    ",
  [
    "  ",
    `\x1b[32mO S F${reset}`,
    "  |  ",
    `\x1b[1;33mW I K I D A T A${reset}`,
    "  |_|",
    "                                   ",
  ].join(" "),
  "",
];

console.log(banner.join("\n"));

const headers = {
  Accept: "application/sparql-results+json",
  "User-Agent": USER_AGENT,
};

type CommonsItemEntity = CommonsPage & ItemEntity;
type CommonsItemMap = Record<string, CommonsItemEntity>;

export interface IDataFetcher {
  fetchLabels(
    ids: Record<string, unknown> | string[],
  ): Promise<Record<string, string>>;
  fetchCommonsPages(
    ids: Record<string, unknown> | string[],
    width?: number,
  ): Promise<CommonsItemMap>;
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

  public async fetchCommonsPages(
    ids: Record<string, unknown> | string[],
    width: number,
  ): Promise<CommonsItemMap> {
    const idList = Array.isArray(ids) ? ids : Object.keys(ids);
    if (idList.length === 0) {
      throw new Error("Fetching empty lists is not supported. Pre-filter.");
    }
    const response = await this.fetcher(thumbnail_query_url(idList, width), {
      headers,
    });

    const resp = (await response.json()) as CommonsResponse;

    if (resp.batchcomplete === "") {
      if (!resp.query) {
        console.error(JSON.stringify({ ids, resp }, undefined, 2));
        throw new Error("wb response had no query for pages");
      }

      const pages = Object.values(resp.query.pages).reduce((a, page) => {
        if (page.title && !page.title.startsWith("Q")) {
          throw new Error("unexpected title ", { cause: page });
        }

        const entityPage = page as CommonsItemEntity;

        entityPage.id = entityPage.title; // hang on.  is the title reliably the QID?

        if (!idList.includes(entityPage.id)) {
          throw new Error("id mismatch", { cause: idList });
        }

        a[entityPage.id] = entityPage;
        return a;
      }, {} as CommonsItemMap);

      return pages;
    } else {
      console.error(resp.error);
    }
    return {};
  }

  public async fetchLabels(
    ids: Record<string, unknown> | string[],
  ): Promise<Record<string, string>> {
    const label_record: Record<string, string> = {};
    if ((Array.isArray(ids) ? ids : Object.keys(ids)).length > 0) {
      const batches = batchify(Array.isArray(ids) ? ids : Object.keys(ids));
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

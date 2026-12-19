import { type EsteemedIndividual, type Portrait } from "@accomplishedh/shared";

import type { CommonsPage } from "../types";
import type { IDataFetcher } from "../data/Fetcher";

export async function fetch_freshest_portraits(
  df: IDataFetcher,
  humans: Readonly<EsteemedIndividual>[],
  width: number,
): Promise<EsteemedIndividual[]> {
  const filteredEntityIds = humans
    .filter((h) => h.wb && h.wb.id)
    .map((h) => h.wb.id);

  if (filteredEntityIds.length > 0) {
    const commonsPagesMap = await df.fetchCommonsPages(
      filteredEntityIds,
      width,
    );

    const pageMap = Object.values(commonsPagesMap).reduce(
      (a, page) => {
        a[page.title] = page;
        return a;
      },
      {} as Record<string, CommonsPage>,
    );

    return humans.map<EsteemedIndividual>((h) => {
      const portrait = freshNewPortrait(pageMap[h.wb.id], width);
      return { ...h, portrait };
    });
  } else {
    console.error(JSON.stringify(humans.at(0)?.wb, undefined, 2));
    console.error("no entities here");
  }
  return [];
}

export async function refresh_portrait_thumbs_in_place(
  df: IDataFetcher,
  humans: Pick<EsteemedIndividual, "wb" | "portrait">[],
  width: number,
  // fun: boolean,
): Promise<void> {
  const filteredEntityIds = humans
    .filter((h) => h.wb && h.wb.id)
    .map((h) => h.wb.id);

  if (filteredEntityIds.length > 0) {
    const commonsPagesMap = await df.fetchCommonsPages(
      filteredEntityIds,
      width,
    );

    const pageMap = Object.values(commonsPagesMap).reduce(
      (a, page) => {
        a[page.title] = page;
        return a;
      },
      {} as Record<string, CommonsPage>,
    );

    humans.forEach((h) => {
      h.portrait = freshNewPortrait(pageMap[h.wb.id], width);
    });
  } else {
    console.error(JSON.stringify(humans.at(0)?.wb, undefined, 2));
    console.error("no entities here");
  }
}

function freshNewPortrait(
  subjectThumnail: CommonsPage | undefined,
  width: number,
): Portrait {
  const commonsPage = { ...subjectThumnail };
  const height = Math.ceil((width * 11) / 9);
  commonsPage.thumbnail ??= {
    height,
    source: `//placehold.co/${width}x${height}?text=soon`,
    width,
  };

  const img = {
    height: String(commonsPage.thumbnail.height),
    src: inferScheme(commonsPage.thumbnail.source),
    width: String(commonsPage.thumbnail.width),
  };

  return { img };
}

function inferScheme(source: string): string {
  return source.startsWith("//") ? `https:${source}` : source;
}

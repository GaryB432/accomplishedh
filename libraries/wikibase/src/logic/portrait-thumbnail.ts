import { type EsteemedIndividual, type Portrait } from "@accomplishedh/shared";

import type { CommonsPage } from "../types";
import type { IDataFetcher } from "../data/Fetcher";

export async function refreshPortraitThumbnails(
  df: IDataFetcher,
  humans: Pick<EsteemedIndividual, "wb" | "portrait">[],
  width: number,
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

export function portraitFromCommonsPage(
  subject: CommonsPage,
  width: number,
): Portrait {
  return freshNewPortrait(subject, width);
}

function freshNewPortrait(
  subjectThumnail: CommonsPage | undefined,
  width: number,
): Portrait {
  const commonsPage = { ...subjectThumnail };
  const height = Math.ceil((width * 11) / 9);

  // duplicated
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

  const caption = commonsPage.title;

  return { caption, img };
}

function inferScheme(source: string): string {
  return source.startsWith("//") ? `https:${source}` : source;
}

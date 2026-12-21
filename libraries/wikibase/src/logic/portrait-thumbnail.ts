import {
  placeholderImage,
  type EsteemedIndividual,
  type Portrait,
} from "@accomplishedh/shared";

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

    humans.forEach((h) => {
      const commonsPage = commonsPagesMap[h.wb.id];

   
      if (!commonsPage) {
        throw new Error("you need a commonspage for this", {
          cause: JSON.stringify(commonsPagesMap).concat("wtf"),
        });
      }
      h.portrait = freshNewPortrait(commonsPage, width);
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

function freshNewPortrait(thumbnailPage: CommonsPage, width: number): Portrait {
  const commonsPage = { ...thumbnailPage };

  if (!commonsPage.thumbnail) {
    throw new Error("you need a thumbnail for this", {
      cause: JSON.stringify(commonsPage).concat(" <- hmm f8djh"),
    });
  }

  const height = Math.ceil((width * 11) / 9);
  const img = placeholderImage(width, height).img as {
    height: string;
    width: string;
    src: string;
  };
  img.src = inferScheme(commonsPage.thumbnail.source);
  img.height = String(commonsPage.thumbnail.height);
  img.width = String(commonsPage.thumbnail.width);

  const above = commonsPage.title;

  return { above, img };
}

function inferScheme(source: string): string {
  return source.startsWith("//") ? `https:${source}` : source;
}

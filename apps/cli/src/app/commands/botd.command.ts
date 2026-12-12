import colors from "picocolors";
import { confirm } from "@inquirer/prompts";

import type { FowRootCategoryV1 } from "@accomplishedh/shared/lib/dto.types";

import { checkForTweet, humanUrl } from "@accomplishedh/social-media";
import { firstAndOnly, type EsteemedIndividual } from "@accomplishedh/shared";
import {
  DataFetcher,
  fromDictionary,
  type IDataFetcher,
  type ItemEntity,
} from "@accomplishedh/wikibase";

import { ProgressBar } from "../ProgressBar";
import { type CommandArgs } from "./botd.types";
import { readFows, readAll } from "../data/wb/fs-reader";

type EnrichedPerson = EsteemedIndividual & {
  inventory: string[];
  knownFor: string;
  yob: string;
};

const CI = false;

let allFows: Map<string, FowRootCategoryV1[]>;

export async function botdCommand({ opts, today }: CommandArgs): Promise<void> {
  if (!today || today.length !== 10) {
    throw new Error("now must be ISO Date");
  }

  console.log(
    colors.bgBlue(
      colors.white(
        "https://business.facebook.com/latest/home?asset_id=100786702612447",
      ),
    ),
  );
  console.log(colors.gray("https://www.facebook.com/AccomplishedH"));

  const everybody = readAll();

  allFows = new Map(
    Object.entries(readFows()).map(([qid, fowDetail]) => [
      qid,
      [...new Set(fowDetail.fows.map((f) => f.category))],
    ]),
  );

  const todayMonthDay = today.slice(5, 10);

  const botdPeople = everybody.filter((h) => {
    return h.dob.slice(5, 10) === todayMonthDay;
  });
  // .map((h) => enrichPersonData(h));

  const bar = new ProgressBar({ max: botdPeople.length });
  let postCount = 0;

  const omdf = new DataFetcher(globalThis.fetch);

  for (const botdp of botdPeople) {
    while (true) {
      console.log(colors.cyan(`${botdp.name} ${botdp.dob}`));
      console.log(bar.show(postCount + 1) + "\n");

      let enriched = { ...botdp } as EnrichedPerson;
      enriched = await enrichPersonData(enriched, omdf);

      // botdp.knownFor = "a ".concat(new Date().valueOf().toString());

      const { enhancedText, raw, valid } = checkForTweet(enriched);
      console.log(enhancedText);

      if (!valid) {
        console.log(
          `${colors.bgYellowBright(
            colors.black(
              opts.listOnly ? "Not sharable" : "Fix and answer N to retry:",
            ),
          )} ${colors.yellowBright(humanUrl(enriched))}`,
        );
      }

      if (opts.listOnly) {
        break;
      } else {
        await copyToClipboard(raw);
        console.log();
        const posted = CI || (await askIfPosted());
        console.log();
        if (posted) {
          postCount++;
          break;
        }
      }
    }
  }
  console.log(colors.cyanBright(` ${today} ${postCount} posted `));
}

async function enrichPersonData(
  subject: EsteemedIndividual,
  df: IDataFetcher,
): Promise<EnrichedPerson> {
  if (CI) {
    return {
      ...subject,
      inventory: ["Lit", "Science"],
      knownFor: "a person esteemed for continuous integration",
      yob: subject.dob.slice(0, 4),
    };
  }
  const maybeEntities = await df.fetchEntities(
    [subject.wb.id],
    ["labels", "descriptions", "info"],
  );

  const entity = firstAndOnly(maybeEntities) as ItemEntity;

  const inventory = allFows.get(entity.id) ?? [];

  const knownFor = [
    fromDictionary(entity.descriptions),
    fromDictionary(entity.labels),
  ].join(" ");

  return {
    ...subject,
    inventory,
    knownFor,
    yob: subject.dob.slice(0, 4),
  };
}

async function askIfPosted(): Promise<boolean> {
  return await confirm({
    message: "Has this been posted or intentionally skipped?",
  });
}

async function copyToClipboard(text: string) {
  const clipboard = await import("clipboardy");
  clipboard.default.writeSync(text);
  console.log(
    `${colors.cyan("√")} ${colors.bgBlack(colors.greenBright("copied!"))}`,
  );
}

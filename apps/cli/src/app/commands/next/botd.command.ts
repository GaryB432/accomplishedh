import colors from "picocolors";
import { confirm } from "@inquirer/prompts";

import { firstAndOnly } from "@accomplishedh/shared";
import { checkForTweet, humanUrl } from "@accomplishedh/social-media";
import { DataFetcher, type IDataFetcher } from "@accomplishedh/wikibase";

import type { EsteemedIndividual } from "../../shared";

import { ProgressBar } from "../../ProgressBar";
import { type CommandArgs } from "../botd.types";
import { readAll } from "../../data/wb/fs-reader";

type EnrichedPerson = EsteemedIndividual & {
  inventory: string[];
  knownFor: string;
  yob: string;
};

const CI = false;

const omdf = new DataFetcher(globalThis.fetch);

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

  const todayMonthDay = today.slice(5, 10);

  const botdPeople = everybody.filter((h) => {
    return h.dob.slice(5, 10) === todayMonthDay;
  });
  // .map((h) => enrichPersonData(h));

  const bar = new ProgressBar({ max: botdPeople.length });
  let postCount = 0;

  for (const botdp of botdPeople) {
    while (true) {
      console.log(colors.cyan(`${botdp.name} ${botdp.dob}`));
      console.log(bar.show(postCount + 1) + "\n");

      let enriched = { ...botdp } as EnrichedPerson;
      enriched = await enrichPersonData(enriched, omdf);

      // botdp.knownFor = "a ".concat(new Date().valueOf().toString());

      const { enhancedText, raw, valid } = checkForTweet(enriched);
      console.log(enhancedText);

      if (!("src" in enriched.portrait.img)) {
        console.log(colors.yellowBright("Note: No portrait src"));
      }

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
  h: EsteemedIndividual,
  df: IDataFetcher,
): Promise<EnrichedPerson> {
  if (CI) {
    return {
      ...h,
      inventory: ["Lit.West", "Science"],
      knownFor: "a person esteemed for continuous integration",
      yob: h.dob.slice(0, 4),
    };
  }
  const m = await df.fetchEntities([h.id], ["labels", "descriptions", "info"]);
  if (!m) {
    throw new Error("no entity");
  }

  const entity = firstAndOnly(m);

  if (entity?.type === "item") {
    // const summarized = await summarize(entity, df);

    console.log(JSON.stringify({ entity }, undefined, 2));
  }
  return {
    ...h,
    inventory: ["Lit.West", "Science"],
    knownFor: "a person esteemed for uknown reasons",
    yob: h.dob.slice(0, 4),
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

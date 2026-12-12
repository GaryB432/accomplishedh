import colors from "picocolors";
import { confirm } from "@inquirer/prompts";

import type { Portrait } from "@accomplishedh/shared";

import { checkForTweet, humanUrl } from "@accomplishedh/social-media";

import { ProgressBar } from "../../ProgressBar";
import { type CommandArgs } from "../botd.types";
import { readAll } from "../../data/wb/fs-reader";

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

  const botdPeople = everybody
    .filter((h) => {
      return h.dob.slice(5, 10) === todayMonthDay;
    })
    .map((h) => enrichPersonData(h));

  const bar = new ProgressBar({ max: botdPeople.length });
  let postCount = 0;

  for (const botdp of botdPeople) {
    while (true) {
      console.log(colors.cyan(`${botdp.name} ${botdp.yob}`));
      console.log(bar.show(postCount + 1) + "\n");
      botdp.knownFor = "a ".concat(new Date().valueOf().toString());

      const { enhancedText, raw, valid } = checkForTweet(botdp);
      console.log(enhancedText);

      if (!("src" in botdp.portrait.img)) {
        console.log(colors.yellowBright("Note: No portrait src"));
      }

      if (!valid) {
        console.log(
          `${colors.bgYellowBright(
            colors.black(
              opts.listOnly ? "Not sharable" : "Fix and answer N to retry:",
            ),
          )} ${colors.yellowBright(humanUrl(botdp))}`,
        );
      }

      if (opts.listOnly) {
        break;
      } else {
        await copyToClipboard(raw);
        console.log();
        const posted = await askIfPosted();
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

function enrichPersonData(h: {
  dob: string;
  id: string;
  name: string;
  serial: string | undefined;
  portrait: Portrait;
}): {
  inventory: string[];
  knownFor: string;
  yob: string;
  dob: string;
  id: string;
  name: string;
  serial: string | undefined;
  portrait: Portrait;
} {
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

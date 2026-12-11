import colors from "picocolors";
import { confirm } from "@inquirer/prompts";

import { checkForTweet, humanUrl } from "@accomplishedh/social-media";

import { ProgressBar } from "../../ProgressBar";
import { type CommandArgs } from "../botd.types";
import { readAll } from "../../data/wb/fs-reader";

export async function botdCommand({ opts, today }: CommandArgs): Promise<void> {
  if (!today || today.length !== 10) {
    throw new Error("now must be ISO Date");
  }

  if (!opts.listOnly) {
    console.error("only listOnly is supported in this version");
    return;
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
    .map((h) => ({
      ...h,
      inventory: ["Lit.West", "Science"],
      knownFor: "a person esteemed for uknown reasons",
      yob: h.dob.slice(0, 4),
    }));

  const bar = new ProgressBar({ max: botdPeople.length });
  let i = 0;

  for (const botdp of botdPeople) {
    while (true) {
      console.log(colors.cyan(`${botdp.name} ${botdp.yob}`));
      console.log(bar.show(i + 1) + "\n");

      const { enhancedText, raw, valid } = checkForTweet(botdp);
      console.log(enhancedText);

      if (!("src" in botdp.portrait.img)) {
        console.log(colors.yellowBright("Note: No portrait src"));
      }

      if (!valid) {
        console.log(
          `${colors.bgYellowBright(
            colors.black("Fix and answer N to retry:"),
          )} ${colors.yellowBright(humanUrl(botdp))}`,
        );
      }

      if (!opts.listOnly) {
        await copyToClipboard(raw);
        console.log();
        const posted = await askIfPosted();
        console.log();
        if (posted) {
          i++;
          break;
        }
      } else {
        i++;
        break;
      }
    }
  }
  console.log(colors.cyanBright(` ${today} ${botdPeople.length} posted `));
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

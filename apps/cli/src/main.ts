import { cac } from "cac";
import type { CommandArgs as BotdArgs } from "./app/commands/botd.types.js";
import type { CommandArgs as FeaturedArgs } from "./app/commands/featured.types.js";
import type { SharedOptions } from "./app/shared.js";

const prog = cac("ha");

prog
  .command("featured <start>", "Create json file of daily featureds")
  .option("--days <number>", "The number of days to create featureds", {
    default: 7,
  })
  .option("--perday <number>", "The number of featureds per day", {
    default: 6,
  })
  .option("-d, --dry-run", "Do not write changes to disk")
  .action(async (start: string, opts: SharedOptions) => {
    const { featuredCommand } =
      await import("./app/commands/legacy/featured.command.js");
    featuredCommand({ opts, start } as FeaturedArgs);
  });

prog
  .command(
    "botd <today>",
    "Lists persons born on this day for social media posting",
  )
  .option(
    "-l, --listOnly",
    "Skips posts.json and lists post bodies to console for copy/paste",
  )
  .action(async (today: string, opts: SharedOptions) => {
    const { botdCommand } = await import("./app/commands/botd.command.js");
    void (await botdCommand({ opts, today } as BotdArgs));
  });

// Display help message when `-h` or `--help` appears
prog.help();
// Display version number when `-v` or `--version` appears
// It's also used in help message
prog.version("0.0.0");

try {
  prog.parse(process.argv, { run: false });

  prog.runMatchedCommand();
} catch (cace) {
  const error = cace as Error;
  console.error(error.message);
  if (error.name === "CACError") {
    prog.outputHelp();
  } else {
    console.error(error.stack);
  }
  process.exit(1);
}

// place files you want to import through the `$lib` alias in this folder.

import { error } from "@sveltejs/kit";
import { sleep } from "@accomplishedh/shared";

/** @deprecated use the DataFetcher */
export async function sleepyFetch<T>(
  input: Request | string | URL,
  init?: RequestInit,
  wait = 2000,
): Promise<T> {
  await sleep(wait);
  const r = await globalThis.fetch(input, init);
  if (r.ok) {
    return r.json() as Promise<T>;
  }
  error(503, "cannot d8a9sdf59s");
}

const reset = "\x1b[0m";
const formattedOSFText = `\x1b[32mO S F${reset}`;
const formattedWikiData = `\x1b[1;33mW I K I D A T A${reset}`;
export const banner = [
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
    formattedOSFText,
    "  |  ",
    formattedWikiData,
    "  |_|",
    "                                   ",
  ].join(" "),
  "",
];

// console.log(banner.join("\n"));

import type { Laureate } from "./nobel.types.js";

export interface EuroBasics {
  id: string;
  dob: string;
  yob: string;
  name: string;
  knownFor: string;
  portrait: Portrait;
  inventory: string | string[];
}

export interface EuroHuman extends EuroBasics {
  id: string;
  era: string;
  death: string;
  serial: string;
  osfName: string;
  props: Property[];
  adultbasic: string;
  adultregion: string;
  nobel?:
    | undefined
    | {
        laureate: Laureate;
      };
  sr:
    | undefined
    | {
        ns: number;
        pageid: number;
        size: number;
        snippet: string;
        timestamp: string;
        title: string;
        wordcount: number;
      };
}
export interface FeaturedHuman extends FeaturedSubject {
  human: WikiHuman;
}
export interface FeaturedSubject {
  id: string;
  stamp: string;
  human: Pick<EuroHuman, "id">;
}
export interface Life {
  born?: string | undefined;
  died?: string | undefined;
}

export interface Portrait {
  above?: string | undefined;
  img: Record<string, string>;
  caption?: string | undefined;
}

export interface Property {
  seq: number;
  name: string;
  value: string;
  source: "ha" | "osf" | "wikimedia";
}

export interface WHBasics extends EuroBasics {
  entity?: {
    id: string;
    type: "item";
  };
}

export interface WikiHuman extends EuroHuman, WHBasics {}

// tested here. copied to apps/extension/src/scripts/sw.ts
export function diffCount(newIds: string[], savedIds: string[]): number {
  return newIds.reduce<number>((counter, id) => {
    if (!savedIds.includes(id)) {
      counter++;
    }
    return counter;
  }, 0);
}

/** @deprecated */
export function highlightDefiniteArticle(message: string): {
  marker: number;
  p: string[];
} {
  const msg = message.trim();
  const articles = ["a", "an"];
  const words = msg.split(/\s+/, 3);
  const first_word = words[0] ?? "";
  const marker = articles.includes(first_word) ? 0 : first_word.length;
  const p = [msg === "" ? "░░░" : msg.slice(0, marker), msg.slice(marker)];
  return { marker, p };
}

export function shuffle<T>(array: T[]): T[] {
  let currentIndex = array.length,
    randomIndex: number;
  while (currentIndex != 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    if (array[currentIndex]) {
      [array[currentIndex], array[randomIndex]] = [
        <T>array[randomIndex],
        <T>array[currentIndex],
      ];
    }
  }
  return array;
}
export async function sleep(ms = 1000): Promise<void> {
  return new Promise((cb) => setTimeout(cb, ms));
}

export function padSerialForKey(serial: string): string {
  return serial.padStart(6, "0").slice(0, 6);
}

export function shardKeyFor(h: Pick<EuroHuman, "id">): string {
  return h.id.slice(4, 5);
}

// TODO coverage
const replacements: Record<string, string> = {
  "'": "&#39;",
  '"': "&quot;",
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
};
const pattern = new RegExp(Object.keys(replacements).join("|"), "gi");

export function batchify<T>(items: T[], batchSize = 10): T[][] {
  if (batchSize < 1) {
    return [items];
  }
  let ndx = 0;
  return items.reduce(
    (nested, item) => {
      if (batchSize === nested[ndx]!.length) {
        nested[++ndx] = [];
      }
      nested[ndx]!.push(item);
      return nested;
    },
    [[]] as T[][],
  );
}

export function encodeHTML(unencoded: string): string {
  return unencoded.replace(pattern, function (matched) {
    return replacements[matched]!;
  });
}

/**
 * return the first value of a record type
 * @param singleEntryRecord record with only one entry
 * @returns the first value of the record
 */
export function firstAndOnly<T>(
  singleEntryRecord: Record<string, T> | undefined,
): T | undefined {
  const es = { ...singleEntryRecord };

  const keys = Object.keys(es);
  if (keys.length === 1) {
    return Object.values(es)[0];
  }
  throw new TypeError(`expected one element`, {
    cause: JSON.stringify(keys),
  });
}

async function* batchAsyncIterable<T>(
  source: AsyncIterable<T>,
  batchSize: number,
): AsyncGenerator<T[]> {
  let currentBatch: T[] = [];
  for await (const item of source) {
    currentBatch.push(item);
    if (currentBatch.length >= batchSize) {
      yield currentBatch;
      currentBatch = []; // Reset the batch
    }
  }
  // Yield any remaining items in the last batch
  if (currentBatch.length > 0) {
    yield currentBatch;
  }
}

async function processBatches() {
  const dataSource = simulateDataSource();
  const batchSize = 5;

  console.log("Starting batch processing...");
  for await (const batch of batchAsyncIterable(dataSource, batchSize)) {
    console.log("Processing batch:", batch);
    // Simulate an asynchronous operation on the batch
    await new Promise((resolve) => setTimeout(resolve, 200));
    console.log("Batch processed.");
  }
  console.log("Finished batch processing.");
}

// Example usage:
async function* simulateDataSource(): AsyncGenerator<number> {
  for (let i = 0; i < 15; i++) {
    await new Promise((resolve) => setTimeout(resolve, 100)); // Simulate async operation
    yield i;
  }
}

export function nextHighest(
  target_width: number,
  available_widths: number[],
): number {
  for (const wcheck of available_widths) {
    if (wcheck >= target_width) {
      return wcheck;
    }
  }
  return available_widths.at(-1) ?? Number.MAX_SAFE_INTEGER;
}

export function placeholderImage(width: number, height: number): Portrait {
  return {
    img: {
      height: String(height),
      src: `https://placehold.co/${width}x${height}`,
      width: String(width),
    },
  };
}

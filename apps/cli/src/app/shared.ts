import { readFileSync, type PathOrFileDescriptor } from "node:fs";

export interface SharedOptions {
  dryRun?: boolean;
  verbose?: boolean;
}

export function parseJSON<T>(content: string): T {
  return JSON.parse(content) as T;
}

export function readJSONSync<T>(path: PathOrFileDescriptor): T {
  return parseJSON(readFileSync(path, "utf-8"));
}

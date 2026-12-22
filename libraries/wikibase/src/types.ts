import type { BullshitIndividual as AH } from "@accomplishedh/shared";

import type { Snak } from "./types/snaks";
export type Claim = {
  id: string;
  mainsnak: Snak;
  qualifiers?: unknown;
  "qualifiers-order"?: string[];
  rank?: string;
  references?: unknown;
  type: "statement";
};
export type Claims = Record<string, Claim[]>;
export interface CommonsPage {
  ns: number;
  missing?: "";
  title: string;
  pageid: number;
  pageimage?: string;
  imagerepository?: string;
  imageinfo?: CommonsImageInfo[];
  thumbnail?: {
    height: number;
    source: string;
    width: number;
  };
}
export type CommonsPages = Record<string, CommonsPage>;
export type CommonsResponse = CommonsCompleteResponse | CommonsContinueResponse;
export type Entities = Record<EntityId, Entity>;
type Entity = ItemEntity | PropertyEntity;

export type EntityId = string;
export type ItemEntity = {
  aliases?: Record<string, { language?: string; value: string }[]>;
  claims?: Claims;
  descriptions?: LanguageDictionary;
  id: string;
  labels?: LanguageDictionary;
  sitelinks?: Record<
    string,
    { badges: unknown[]; site: string; title: string; url: string }
  >;
  title?: string;
  type: "item";
};

export type PropertyEntity = {
  datatype:
    | "commonsMedia"
    | "globe-coordinate"
    | "monolingualtext"
    | "quantity"
    | "string"
    | "time"
    | "url"
    | "wikibase-item";
  labels?: LanguageDictionary;
  id: string;
  type: "property";
};

export type {
  Binding,
  WikibaseResponse,
  QueryBindingsResponse,
} from "./types/responses";
export type { Snak } from "./types/snaks";

export type ItemId = string;

export type LanguageDictionary = {
  [languageKey: string]: { language?: string; value: string };
};

export type WikibaseConfig = {
  commons: string;
  sparql: string;
  wikidata: string;
};

interface Commons {
  to: string;
  from: string;
}

type CommonsBasicResponse = {
  batchcomplete?: unknown;
  continue?: unknown;
  error?: unknown;
  query: CommonsQuery;
};

type CommonsCompleteResponse = CommonsBasicResponse & {
  batchcomplete?: "";
  continue?: never;
};
type CommonsContinueResponse = CommonsBasicResponse & {
  batchcomplete?: never;
  continue: {
    continue: string;
    iistart: string;
  };
};

interface CommonsImageInfo {
  url: string;
  size: number;
  width: number;
  height: number;
  thumburl: string;
  mime: "image/jpeg";
  thumbwidth: number;
  thumbheight: number;
  descriptionurl: string;
  descriptionshorturl: string;
  extmetadata: Partial<ExtMetadata>;
  responsiveUrls: CommonsResponsiveUrls;
  metadata?: {
    name: "MEDIAWIKI_EXIF_VERSION";
    value: number;
  }[];
}

interface CommonsQuery {
  // missing: unknown;
  pages: CommonsPages;
  normalized?: Commons[];
}

type CommonsResponsiveUrls = Record<number, string>;

type ExtMetadata = {
  Artist: ExtMetadataProperty;
  Assessments: ExtMetadataProperty;
  AttributionRequired: ExtMetadataProperty;
  Categories: ExtMetadataProperty;
  CommonsMetadataExtension: ExtMetadataProperty;
  Copyrighted: ExtMetadataProperty;
  Credit: ExtMetadataProperty;
  DateTime: ExtMetadataProperty;
  DateTimeOriginal: ExtMetadataProperty;
  ImageDescription: ExtMetadataProperty;
  License: ExtMetadataProperty;
  LicenseShortName: ExtMetadataProperty;
  ObjectName: ExtMetadataProperty;
  Restrictions: ExtMetadataProperty;
  UsageTerms: ExtMetadataProperty;
};

type ExtMetadataProperty = {
  hidden?: string;
  source:
    | "commons-categories"
    | "commons-desc-page"
    | "commons-templates"
    | "extension"
    | "mediawiki-metadata";
  value: number | string;
};

type Summary = {
  summary: {
    claims: Record<string, string[]>;
    fun: boolean;
  };
};
export type SummarizedEntity = ItemEntity & Summary;

export type FlatExperimentalGuy = AH & ItemEntity;

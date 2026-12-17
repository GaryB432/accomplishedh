export type Snak =
  | CommonsMediaSnak
  | ExternalIdSnak
  | GlobeCoordinateSnak
  | MonolingualTextSnak
  | QuantitySnak
  | StringSnak
  | TimeSnak
  | UrlSnak
  | WikibaseItemSnak;
type CommonsMediaSnak = StringSnak & {
  datatype: "commonsMedia";
};

type DataType =
  | "commonsMedia"
  | "entity-schema"
  | "external-id"
  | "geo-shape"
  | "globe-coordinate"
  | "math"
  | "monolingualtext"
  | "musical-notation"
  | "quantity"
  | "string"
  | "tabular-data"
  | "time"
  | "url"
  | "wikibase-form"
  | "wikibase-item"
  | "wikibase-lexeme"
  | "wikibase-property"
  | "wikibase-sense";

type WikibaseEntityIdValue = {
  type: "wikibase-entityid";
  value: {
    "entity-type": string;
    id: string;
    "numeric-id"?: number;
  };
};

type StringValue = { type: "string"; value: string };
type GlobecoordinateValue = {
  type: "globecoordinate";
  value: {
    latitude: number;
    longitude: number;
    precision: number;
  };
};
type MonolingualTextValue = { type: "monolingualtext"; value: unknown };
type QuantityValue = {
  type: "quantity";
  value: { amount: string; unit: string };
};
type TimeValue = {
  type: "time";
  value: {
    after?: number;
    before?: number;
    calendarmodel?:
      | "http://www.wikidata.org/entity/Q1985727"
      | "http://www.wikidata.org/entity/Q1985786";
    precision: number;
    time: string;
    timezone?: number;
  };
};

type ExternalIdSnak = ValueTypeSnak & {
  datatype: "external-id";
  datavalue: StringValue;
};
type GlobeCoordinateSnak = ValueTypeSnak & {
  datatype: "globe-coordinate";
  datavalue: GlobecoordinateValue;
};
type MonolingualTextSnak = (SomeValueTypeSnak | ValueTypeSnak) & {
  datatype: "monolingualtext";
  datavalue: MonolingualTextValue;
};
type QuantitySnak = ValueTypeSnak & {
  datatype: "quantity";
  datavalue: QuantityValue;
};
type SomeValueTypeSnak = {
  property: string;
  snaktype: "novalue" | "somevalue";
};
type StringSnak = ValueTypeSnak & {
  datatype: string;
  datavalue: StringValue;
};
type TimeSnak = ValueTypeSnak & {
  datatype: "time";
  datavalue: TimeValue;
};
type UrlSnak = StringSnak & {
  datatype: "url";
};
type ValueTypeSnak = {
  datatype: DataType;
  hash?: string;
  property: string;
  snaktype: "value";
};
type WikibaseItemSnak = ValueTypeSnak & {
  datatype: "wikibase-item";
  datavalue: WikibaseEntityIdValue;
};

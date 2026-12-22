import { describe, expect, test } from "vitest";

import type { WikiHuman } from "@accomplishedh/shared";

import type { FlatExperimentalGuy } from "../types";

import { lifeDateClaims, schoolClaims } from "../mocks/claims";
import {
  entityDateOfBirthIso,
  fromDictionary,
  individualToWikiHuman,
  wikiHumanToIndividual,
} from "./translators";

type LanguageDictionary = Record<string, { value: string }>;

const dict: LanguageDictionary = {
  en: { value: "correct" },
  es: { value: "bueno" },
  fr: { value: "vraiment" },
};

describe("Translators", () => {
  test("fromDictionary", () => {
    expect(fromDictionary(dict, "cn")).toEqual("no label dictionary");
    expect(fromDictionary(dict, "fr")).toEqual("vraiment");
    expect(fromDictionary(dict)).toEqual("correct");
  });

  test("entityDateOfBirthIso no dob", () => {
    expect(
      entityDateOfBirthIso({ claims: { ...schoolClaims } }),
    ).toBeUndefined();
  });

  test("entityDateOfBirthIso", () => {
    expect(entityDateOfBirthIso({ claims: { ...lifeDateClaims } })).toEqual(
      "1879-03-14T00:00:00Z",
    );
  });

  test("entityDateOfBirthIso no claims", () => {
    expect(entityDateOfBirthIso({})).toBeUndefined();
  });

  test("wikiHumanToIndividual", () => {
    const sut = wikiHumanToIndividual(wiki_human);
    expect(sut.name).toEqual("Auguste Villiers de l'Isle-Adam");
    expect(sut).toMatchSnapshot();
  });

  test("individualToWikiHuman", () => {
    const sut = individualToWikiHuman(individuaal);
    expect(sut.name).toEqual("Auguste Villiers de l'Isle-Adam");
    expect(sut).toMatchSnapshot();
  });
});

const individuaal: FlatExperimentalGuy = {
  dob: "11-07",
  id: "Q366285",
  images: [
    {
      caption: "SPECIMEN",
      size: 0,
      src: "tbd.com",
    },
  ],
  inventory: ["Lit"],
  knownFor: "a French symbolist writer. His family called him Mathias",
  name: "Auguste Villiers de l'Isle-Adam",
  portrait: {
    above: "Auguste Villiers de l'Isle-Adam",
    caption: "Auguste Villiers de l'Isle-Adam in 1886",
    img: {
      alt: "Auguste Villiers de l'Isle-Adam in 1886",
      decoding: "async",
      height: "307",
      src: "//upload.wikimedia.org/wikipedia/commons/thumb/4/42/sle-Adam.jpg",
      width: "220",
    },
  },
  serial: undefined,
  type: "item",
  wb: {
    id: "",
    type: "item",
  },
  yob: "1838",
};

const wiki_human: WikiHuman = {
  adultbasic: "France",
  adultregion: "F.Isle",
  death: "1889-08-19T00:00:00.000Z",
  dob: "11-07",
  entity: {
    id: "Q366285",
    type: "item",
  },
  era: "1800+",
  id: "b75640ea-61db-4ecb-8e32-1c147dc04a96",
  inventory: "Lit.West",
  knownFor: "a French symbolist writer. His family called him Mathias",
  name: "Auguste Villiers de l'Isle-Adam",
  osfName: "Villiers de L'Isle Adam, Auguste",
  portrait: {
    above: "Auguste Villiers de l'Isle-Adam",
    caption: "Auguste Villiers de l'Isle-Adam in 1886",
    img: {
      alt: "Auguste Villiers de l'Isle-Adam in 1886",
      decoding: "async",
      height: "307",
      src: "//upload.wikimedia.org/wikipedia/commons/thumb/4/42/sle-Adam.jpg",
      width: "220",
    },
  },
  props: [],
  serial: "14215",
  sr: {
    ns: 0,
    pageid: 883793,
    size: 13450,
    snippet: "",
    timestamp: "2022-01-03T06:41:07Z",
    title: "Auguste Villiers de l'Isle-Adam",
    wordcount: 1657,
  },
  yob: "1838",
};

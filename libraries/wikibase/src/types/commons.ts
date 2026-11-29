export type CommonsImageInfo = ImageInfo;

export type CommonsQueryResponse = CompleteResponse | ContinueResponse;

type BasicResponse = {
  query: Query;
};

type CompleteResponse = BasicResponse & {
  batchcomplete: unknown;
};

type ContinueResponse = BasicResponse & {
  continue: {
    continue: string;
    iistart: string;
  };
};

interface ImageInfo {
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
  responsiveUrls: ResponsiveUrls;
  metadata?: {
    name: "MEDIAWIKI_EXIF_VERSION";
    value: number;
  }[];
  extmetadata: Record<
    string,
    {
      hidden?: string;
      source: string;
      value: number | string;
    }
  >;
}

interface NormalizedEntity {
  to: string;
  from: string;
}

interface Page {
  ns: number;
  title: string;
  pageid: number;
  imageinfo?: ImageInfo[];
  imagerepository: string;
}

type Pages = Record<string, Page>;

interface Query {
  pages: Pages;
  normalized?: NormalizedEntity[];
}
type ResponsiveUrls = Record<string, string>;

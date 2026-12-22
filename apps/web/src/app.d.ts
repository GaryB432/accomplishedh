// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
  namespace App {
    // interface Error {}
    interface Locals {
      userid: string;
      todayISO: string;
    }
    // interface PageData {}
    // interface PageState {}
    // interface Platform {}
  }
  interface CSSStyleDeclaration {
    anchorName?: string;
    positionArea?: string;
    positionAnchor?: string;
  }

  interface NavigatorUABrandVersion {
    readonly brand: string;
    readonly version: string;
  }

  interface UADataValues {
    readonly model?: string;
    readonly wow64?: boolean;
    readonly bitness?: string;
    readonly mobile?: boolean;
    readonly platform?: string;
    readonly architecture?: string;
    readonly formFactors?: string[];
    readonly platformVersion?: string;
    readonly brands?: NavigatorUABrandVersion[];
    readonly fullVersionList?: NavigatorUABrandVersion[];
  }

  interface NavigatorUAData {
    readonly mobile: boolean;
    readonly platform: string;
    toJSON(): Record<string, unknown>;
    readonly brands: NavigatorUABrandVersion[];
    getHighEntropyValues(hints: string[]): Promise<UADataValues>;
  }

  interface Navigator {
    readonly userAgentData?: NavigatorUAData;
  }
}

export {};

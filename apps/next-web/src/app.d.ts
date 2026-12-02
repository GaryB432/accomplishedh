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
}

export {};

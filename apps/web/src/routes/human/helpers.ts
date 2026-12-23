import type { Portrait } from "@accomplishedh/shared";
import type { FlatExperimentalGuy } from "@accomplishedh/wikibase";

export function ogImage(portrait: Portrait): string {
  let image = "https://humanaccomplishment.com/HA%20science.2400x2400.jpeg";
  if (portrait.img?.src) {
    image = portrait.img.src.startsWith("//")
      ? `https:${portrait.img.src}`
      : portrait.img.src;
  }
  return image;
}

export function socialMediaDescription(
  human: Pick<FlatExperimentalGuy, "knownFor" | "name">,
): string {
  const bringing = "Bringing you the world's most accomplished humans";
  let desc = `${bringing}: ${human.knownFor}: ${human.name}`;
  if (desc.length > 300) {
    desc = `${bringing}: ${human.name}`;
  }
  return desc;
}

<script lang="ts">
  import type { Portrait } from "@accomplishedh/shared";

  import { type EsteemedEntity } from "#lib/wikibase/utils.ts";

  function placeholderImage(width: number, height: number): Portrait {
    return {
      alt: "tbd",
      img: {
        height: String(height),
        src: `https://placehold.co/${width}x${height}`,
        width: String(width),
      },
    };
  }

  type Thumbnail = { src: string; height: number; width: number };

  interface Props {
    entity: EsteemedEntity;
  }

  let { entity }: Props = $props();

  let portrait = $derived(
    entity && entity.portrait ? entity.portrait : placeholderImage(240, 360),
  );

  let { img } = $derived(portrait);
  let thumbnail = $derived.by<Thumbnail>(() => {
    return {
      height: Number(img["height"]),
      src: img["src"],
      width: Number(img["width"]),
    };
  });
</script>

<article>
  {portrait?.caption}
  <img {...thumbnail} alt={portrait.alt} />
</article>

<style>
  article {
    display: flex;
    justify-content: center;
    border: thin solid silver;
  }
</style>

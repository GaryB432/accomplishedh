<script lang="ts">
  import type { Portrait } from "@accomplishedh/shared";

  import { type EsteemedEntity } from "#lib/wikibase/utils.ts";

  function placeholderImage(width: number, height: number): Portrait {
    return {
      img: {
        height: String(height),
        src: `https://placehold.co/${width}x${height}`,
        width: String(width),
      },
    };
  }

  type Thumbnail = { src: string; height: number; width: number };

  interface Props {
    alt?: string;
    entity: EsteemedEntity;
  }

  let { alt = "", entity }: Props = $props();

  let portrait = $derived(
    entity && entity.portrait ? entity.portrait : placeholderImage(240, 360),
  );

  let { img } = $derived(portrait);

  let thumbnail = $derived<Thumbnail>({
    height: Number(img["height"]),
    src: img["src"],
    width: Number(img["width"]),
  });

  let caption = $derived(portrait.caption ?? "n/a do not print this");
</script>

<article>
  <h1>{caption}</h1>
  <img {...thumbnail} {alt} />
</article>

<style>
  article {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border: thin solid silver;
  }
  h1 {
    font-size: 1em;
    width: 100%;
    text-align: center;
    border-bottom: thin solid silver;
    line-height: 1.1;
  }
</style>

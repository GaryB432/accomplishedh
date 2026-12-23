<script lang="ts">
  import { page } from "$app/state";

  import Headshot from "#lib/components/Headshot.svelte";

  import type { PageProps } from "./$types";

  import LifeSpan from "../LifeSpan.svelte";
  import FeaturedToday from "../FeaturedToday.svelte";
  import EntityDescription from "../EntityDescription.svelte";
  import { ogImage, socialMediaDescription } from "../helpers";

  let { data }: PageProps = $props();

  let { entity, featureds } = $derived(data);

  let subject = $derived(entity.wb);

  let { knownFor, name, portrait } = $derived(entity);

  let title = $derived(`Human Accomplishment: ${name}`);

  let description = $derived(socialMediaDescription({ knownFor, name }));

  let image = $derived(ogImage(portrait!));
</script>

<svelte:head>
  <title>{name}: Human Accomplishment</title>
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@AccomplishedH" />
  <meta name="twitter:creator" content="@AccomplishedH" />
  <meta property="twitter:description" content={description} />
  <meta property="og:url" content={page.url.href} />
  <meta name="og:type" content="website" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={image} />
</svelte:head>

<section>
  {#if subject.type === "item"}
    <h1>{entity.name}</h1>
    <EntityDescription {subject} />
    <div class="mid">
      <div>
        <Headshot {entity} />
        <FeaturedToday {featureds} />
      </div>
      <div>
        <LifeSpan {subject} />
      </div>
    </div>
  {/if}
</section>

<style>
  section {
    padding: 0 3rem;
  }
  .mid {
    display: flex;
  }
</style>

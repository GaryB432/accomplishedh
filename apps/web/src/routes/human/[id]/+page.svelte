<script lang="ts">
  import Headshot from "#lib/components/Headshot.svelte";

  import type { PageProps } from "./$types";

  import LifeSpan from "../LifeSpan.svelte";
  import FeaturedToday from "../FeaturedToday.svelte";
  import EntityDescription from "../EntityDescription.svelte";

  let { data }: PageProps = $props();

  let { entity, featureds } = $derived(data);

  let subject = $derived(entity.wb);
</script>

<svelte:head>
  <title>{entity.name}: Human Accomplishment</title>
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

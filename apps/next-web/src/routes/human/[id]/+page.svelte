<script lang="ts">
  import Headshot from "#lib/components/Headshot.svelte";
  import { fromDictionary } from "#lib/wikibase/utils.js";

  import type { PageProps } from "./$types";

  import LifeSpan from "../LifeSpan.svelte";
  import FeaturedToday from "../FeaturedToday.svelte";
  import EntityDescription from "../EntityDescription.svelte";

  let { data }: PageProps = $props();

  let { entity, featureds } = $derived(data);

  let subject = $derived(entity.wb);

  let subjectLabel = $derived(fromDictionary(subject.labels));
</script>

<section>
  {#if subject.type === "item"}
    <h1>{subjectLabel}</h1>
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

<script lang="ts">
  import {
    WIKIDATA_PERSON_PROPERTIES as P,
    type ItemEntity,
  } from "@accomplishedh/wikibase/types";

  type Props = { entity: ItemEntity };
  let { entity }: Props = $props();

  // let awards_received = $derived(entity.summary.claims[P.AWARD_RECEIVED]!);
</script>

<div class="wikidata-cap">Awards Received</div>
<div class="content wikidata-card">
  <div class="det">
    <div>
      <span class="awards"> awards to here </span>
    </div>
  </div>
</div>

<style>
  .content {
    padding: var(--padding);
  }
</style>

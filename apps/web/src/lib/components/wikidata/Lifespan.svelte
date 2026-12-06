<script lang="ts">
  import {
    firstClaimDate,
    firstClaimString,
    WIKIDATA_PERSON_PROPERTIES as P,
    type SummarizedEntity,
  } from "@accomplishedh/wikibase";

  type Props = { entity: SummarizedEntity };
  let { entity }: Props = $props();
  let { summary } = $derived(entity);
  let { claims } = $derived(summary);

  let dob = $derived(firstClaimDate(P.DATE_OF_BIRTH, claims));
  let pob = $derived(firstClaimString(P.PLACE_OF_BIRTH, claims));
  let dod = $derived(firstClaimDate(P.DATE_OF_DEATH, claims));
  let pod = $derived(firstClaimString(P.PLACE_OF_DEATH, claims));
  let cod = $derived(firstClaimString(P.CAUSE_OF_DEATH, claims));
  let mod = $derived(firstClaimString(P.MANNER_OF_DEATH, claims));

  let detailsod = $derived.by(() => {
    return dod
      ? [longDate(dod), pod, cod, mod].filter((n) => n !== void 0).join(", ")
      : "Unavailable";
  });

  function longDate(date: Date | undefined): string {
    return Intl.DateTimeFormat("en-US", {
      day: "numeric",
      month: "long",
      timeZone: "UTC",
      year: "numeric",
    }).format(date);
  }
</script>

<div class="wikidata-cap">Lifespan</div>
<div class="content wikidata-card">
  <h1>Born</h1>
  <div class="det">
    <div>
      <span class="dob">{longDate(dob)}</span>
      <span class="pob">{pob}</span>
    </div>
  </div>
  <h1>Died</h1>
  <div class="det">
    <div>
      {detailsod}
    </div>
  </div>
</div>

<style>
  .content {
    display: grid;
    align-items: baseline;
    grid-template-columns: min-content 1fr;
    gap: calc(var(--padding) / 2);
    padding: var(--padding);
  }
  h1 {
    font-weight: bold;
  }
</style>

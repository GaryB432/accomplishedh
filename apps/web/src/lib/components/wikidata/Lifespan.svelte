<script lang="ts">
  import {
    WIKIDATA_PERSON_PROPERTIES as P,
    stringify_snak_value,
    type Claim,
    type Claims,
    type ItemEntity,
    type Snak,
  } from "@accomplishedh/wikibase";

  type Props = { entity: ItemEntity };
  let { entity }: Props = $props();

  let claims = $derived(entity.claims ?? {});

  // let lmn = entity.claims[P.DATE_OF_BIRTH]

  function getTheOne(claims: Claims): Snak[] {
    console.log(claims);
    const ff = Object.values(claims)
      .flat()
      .filter((f) => f.mainsnak.property === P.DATE_OF_DEATH)
      .map((f) => f.mainsnak);
    return ff;
  }

  let dob = $derived(getTheOne(claims));
  // let pob = $derived(entity.summary.claims[P.PLACE_OF_BIRTH]!);
  // let dod = $derived(new Date(entity.summary.claims[P.DATE_OF_DEATH]![0]));
  // let pod = $derived(entity.summary.claims[P.PLACE_OF_DEATH]!);
  // let cod = $derived(entity.summary.claims[P.CAUSE_OF_DEATH]!);
  // let mod = $derived(entity.summary.claims[P.MANNER_OF_DEATH]!);

  // let detailsod = $derived.by(() => {
  //   return [longDate(dod), pod, cod, mod]
  //     .filter((n) => n !== void 0)
  //     .join(", ");
  // });

  // function longDate(date: Date): string {
  //   return Intl.DateTimeFormat("en-US", {
  //     day: "numeric",
  //     month: "long",
  //     timeZone: "UTC",
  //     year: "numeric",
  //   }).format(date);
  // }
</script>

<div class="wikidata-cap">Lifespan</div>
<div class="content wikidata-card">
  <h1>Born</h1>
  <div class="det">
    <div>
      <p>where now?</p>
      {JSON.stringify(entity)}
      <!-- 

      <span class="dob">{longDate(dob)}</span>,
      <span class="pob">{pob}</span>

       -->
    </div>
  </div>
  <h1>Died</h1>
  <div class="det">
    <!--   
    <div>
      {detailsod}
    </div>
 -->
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

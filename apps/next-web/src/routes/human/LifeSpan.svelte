<script lang="ts">
  import type { ItemEntity, Snak } from "@accomplishedh/wikibase";

  import {
    WIKIDATA_PERSON_PROPERTIES as P,
    timevalue,
  } from "@accomplishedh/wikibase";

  let { subject }: { subject: ItemEntity } = $props();

  let props_of_interest = new Set([
    P.DATE_OF_BIRTH,
    P.DATE_OF_DEATH,
    P.PLACE_OF_BIRTH,
    P.PLACE_OF_DEATH,
    P.MANNER_OF_DEATH,
    P.CAUSE_OF_DEATH,
  ]);

  let claims = $derived(subject.claims ?? {});

  // let asdf = [...props_of_interest].reduce((a,b)=>{return a ;})

  let lifesnaks = $derived(
    Object.values(claims)
      .flat()
      .map((c) => c.mainsnak)
      .filter((s) => props_of_interest.has(s.property)),
  );

  function pd(s: Snak | undefined): string | undefined {
    if (s?.datavalue?.type === "time") {
      const f = timevalue.longDateFrom(s.datavalue);
      return f;
    }
    return undefined;
  }

  let dob = $derived(lifesnaks.find((s) => s.property === P.DATE_OF_BIRTH));
  let dod = $derived(lifesnaks.find((s) => s.property === P.DATE_OF_DEATH));

  let dobs = $derived(pd(dob) ?? "??");
  let dods = $derived(pd(dod) ?? "??");

  // let snsc = $derived(lifesnaks.map(s=>stringify_snak_value(s)));

  // let my_props = $derived(
  //   new Set(
  //     subject
  //       ? Object.keys(subject.claims ?? {}).toSorted(
  //           (a, b) => numberPart(a) - numberPart(b),
  //         )
  //       : [],
  //   ),
  // );

  // let info = $derived({ birth: {}, death: {} });

  // let lifespan_properties = $derived(
  //   new Set(props_of_interest).intersection(new Set(my_props)),
  // );

  // function numberPart(propKey: string): number {
  //   return propKey.startsWith("P") ? parseInt(propKey.slice(1), 10) : NaN;
  // }

  // let description = $derived(fromDictionary(subject.descriptions));  let message = $state("coming soon you bet");
</script>

<article>
  <div>
    {dobs}
  </div>
  <div>
    {dods}
  </div>

  <!-- 

  {#each lifesnaks as sn}
    <p>
      {JSON.stringify(sn)}
    </p>
  {/each}

 -->
</article>

<style>
  article {
    --some-color: rgba(0, 0, 0, 0.2);
    box-shadow:
      0 2px 2px 0 var(--some-color),
      0 12px 22px 0 var(--some-color);
    max-width: 30ch;
    outline: 1px solid var(--some-color);
    overflow: hidden;
    padding: 0.5em;
    text-align: center;
  }
</style>

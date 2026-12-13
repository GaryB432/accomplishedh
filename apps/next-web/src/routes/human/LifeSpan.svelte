<script lang="ts">
  import { onMount } from "svelte";

  import type { ItemEntity, Snak } from "@accomplishedh/wikibase";

  import { onlyDefined } from "@accomplishedh/shared";
  import { DataFetcher } from "@accomplishedh/wikibase/data/Fetcher";
  import {
    WIKIDATA_PERSON_PROPERTIES as P,
    stringify_snak_value,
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

  let lifesnaks = $derived(
    Object.values(claims)
      .flat()
      .map((c) => c.mainsnak)
      .filter((s) => props_of_interest.has(s.property)),
  );

  let someLabels = $state<Record<string, string>>({});

  function getValueOfSnak(
    s: Snak | undefined,
    labels?: Record<string, string>,
  ) {
    return s ? stringify_snak_value(s, labels) : undefined;
  }

  function assemble(
    time: Snak | undefined,
    place: Snak | undefined,
    cause?: Snak,
    manner?: Snak,
  ): string {
    if (time) {
      const f = getValueOfSnak(time);
      if (place && place.datavalue.type === "wikibase-entityid") {
        const ppp = getValueOfSnak(place, someLabels);
        const hhh = getValueOfSnak(cause, someLabels);
        const mmm = getValueOfSnak(manner, someLabels);
        return onlyDefined([f, ppp, hhh, mmm]).join(", ");
      }
    }
    return "unknown";
  }

  let dob = $derived(lifesnaks.find((s) => s.property === P.DATE_OF_BIRTH));
  let dod = $derived(lifesnaks.find((s) => s.property === P.DATE_OF_DEATH));
  let pob = $derived(lifesnaks.find((s) => s.property === P.PLACE_OF_BIRTH));
  let pod = $derived(lifesnaks.find((s) => s.property === P.PLACE_OF_DEATH));
  let cod = $derived(lifesnaks.find((s) => s.property === P.CAUSE_OF_DEATH));
  let mod = $derived(lifesnaks.find((s) => s.property === P.MANNER_OF_DEATH));

  let dobs = $derived.by(() => {
    return assemble(dob, pob);
  });
  let dods = $derived.by(() => {
    return assemble(dod, pod, cod, mod);
  });

  onMount(() => {
    new DataFetcher(globalThis.fetch)
      .fetchLabels(
        [pob, pod, cod, mod]
          .map((s) =>
            s && s.datavalue.type === "wikibase-entityid"
              ? s.datavalue.value.id
              : "",
          )
          .filter((s) => s !== ""),
      )
      .then(
        (ls) => {
          someLabels = ls;
        },
        () => {},
      );
  });
</script>

<article>
  <div>
    {#await dobs then binfo}
      {binfo}
    {/await}
  </div>
  <div>
    {#await dods then dinfo}
      {dinfo}
    {/await}
  </div>
</article>

<style>
  article {
    --some-color: rgba(0, 0, 0, 0.2);
    box-shadow:
      0 2px 2px 0 var(--some-color),
      0 12px 22px 0 var(--some-color);
    outline: 1px solid var(--some-color);
    padding: 0.5em;
  }
</style>

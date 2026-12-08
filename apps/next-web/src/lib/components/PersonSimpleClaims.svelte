<script lang="ts">
  import { browser } from "$app/environment";

  import { summarize } from "@accomplishedh/wikibase/logic/summarizer";
  import {
    DataFetcher,
    type Claims,
    type SummarizedEntity,
  } from "@accomplishedh/wikibase";

  let { claims, labs }: { claims: Claims; labs: Map<string, string> } =
    $props();

  // const labs: Map<string, string> = new Map();

  let summaryPromise = $derived(
    browser
      ? summarize(
          { claims, id: "", type: "item" },
          new DataFetcher(globalThis.fetch),
        )
      : Promise.resolve({
          id: "",
          summary: { claims: { P101: ["tbd"] }, fun: true },
          type: "item",
        } as SummarizedEntity),
  );

  const _c: Claims = {
    P373: [
      {
        id: "Q000009$dd7f461b-4cae",
        mainsnak: {
          datatype: "string",
          datavalue: { type: "string", value: "Q000009" },
          property: "P373",
          snaktype: "value",
        },
        rank: "normal",
        type: "statement",
      },
      {
        id: "Q000009$f35d8f8f",
        mainsnak: {
          datatype: "commonsMedia",
          datavalue: { type: "string", value: "Q000009.jpg" },
          property: "P1801",
          snaktype: "value",
        },
        rank: "normal",
        type: "statement",
      },
      {
        id: "Q438769$f73b6493",
        mainsnak: {
          datatype: "commonsMedia",
          datavalue: { type: "string", value: "Q000009-1425.jpg" },
          property: "P1801",
          snaktype: "value",
        },
        rank: "normal",
        type: "statement",
      },
    ],
  };
</script>

<!-- 


  {#if claims}
    {#await summaryPromise}
      <p class="status">Retrieving claims</p>
    {:then summ}
      {#if summ}
        <div class="claims" data-testid="nnnnnnnnnnnnnnnnn-claims-list">
          {#each Object.entries(summ.summary.claims) as [pkey, strs] (pkey)}
            <div class="claim-row">
              <p class="claim-key">{labs.get(pkey)}</p> 
              <p class="claim-value">{strs.join(", ")}</p>
            </div>
          {/each}
        </div>
      {/if}
    {/await}
  {:else}
    <p class="status">Select a person node to view details.</p>
  {/if}


   -->

<article class="sidebar">
  {#await summaryPromise}
    please wait for a bit
  {:then summ}
    <div class="claims" data-testid="claims-list">
      {#each Object.entries(summ.summary.claims) as [pkey, strs] (pkey)}
        <div class="claim-row">
          <p class="claim-key">{labs.get(pkey)}</p>
          <p class="claim-value">{strs.join(", ")}</p>
        </div>
      {/each}

      P373 Q000009P1801 Q000009.jpg, Q000009-1425.jpgXXXX
    </div>
  {/await}
  <p>{JSON.stringify(claims)}</p>
  <!-- <p>{JSON.stringify(labs)}</p> -->
</article>

<style>
  .sidebar {
    flex: 1;
    min-height: 0;
    min-width: 0;
    margin: 0;
    padding: 0.75rem;
    overflow-y: auto;
    display: block;
  }
  /* 
  .status {
    margin: 0;
    color: color-mix(in srgb, var(--text), transparent 35%);
    font-size: 0.95rem;
  }
 */
  .claims {
    display: grid;
    gap: 0.6rem;
  }

  .claim-row {
    border: 1px solid color-mix(in srgb, var(--text), transparent 80%);
    border-radius: 0.45rem;
    padding: 0.45rem 0.55rem;
    background: color-mix(in srgb, var(--bg), var(--text) 2%);
  }

  .claim-key,
  .claim-value {
    margin: 0;
  }

  .claim-key {
    font-weight: 700;
    font-size: 0.82rem;
    letter-spacing: 0.02em;
  }

  .claim-value {
    margin-top: 0.15rem;
  }
</style>

<script lang="ts">
  import type { Claims } from "@accomplishedh/wikibase/types";

  import {
    fetchLabelsOfInterest,
    summarize,
  } from "@accomplishedh/wikibase/logic/summarizer";

  // import {
  //   type Claims,
  //   fetchLabelsOfInterest,
  //   summarize,
  // } from "@accomplishedh/wikibase/public/wb";

  let { claims }: { claims: Claims } = $props();

  let summaryPromise = $derived(
    summarize({ claims, id: "", type: "item" }, globalThis.fetch),
  );
</script>

<article class="sidebar">
  {#if claims}
    {#await fetchLabelsOfInterest(globalThis.fetch) then labelsOfInterest}
      {#await summaryPromise}
        <p class="status">Retrieving claims</p>
      {:then summ}
        {#if summ}
          <div class="claims" data-testid="claims-list">
            {#each Object.entries(summ.summary.claims) as [pkey, strs] (pkey)}
              <div class="claim-row">
                <p class="claim-key">{labelsOfInterest.get(pkey)}</p>
                <p class="claim-value">{strs.join(", ")}</p>
              </div>
            {/each}
          </div>
        {/if}
      {/await}
    {/await}
  {:else}
    <p class="status">Select a person node to view details.</p>
  {/if}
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

  .status {
    margin: 0;
    color: color-mix(in srgb, var(--text), transparent 35%);
    font-size: 0.95rem;
  }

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

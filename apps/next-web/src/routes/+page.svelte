<script lang="ts">
  import { onMount } from "svelte";
  import { resolve } from "$app/paths";
  import { shuffle } from "@accomplishedh/shared";

  import type { EsteemedEntity } from "#lib/wikibase/utils.ts";

  import RefreshButton from "#lib/components/RefreshButton.svelte";

  import type { PageProps } from "./$types";

  import CardSplash from "./CardSplash.svelte";

  let { data }: PageProps = $props();

  let { featureds: unshuffled_featureds } = $derived(data);

  const featureds = $state<EsteemedEntity[]>([]);

  function shuffleFeatureds() {
    const fs = shuffle(unshuffled_featureds);
    void featureds.splice(0);
    for (const f of fs) {
      featureds.push(f);
    }
  }

  onMount(() => {
    shuffleFeatureds();
  });

  let appUrl = "https://accomplishedh-next-web.vercel.app";

  let image = new URL("HA science.2400x2400.jpeg", appUrl).href;

  const today = new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    weekday: "long",
  }).format(new Date());
</script>

<svelte:head>
  <title>Human Accomplishment</title>
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:site" content="@AccomplishedH" />
  <meta name="twitter:creator" content="@AccomplishedH" />
  <meta property="og:url" content={appUrl} />
  <meta name="og:type" content="website" />
  <meta property="og:title" content="Human Accomplishment" />
  <meta
    property="og:description"
    content="Bringing you the world's most Accomplished Humans"
  />
  <meta property="og:image" content={image} />
</svelte:head>

<div class="home-shell">
  <section class="intro" aria-labelledby="daily-six-title">
    <p class="eyebrow">{today}</p>
    <p class="lede">
      We center the most extraordinary and accomplished people throughout
      history.
    </p>
  </section>

  <section class="title">
    <h1 id="daily-six-title">Featured Today</h1>

    <RefreshButton onclick={shuffleFeatureds}></RefreshButton>
  </section>

  <section class="daily-six" aria-label="Today's six featured people">
    {#if featureds.length}
      <CardSplash fellas={featureds} />
    {:else}
      <div class="empty-state">
        <h2>Check back soon</h2>
        <p>The next daily six is being assembled.</p>
      </div>
    {/if}
  </section>
  <a href={resolve("/fields")}>fields</a>
</div>

<style>
  .home-shell {
    margin-inline: auto;
    max-width: 1080px;
    padding-block: 0.5rem 2rem;
  }

  h1 {
    font-size: 2rem;
  }

  .lede {
    color: var(--muted);
    padding-block: 1rem;
  }

  .eyebrow {
    color: var(--accent);
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 0;
    margin: 0;
    text-transform: uppercase;
  }

  .daily-six {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }

  .empty-state {
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 1rem;
  }

  .title {
    display: flex;
    gap: 0.5em;
    align-items: center;
  }
</style>

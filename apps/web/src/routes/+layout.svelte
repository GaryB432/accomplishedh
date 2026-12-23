<script lang="ts">
  import favicon from "#lib/assets/favicon.svg";
  import Footer from "#lib/components/Footer.svelte";
  import Header from "#lib/components/Header.svelte";

  import type { LayoutProps } from "./$types";

  import "../styles/main.css";

  let { children, data }: LayoutProps = $props();

  let { admin, theme: gr, vercelEnv } = $derived(data);
  let theme: "dark" | "light" = $derived(gr === "dark" ? "dark" : "light");
</script>

<svelte:head>
  <title>Human Accomplishment</title>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="app-shell">
  <div class="top-nav">
    <Header {admin} {theme} {vercelEnv} />
  </div>

  <main>
    {@render children()}
  </main>

  <Footer />
</div>

<style>
  .app-shell {
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
  }

  .top-nav {
    position: sticky;
    top: 0;
    z-index: 50;
  }

  main {
    flex: 1;
    padding: 1rem 1.25rem;
  }
</style>

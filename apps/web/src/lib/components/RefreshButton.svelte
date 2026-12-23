<script lang="ts">
  interface Props {
    onclick: (evt?: MouseEvent) => void;
  }

  let { onclick }: Props = $props();
</script>

<button type="button" class="refresh-btn" aria-label="Refresh" {onclick}>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
    <path d="M16 16h5v5" />
  </svg>
</button>

<style>
  .refresh-btn {
    display: inline-grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    padding: 0;
    border: none;
    border-radius: 50%;
    background-color: #ffffff;
    color: #1f2937;
    cursor: pointer;
    transition:
      box-shadow 0.2s ease,
      background-color 0.2s ease;
  }

  .refresh-btn:hover {
    background-color: #f9fafb;
    box-shadow: 0 0 0 4px #d1d5db;
  }

  .refresh-btn:focus-visible {
    outline: 2px solid #2563eb;
    outline-offset: 4px;
  }

  .refresh-btn:active svg {
    transform: rotate(45deg);
    transition: transform 0.15s ease;
  }
</style>

<script lang="ts">
  import { resolve } from "$app/paths";

  import type { EsteemedEntity } from "#lib/wikibase/utils.ts";

  import FieldOfWorkIcon from "./FieldOfWorkIcon.svelte";

  let {
    featureds,
  }: {
    featureds: EsteemedEntity[];
  } = $props();
</script>

<h3>Featured Today</h3>
<table>
  <tbody>
    {#each featureds as featured (featured.wb.id)}
      <tr>
        <td>
          <a data-sveltekit-reload href={resolve("/human/[id]", featured.wb)}>
            {featured.name}
          </a>
        </td>
        <td>
          <FieldOfWorkIcon subject={featured.wb} />
        </td>
      </tr>
    {/each}
  </tbody>
</table>

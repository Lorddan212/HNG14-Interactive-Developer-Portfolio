<script lang="ts">
  import { Moon, Sun } from 'lucide-svelte';
  import { theme } from '$stores/theme';
</script>

<button
  class="group inline-grid size-11 place-items-center rounded-lg border border-line/20 bg-elevated/55 text-soft shadow-sm backdrop-blur transition hover:border-electric/50 hover:text-ink"
  type="button"
  aria-label={$theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
  aria-pressed={$theme === 'light'}
  onclick={() => theme.toggle()}
>
  {#if $theme === 'dark'}
    <Sun class="size-4 transition group-hover:rotate-12" aria-hidden="true" />
  {:else}
    <Moon class="size-4 transition group-hover:-rotate-12" aria-hidden="true" />
  {/if}
</button>

<script lang="ts">
  import { fade, scale } from 'svelte/transition';
  import { browser } from '$app/environment';
  import { tick } from 'svelte';

  export let open = false;
  export let title = 'Dialog';
  export let onClose: () => void = () => {};

  let panel: HTMLDivElement;
  let previousOverflow = '';

  $: if (browser && open) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    tick().then(() => panel?.focus());
  }

  $: if (browser && !open) {
    document.body.style.overflow = previousOverflow;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      onClose();
    }
  }
</script>

{#if open}
  <div
    class="fixed inset-0 z-[90] grid place-items-center bg-black/70 p-4 backdrop-blur-xl"
    role="presentation"
    transition:fade={{ duration: 180 }}
    onclick={(event) => event.currentTarget === event.target && onClose()}
    onkeydown={handleKeydown}
  >
    <div
      bind:this={panel}
      class="glass max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-lg p-0 shadow-2xl"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      tabindex="-1"
      transition:scale={{ duration: 220, start: 0.96 }}
    >
      <div class="sticky top-0 z-10 flex items-center justify-between border-b border-line/15 bg-elevated/80 px-5 py-4 backdrop-blur-xl">
        <h3 class="text-base font-bold text-ink">{title}</h3>
        <button
          class="grid size-10 place-items-center rounded-lg border border-line/20 bg-surface/60 text-soft transition hover:border-electric/50 hover:text-ink"
          type="button"
          aria-label="Close dialog"
          onclick={onClose}
        >
          <span aria-hidden="true">x</span>
        </button>
      </div>
      <div class="p-5 sm:p-6">
        <slot />
      </div>
    </div>
  </div>
{/if}

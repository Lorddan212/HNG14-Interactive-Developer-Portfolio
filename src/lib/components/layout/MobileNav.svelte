<script lang="ts">
  import { fade, fly } from 'svelte/transition';
  import { Download, Send } from 'lucide-svelte';
  import Button from '$components/ui/Button.svelte';
  import { navItems, RESUME_FILENAME, RESUME_URL } from '$utils/constants';

  export let open = false;
  export let onClose: () => void = () => {};
</script>

{#if open}
  <div
    class="fixed inset-0 z-50 bg-black/60 backdrop-blur-md lg:hidden"
    transition:fade={{ duration: 160 }}
    role="presentation"
    onclick={(event) => event.currentTarget === event.target && onClose()}
  >
    <nav
      class="glass ml-auto h-full w-[min(86vw,360px)] rounded-none border-y-0 border-r-0 p-6"
      aria-label="Mobile navigation"
      transition:fly={{ x: 28, duration: 220 }}
    >
      <div class="mt-16 grid gap-2">
        {#each navItems as item}
          <a
            class="rounded-lg px-4 py-3 text-base font-semibold text-soft transition hover:bg-electric/10 hover:text-ink"
            href={item.href}
            onclick={onClose}
          >
            {item.label}
          </a>
        {/each}
      </div>
      <div class="mt-8 grid gap-3">
        <Button href={RESUME_URL} download={RESUME_FILENAME} variant="secondary">
          <Download class="size-4" aria-hidden="true" />
          Resume
        </Button>
        <Button href="/#contact" variant="primary">
          <Send class="size-4" aria-hidden="true" />
          Contact
        </Button>
      </div>
    </nav>
  </div>
{/if}

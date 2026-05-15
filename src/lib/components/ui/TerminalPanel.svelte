<script lang="ts">
  import { onMount } from 'svelte';

  export let compact = false;
  export let title = 'daniel.dev';
  export let lines: string[] = [
    'open work --websites --interfaces',
    'check stack --sveltekit --tailwind',
    'prepare contact --email --whatsapp',
    'ready: frontend + power + print'
  ];

  let activeLine = 0;
  let interval: ReturnType<typeof setInterval> | undefined;

  onMount(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    interval = setInterval(() => {
      activeLine = (activeLine + 1) % lines.length;
    }, 1800);

    return () => {
      if (interval) clearInterval(interval);
    };
  });
</script>

<div class={`glass card-hover overflow-hidden rounded-lg ${compact ? 'p-3' : 'p-4 sm:p-5'}`}>
  <div class="mb-4 flex items-center justify-between border-b border-line/15 pb-3">
    <div class="flex items-center gap-2">
      <span class="size-3 rounded-full bg-red-400"></span>
      <span class="size-3 rounded-full bg-gold"></span>
      <span class="size-3 rounded-full bg-neon"></span>
    </div>
    <p class="font-mono text-xs text-soft">{title}</p>
  </div>

  <div class="space-y-3 font-mono text-xs leading-6 sm:text-sm">
    {#each lines as line, index}
      <p class={index === activeLine ? 'text-neon' : 'text-soft'}>
        <span class="text-electric">$</span>
        <span>{line}</span>
        {#if index === activeLine}
          <span class="ml-1 inline-block h-4 w-2 animate-pulse bg-neon align-middle"></span>
        {/if}
      </p>
    {/each}
  </div>
</div>

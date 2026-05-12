<script lang="ts">
  export let eyebrow: string | undefined = undefined;
  export let title: string;
  export let description: string;
  export let align: 'left' | 'center' = 'left';
</script>

<div class={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
  {#if eyebrow}
    <p class="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-neon">{eyebrow}</p>
  {/if}
  <h2 class="text-balance text-3xl font-black leading-tight text-ink sm:text-4xl lg:text-5xl">
    {title}
  </h2>
  <p class="mt-4 text-base leading-8 text-soft sm:text-lg">{description}</p>
</div>

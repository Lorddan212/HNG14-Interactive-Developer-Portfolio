<script lang="ts">
  import type { Project } from '$types/project';

  export let project: Project;
  export let dense = false;

  $: bars = project.metrics.map((metric, index) => ({
    ...metric,
    width: 52 + index * 14
  }));
</script>

<div
  class={`relative overflow-hidden rounded-lg border border-line/15 bg-gradient-to-br ${project.gradient} ${dense ? 'min-h-[190px]' : 'min-h-[250px]'} p-4`}
  role="img"
  aria-label={project.imageAlt}
>
  <div class="absolute inset-0 opacity-50">
    <div class="absolute left-4 top-6 h-px w-2/3 bg-electric/45"></div>
    <div class="absolute bottom-7 right-5 h-px w-3/5 bg-neon/35"></div>
    <div class="absolute right-8 top-8 size-28 rounded-full border border-gold/25"></div>
    <div class="absolute left-8 bottom-8 size-20 rounded-full border border-electric/25"></div>
  </div>

  <div class="relative z-10 flex h-full min-h-[inherit] flex-col justify-between">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="size-2 rounded-full bg-neon"></span>
        <span class="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-soft">
          {project.category}
        </span>
      </div>
      <span class="max-w-[9rem] truncate rounded-md border border-line/20 bg-surface/45 px-2 py-1 font-mono text-[0.66rem] text-soft">
        {project.status}
      </span>
    </div>

    <div class="my-6 grid gap-3">
      <div class="h-3 w-2/3 rounded-full bg-ink/70"></div>
      <div class="h-3 w-5/6 rounded-full bg-ink/35"></div>
      <div class="h-3 w-1/2 rounded-full bg-ink/25"></div>
    </div>

    <div class="grid grid-cols-3 gap-3">
      {#each bars as bar}
        <div class="rounded-lg border border-line/15 bg-surface/42 p-3 backdrop-blur">
          <div class="mb-3 h-14 rounded-md border border-line/10 bg-elevated/55 p-2">
            <div class="h-2 rounded-full bg-electric/40" style={`width: ${bar.width}%`}></div>
            <div class="mt-2 h-2 rounded-full bg-neon/30" style={`width: ${bar.width - 18}%`}></div>
            <div class="mt-2 h-2 rounded-full bg-gold/25" style={`width: ${bar.width - 28}%`}></div>
          </div>
          <p class="truncate font-mono text-[0.62rem] text-soft">{bar.label}</p>
          <p class="mt-1 truncate text-xs font-bold text-ink">{bar.value}</p>
        </div>
      {/each}
    </div>
  </div>
</div>

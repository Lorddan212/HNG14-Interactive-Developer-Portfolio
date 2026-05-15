<script lang="ts">
  import type { Project } from '$types/project';

  export let project: Project;
  export let dense = false;
  export let showOverlayDetails = true;
  export let imageFit: 'fill' | 'contain' = 'fill';
  export let overlayMetricLimit = 2;
  export let heightOverride = '';

  let imageFailed = false;

  $: visibleMetrics = project.metrics.slice(0, overlayMetricLimit);
  $: bars = visibleMetrics.map((metric, index) => ({
    ...metric,
    width: 52 + index * 14
  }));
  $: screenshotUrl = project.screenshotUrl;
  $: if (screenshotUrl) imageFailed = false;
  $: showScreenshot = Boolean(screenshotUrl) && !imageFailed;
  $: defaultHeightClass = dense
    ? 'min-h-[280px] sm:min-h-[300px] lg:min-h-[230px]'
    : 'card-hover min-h-[320px] sm:min-h-[380px] lg:min-h-[450px]';
  $: heightClass = heightOverride || defaultHeightClass;
</script>

<div
  class={`relative overflow-hidden rounded-lg border border-line/15 bg-gradient-to-br ${project.gradient} ${heightClass} p-4`}
  role={showScreenshot ? undefined : 'img'}
  aria-label={showScreenshot ? undefined : project.imageAlt}
>
  {#if showScreenshot}
    <img
      class={`absolute left-0 top-0 h-full w-full object-top ${imageFit === 'contain' ? 'object-contain' : 'object-fill'}`}
      src={screenshotUrl}
      alt={project.imageAlt}
      loading="lazy"
      decoding="async"
      onerror={() => (imageFailed = true)}
    />
    <div class="absolute inset-0 bg-gradient-to-t from-[#020610]/72 via-[#020610]/6 to-transparent"></div>
    <div class="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#020610]/78 via-[#020610]/28 to-transparent"></div>

    <div class="relative z-10 flex h-full min-h-[inherit] flex-col justify-between">
      <div class="flex items-center justify-between gap-3">
        <div class="flex min-w-0 items-center gap-2 rounded-md border border-white/35 bg-[#020610]/95 px-2.5 py-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.45)] ring-1 ring-black/35 backdrop-blur-xl">
          <span class="size-2 shrink-0 rounded-full bg-neon"></span>
          <span class="truncate font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white">
            {project.category}
          </span>
        </div>
        <span class="max-w-[9rem] truncate rounded-md border border-white/35 bg-[#020610]/95 px-2.5 py-1.5 font-mono text-[0.66rem] text-white shadow-[0_14px_34px_rgba(0,0,0,0.45)] ring-1 ring-black/35 backdrop-blur-xl">
          Screenshot
        </span>
      </div>

      {#if showOverlayDetails}
        <div class="mt-auto rounded-lg border border-white/18 bg-[#06101f]/86 p-3 text-white shadow-2xl backdrop-blur-xl">
          <div class="flex flex-wrap items-end justify-between gap-2">
            <div class="min-w-0">
              <p class="truncate text-sm font-black text-white">{project.title}</p>
              <p class="mt-1 line-clamp-1 text-xs leading-5 text-white/70">{project.status}</p>
            </div>
          </div>

          <div class={`${dense ? 'mt-3 grid grid-cols-2 gap-2' : 'mt-3 grid gap-2 sm:grid-cols-2'}`}>
            {#each visibleMetrics as metric}
              <div class="min-w-0 rounded-md border border-white/14 bg-white/10 px-2 py-2 shadow-sm backdrop-blur">
                <p class="truncate text-[0.62rem] text-white/58">{metric.label}</p>
                <p class="mt-1 truncate text-xs font-black text-white">{metric.value}</p>
              </div>
            {/each}
          </div>
        </div>
      {/if}
    </div>
  {:else}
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
  {/if}
</div>

<script lang="ts">
  import { GraduationCap, Hammer, Rocket, Sparkles } from 'lucide-svelte';
  import SectionHeading from '$components/ui/SectionHeading.svelte';
  import { timeline } from '$data/timeline';
  import { reveal, revealChildren } from '$utils/animations';

  function iconFor(type: string) {
    if (type === 'education') return GraduationCap;
    if (type === 'training') return Hammer;
    if (type === 'project') return Rocket;
    return Sparkles;
  }
</script>

<section id="timeline" class="section-pad scroll-mt-24" aria-labelledby="timeline-title">
  <div class="section-shell">
    <div class="max-w-3xl" use:reveal>
      <SectionHeading
        eyebrow="Timeline"
        title="How the skill set came together."
        description="A concise view of Daniel’s technical background, frontend training, practical builds, and current focus."
      />
    </div>

    <div class="relative mt-12">
      <div class="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-electric via-neon to-gold sm:block"></div>
      <div class="grid gap-5" use:revealChildren>
        {#each timeline as item, index}
          <article class="relative grid gap-4 sm:grid-cols-[5rem_1fr] sm:pl-10">
            <div class="flex items-center gap-3 sm:block">
              <div class="grid size-9 place-items-center rounded-lg border border-line/20 bg-elevated text-electric sm:absolute sm:left-0 sm:top-5">
                <svelte:component this={iconFor(item.type)} class="size-4" aria-hidden="true" />
              </div>
              <p class="font-mono text-sm text-neon">{item.year}</p>
            </div>
            <div class="glass rounded-lg p-5 transition hover:-translate-y-1 hover:border-electric/35">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <h3 id={index === 0 ? 'timeline-title' : undefined} class="text-xl font-black text-ink">
                  {item.title}
                </h3>
                <span class="rounded-md border border-line/15 bg-surface/45 px-2 py-1 font-mono text-[0.66rem] uppercase text-soft">
                  {item.type}
                </span>
              </div>
              <p class="mt-3 leading-7 text-soft">{item.description}</p>
            </div>
          </article>
        {/each}
      </div>
    </div>
  </div>
</section>

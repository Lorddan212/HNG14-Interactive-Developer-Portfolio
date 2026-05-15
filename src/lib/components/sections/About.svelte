<script lang="ts">
  import { BriefcaseBusiness, Cpu, Layers, MapPin, MonitorSmartphone, Printer, Zap } from 'lucide-svelte';
  import { reveal, revealChildren } from '$utils/animations';

  const services = [
    'Responsive business websites and landing pages',
    'Frontend dashboards, tools, and app interfaces',
    'UI implementation from designs or rough ideas',
    'Contact forms, filters, modals, theme toggles, and interactive states'
  ];

  const pillars = [
    {
      title: 'Web interfaces',
      description:
        'React, Vue, Svelte/SvelteKit, TypeScript, Tailwind CSS, Bootstrap, responsive layouts, and clean component structure.',
      icon: Layers
    },
    {
      title: 'Technical support',
      description:
        'Electrical/Electronics Engineering Technology background, installation awareness, AV/streaming familiarity, and practical troubleshooting.',
      icon: Zap
    },
    {
      title: 'Print support',
      description:
        'General printing services, brand material preparation, flyers, simple identity assets, and large-format production awareness.',
      icon: Cpu
    }
  ];
</script>

<section id="about" class="section-pad scroll-mt-24" aria-labelledby="about-title">
  <div class="section-shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
    <div class="max-w-xl" use:reveal>
      <p class="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-neon">About</p>
      <h2 class="text-balance text-3xl font-black leading-tight text-ink sm:text-4xl lg:text-5xl">
        Building useful digital fronts for real businesses.
      </h2>
      <p class="mt-5 text-base leading-8 text-soft sm:text-lg">
        I am Daniel Odion Jegbefumhen, a Frontend Web Developer focused on building responsive
        websites, dashboards, and app interfaces that are clear, usable, and ready to present.
      </p>

      <div class="mt-8 grid gap-3" use:revealChildren>
        {#each services as service}
          <div class="card-hover flex gap-3 rounded-lg border border-line/15 bg-elevated/30 p-3">
            <MonitorSmartphone class="mt-0.5 size-4 shrink-0 text-electric" aria-hidden="true" />
            <p class="text-sm leading-6 text-soft">{service}</p>
          </div>
        {/each}
      </div>
    </div>

    <div class="grid gap-5" use:revealChildren>
      <article class="glass card-hover rounded-lg p-5 sm:p-6">
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 id="about-title" class="text-2xl font-black text-ink">Current profile</h3>
            <p class="mt-2 flex items-center gap-2 text-sm text-soft">
              <MapPin class="size-4 text-neon" aria-hidden="true" />
              Based in Nigeria, building for web-first businesses and practical service brands.
            </p>
          </div>
          <span class="rounded-lg border border-neon/30 bg-neon/10 px-3 py-2 font-mono text-xs text-neon">
            Pixels + Power + Print
          </span>
        </div>

        <div class="mt-6 grid gap-4 md:grid-cols-3">
          <div class="card-hover rounded-lg border border-line/15 bg-surface/40 p-4">
            <BriefcaseBusiness class="mb-3 size-5 text-gold" aria-hidden="true" />
            <p class="font-bold text-ink">Recent work</p>
            <p class="mt-2 text-sm leading-6 text-soft">
              Automobile showcase, hair vendor store, weather app, invoice app, E2EE client, and
              real-time dashboard builds.
            </p>
          </div>
          <div class="card-hover rounded-lg border border-line/15 bg-surface/40 p-4">
            <Printer class="mb-3 size-5 text-neon" aria-hidden="true" />
            <p class="font-bold text-ink">Service range</p>
            <p class="mt-2 text-sm leading-6 text-soft">
              Frontend builds, UI polishing, business website setup, brand support, and general
              printing service awareness.
            </p>
          </div>
          <div class="card-hover rounded-lg border border-line/15 bg-surface/40 p-4">
            <Zap class="mb-3 size-5 text-electric" aria-hidden="true" />
            <p class="font-bold text-ink">Working style</p>
            <p class="mt-2 text-sm leading-6 text-soft">
              Clear structure, mobile-first layouts, visible states, accessible controls, and careful
              attention to the final presentation.
            </p>
          </div>
        </div>
      </article>

      <div class="grid gap-4 sm:grid-cols-3">
        {#each pillars as pillar}
          <article class="glass card-hover rounded-lg p-5">
            <svelte:component this={pillar.icon} class="mb-4 size-5 text-neon" aria-hidden="true" />
            <h3 class="text-lg font-black text-ink">{pillar.title}</h3>
            <p class="mt-2 text-sm leading-6 text-soft">{pillar.description}</p>
          </article>
        {/each}
      </div>
    </div>
  </div>
</section>

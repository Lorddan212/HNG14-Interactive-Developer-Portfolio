<script lang="ts">
  import { Activity, Code2, Orbit, Sparkles } from 'lucide-svelte';
  import SectionHeading from '$components/ui/SectionHeading.svelte';
  import { skillGroups } from '$data/skills';
  import { reveal, revealChildren } from '$utils/animations';

  let activeIndex = 0;

  const accentClass = {
    electric: 'text-electric border-electric/30 bg-electric/10',
    violet: 'text-violet border-violet/30 bg-violet/10',
    neon: 'text-neon border-neon/30 bg-neon/10',
    gold: 'text-gold border-gold/30 bg-gold/10'
  };

  $: activeGroup = skillGroups[activeIndex];
  $: orbitSkills = skillGroups.flatMap((group) => group.skills).slice(0, 12);
</script>

<section id="skills" class="section-pad scroll-mt-24" aria-labelledby="skills-title">
  <div class="section-shell">
    <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div use:reveal>
        <SectionHeading
          eyebrow="Skills"
          title="A practical stack for websites, interfaces, and brand support."
          description="The skill map shows Daniel’s current working strengths across frontend development, tools, UI implementation, technical support, and printing services."
        />

        <div class="card-hover relative mt-10 hidden aspect-square max-w-md place-items-center rounded-lg border border-line/15 bg-elevated/28 p-8 lg:grid">
          <div class="absolute inset-8 rounded-full border border-electric/20"></div>
          <div class="absolute inset-16 rounded-full border border-neon/15"></div>
          <div class="grid size-32 place-items-center rounded-full border border-gold/30 bg-surface/70 text-center shadow-gold">
            <Orbit class="mx-auto mb-2 size-7 text-gold" aria-hidden="true" />
            <p class="font-mono text-xs text-soft">Skill Orbit</p>
          </div>
          {#each orbitSkills as skill, index}
            <span
              class="orbit-chip absolute rounded-md border border-line/15 bg-elevated/65 px-2 py-1 font-mono text-[0.62rem] text-soft"
              style={`--i:${index}; --total:${orbitSkills.length};`}
            >
              {skill.name}
            </span>
          {/each}
        </div>
      </div>

      <div class="grid gap-5">
        <div class="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Skill categories" use:revealChildren>
          {#each skillGroups as group, index}
            <button
              class={`shrink-0 rounded-lg border px-4 py-2 text-sm font-bold transition ${
                activeIndex === index
                  ? accentClass[group.accent]
                  : 'border-line/15 bg-elevated/30 text-soft hover:border-electric/35 hover:text-ink'
              }`}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              onclick={() => (activeIndex = index)}
            >
              {group.category}
            </button>
          {/each}
        </div>

        <article class="glass card-hover rounded-lg p-5" use:reveal>
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p class="font-mono text-xs uppercase tracking-[0.18em] text-neon">Active category</p>
              <h3 id="skills-title" class="mt-2 text-2xl font-black text-ink">{activeGroup.category}</h3>
              <p class="mt-2 max-w-2xl text-sm leading-7 text-soft">{activeGroup.description}</p>
            </div>
            <div class={`rounded-lg border p-3 ${accentClass[activeGroup.accent]}`}>
              {#if activeGroup.category === 'Frontend'}
                <Code2 class="size-6" aria-hidden="true" />
              {:else if activeGroup.category === 'Tools'}
                <Activity class="size-6" aria-hidden="true" />
              {:else}
                <Sparkles class="size-6" aria-hidden="true" />
              {/if}
            </div>
          </div>

          <div class="mt-6 grid gap-3 sm:grid-cols-2">
            {#each activeGroup.skills as skill}
              <div class="card-hover rounded-lg border border-line/15 bg-surface/45 p-4">
                <div class="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <h4 class="font-bold text-ink">{skill.name}</h4>
                    <p class="text-xs text-soft">{skill.signal}</p>
                  </div>
                  <span class="font-mono text-xs text-neon">{skill.level}%</span>
                </div>
                <div class="h-2 overflow-hidden rounded-full bg-line/15" aria-hidden="true">
                  <div
                    class="h-full rounded-full bg-gradient-to-r from-electric via-neon to-gold transition-all duration-700"
                    style={`width: ${skill.level}%`}
                  ></div>
                </div>
              </div>
            {/each}
          </div>
        </article>
      </div>
    </div>
  </div>
</section>

<style>
  .orbit-chip {
    left: 50%;
    top: 50%;
    transform:
      rotate(calc((360deg / var(--total)) * var(--i))) translateX(11.5rem)
      rotate(calc((-360deg / var(--total)) * var(--i)));
    animation: orbitFloat 5s ease-in-out infinite;
    animation-delay: calc(var(--i) * -0.25s);
  }

  @keyframes orbitFloat {
    0%,
    100% {
      margin-top: 0;
    }
    50% {
      margin-top: -8px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .orbit-chip {
      animation: none;
    }
  }
</style>

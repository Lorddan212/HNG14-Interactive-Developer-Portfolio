<script lang="ts">
  import { onMount } from 'svelte';
  import { ArrowDown, GitBranch, Mail, MessageCircle, Send, Sparkles } from 'lucide-svelte';
  import Button from '$components/ui/Button.svelte';
  import TerminalPanel from '$components/ui/TerminalPanel.svelte';
  import FloatingWords from '$components/effects/FloatingWords.svelte';
  import { socials } from '$data/socials';
  import { commandPaletteOpen } from '$stores/commandPalette';
  import { RESUME_FILENAME, RESUME_URL, SITE_MOTTO, SITE_NAME, SITE_ROLE } from '$utils/constants';
  import { reveal, revealChildren } from '$utils/animations';

  const stats = [
    { label: 'Selected builds', value: 9, suffix: '' },
    { label: 'Service lanes', value: 3, suffix: '' },
    { label: 'Responsive focus', value: 100, suffix: '%' }
  ];

  const terminalLines = [
    'open services --websites --ui',
    'review projects --case-studies',
    'connect contact --email --whatsapp',
    'available: frontend + power + print'
  ];

  let displayed = stats.map(() => 0);
  let frame = 0;

  onMount(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      displayed = stats.map((stat) => stat.value);
      return;
    }

    const start = performance.now();
    const duration = 1300;

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      displayed = stats.map((stat) => Math.round(stat.value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  });
</script>

<section class="relative isolate min-h-[calc(100vh-4rem)] overflow-hidden" aria-labelledby="hero-title">
  <FloatingWords />
  <div class="section-shell grid min-h-[calc(100vh-4rem)] items-center gap-10 py-16 lg:grid-cols-[1fr_0.95fr] lg:py-20">
    <div class="relative z-10" use:reveal>
      <p class="mb-5 max-w-2xl break-words font-mono text-sm text-neon">{SITE_MOTTO}</p>
      <h1 id="hero-title" class="text-balance text-3xl font-black leading-[1.02] text-ink sm:text-5xl lg:text-6xl">
        {SITE_NAME}
      </h1>
      <p class="mt-4 text-2xl font-bold text-electric sm:text-3xl">{SITE_ROLE}</p>
      <p class="mt-6 max-w-2xl break-words text-base leading-8 text-soft sm:text-lg sm:leading-9">
        I build responsive websites and product-style interfaces with clean HTML, CSS, TypeScript,
        Svelte/SvelteKit, and Tailwind CSS. I also bring an Electrical/Electronics background and
        printing-service awareness, so the work can connect digital screens, practical systems, and
        real brand output.
      </p>

      <div class="mt-8 grid gap-3 sm:flex sm:flex-wrap">
        <Button href={RESUME_URL} download={RESUME_FILENAME} variant="secondary" size="lg" className="w-full sm:w-auto">
          <Sparkles class="size-4" aria-hidden="true" />
          Download Resume
        </Button>
        <Button href="/#contact" variant="primary" size="lg" className="w-full sm:w-auto">
          <Send class="size-4" aria-hidden="true" />
          Start a Project
        </Button>
        <button
          class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-neon/35 bg-neon/10 px-5 font-mono text-sm font-semibold text-neon transition hover:border-neon/70 hover:bg-neon/16 sm:w-auto"
          type="button"
          onclick={() => commandPaletteOpen.open()}
        >
          Open Command Palette
        </button>
      </div>

      <div class="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap" aria-label="Social links">
        {#each socials.slice(0, 4) as social}
          <a
            class="inline-flex items-center justify-center gap-2 rounded-lg border border-line/15 bg-elevated/35 px-3 py-2 text-sm font-semibold text-soft transition hover:border-electric/45 hover:text-ink sm:justify-start"
            href={social.href}
            target={social.href.startsWith('http') ? '_blank' : undefined}
            rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
          >
            {#if social.label === 'GitHub'}
              <GitBranch class="size-4" aria-hidden="true" />
            {:else if social.label === 'WhatsApp'}
              <MessageCircle class="size-4" aria-hidden="true" />
            {:else}
              <Mail class="size-4" aria-hidden="true" />
            {/if}
            {social.label}
          </a>
        {/each}
      </div>

      <div class="mt-10 grid gap-3 sm:grid-cols-3" use:revealChildren>
        {#each stats as stat, index}
          <div class="glass card-hover rounded-lg p-4">
            <p class="text-3xl font-black text-ink">{displayed[index]}{stat.suffix}</p>
            <p class="mt-1 text-sm text-soft">{stat.label}</p>
          </div>
        {/each}
      </div>
    </div>

    <div class="relative z-10" use:reveal={{ delay: 0.12 }}>
      <div class="relative mx-auto grid max-w-xl gap-5">
        <div class="relative">
          <div class="absolute -inset-8 rounded-full bg-electric/15 blur-3xl"></div>
          <img
            class="relative z-10 aspect-[4/3] w-full rounded-lg border border-line/15 object-cover shadow-2xl"
            src="/images/hero-developer-core.png"
            alt="Abstract futuristic developer workstation with holographic code panels"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="relative z-20">
          <TerminalPanel compact title="portfolio.kernel" lines={terminalLines} />
        </div>
      </div>
    </div>
  </div>

  <a
    class="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 rounded-lg border border-line/20 bg-elevated/40 px-3 py-2 font-mono text-xs text-soft backdrop-blur transition hover:border-electric/45 hover:text-ink md:inline-flex"
    href="#about"
    aria-label="Scroll to about section"
  >
    Scroll
    <ArrowDown class="size-4 animate-bounce" aria-hidden="true" />
  </a>
</section>

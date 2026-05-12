<script lang="ts">
  import { GitBranch, Link2, Mail, MessageCircle } from 'lucide-svelte';
  import { socials } from '$data/socials';
  import { SITE_MOTTO, SITE_NAME } from '$utils/constants';
</script>

<footer class="relative z-10 border-t border-line/12 bg-surface/50 py-10">
  <div class="section-shell grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
    <div>
      <p class="text-lg font-black text-ink">{SITE_NAME}</p>
      <p class="mt-2 max-w-2xl text-sm leading-7 text-soft">{SITE_MOTTO}</p>
    </div>
    <div class="flex flex-wrap gap-3 md:justify-end">
      {#each socials as social}
        <a
          class="inline-flex items-center gap-2 rounded-lg border border-line/15 bg-elevated/35 px-3 py-2 text-sm font-semibold text-soft transition hover:border-electric/45 hover:text-ink"
          href={social.href}
          target={social.href.startsWith('http') ? '_blank' : undefined}
          rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
        >
          {#if social.label === 'GitHub'}
            <GitBranch class="size-4 text-electric" aria-hidden="true" />
          {:else if social.label === 'LinkedIn'}
            <Link2 class="size-4 text-electric" aria-hidden="true" />
          {:else if social.label === 'WhatsApp'}
            <MessageCircle class="size-4 text-neon" aria-hidden="true" />
          {:else}
            <Mail class="size-4 text-gold" aria-hidden="true" />
          {/if}
          {social.label}
        </a>
      {/each}
    </div>
    <p class="text-xs text-soft/80 md:col-span-2">
      Built with SvelteKit, TypeScript, Tailwind CSS, Motion One, and a bias for smooth interfaces.
    </p>
  </div>
</footer>

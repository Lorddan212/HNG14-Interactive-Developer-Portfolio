<script lang="ts">
  import { Command, Download, Menu, X } from 'lucide-svelte';
  import ThemeToggle from '$components/ui/ThemeToggle.svelte';
  import Button from '$components/ui/Button.svelte';
  import MobileNav from '$components/layout/MobileNav.svelte';
  import { commandPaletteOpen } from '$stores/commandPalette';
  import { navItems, RESUME_FILENAME, RESUME_URL, SITE_NAME } from '$utils/constants';

  let mobileOpen = false;
</script>

<header class="fixed inset-x-0 top-0 z-40 border-b border-line/10 bg-surface/62 backdrop-blur-xl">
  <div class="section-shell flex h-16 items-center justify-between">
    <a class="flex items-center gap-3 rounded-lg" href="/" aria-label={`${SITE_NAME} home`}>
      <span class="grid size-10 place-items-center rounded-lg border border-electric/40 bg-electric/12 font-black text-electric shadow-glow">
        DJ
      </span>
      <span class="hidden max-w-52 truncate text-xs font-bold text-ink md:inline">{SITE_NAME}</span>
    </a>

    <nav class="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
      {#each navItems as item}
        <a
          class="rounded-lg px-3 py-2 text-sm font-semibold text-soft transition hover:bg-electric/10 hover:text-ink"
          href={item.href}
        >
          {item.label}
        </a>
      {/each}
    </nav>

    <div class="flex items-center gap-2">
      <button
        class="hidden min-h-11 items-center gap-2 rounded-lg border border-line/20 bg-elevated/45 px-3 font-mono text-xs text-soft transition hover:border-neon/50 hover:text-ink sm:inline-flex"
        type="button"
        aria-label="Open command palette"
        onclick={() => commandPaletteOpen.open()}
      >
        <Command class="size-4" aria-hidden="true" />
        Ctrl K
      </button>
      <ThemeToggle />
      <Button href={RESUME_URL} download={RESUME_FILENAME} variant="secondary" size="sm" className="hidden sm:inline-flex">
        <Download class="size-4" aria-hidden="true" />
        Resume
      </Button>
      <button
        class="grid size-11 place-items-center rounded-lg border border-line/20 bg-elevated/55 text-soft transition hover:border-electric/50 hover:text-ink lg:hidden"
        type="button"
        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileOpen}
        onclick={() => (mobileOpen = !mobileOpen)}
      >
        {#if mobileOpen}
          <X class="size-5" aria-hidden="true" />
        {:else}
          <Menu class="size-5" aria-hidden="true" />
        {/if}
      </button>
    </div>
  </div>
</header>

<MobileNav open={mobileOpen} onClose={() => (mobileOpen = false)} />

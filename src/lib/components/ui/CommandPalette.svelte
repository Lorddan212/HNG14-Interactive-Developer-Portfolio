<script lang="ts">
  import { tick, onMount } from 'svelte';
  import { fade, fly, scale } from 'svelte/transition';
  import { goto } from '$app/navigation';
  import { browser } from '$app/environment';
  import { Command, Download, ExternalLink, MoonStar, Search, Sparkles, Terminal } from 'lucide-svelte';
  import { projects } from '$data/projects';
  import { commandPaletteOpen } from '$stores/commandPalette';
  import { theme } from '$stores/theme';
  import { RESUME_FILENAME, RESUME_URL } from '$utils/constants';

  interface CommandItem {
    id: string;
    label: string;
    hint: string;
    keywords: string[];
    run: () => void | Promise<void>;
  }

  let input: HTMLInputElement;
  let query = '';
  let selectedIndex = 0;
  let response = 'Type a command or select an action. Try "projects", "skills", "contact", or "resume".';
  let commandHistory: string[] = [];

  function persistHistory() {
    if (!browser) return;
    window.localStorage.setItem('daniel-command-history', JSON.stringify(commandHistory.slice(0, 8)));
  }

  function addHistory(label: string) {
    commandHistory = [label, ...commandHistory.filter((item) => item !== label)].slice(0, 8);
    persistHistory();
  }

  function closePalette() {
    commandPaletteOpen.close();
    query = '';
    selectedIndex = 0;
  }

  async function scrollToSection(id: string) {
    closePalette();
    if (!browser) return;

    if (window.location.pathname !== '/') {
      await goto(`/#${id}`);
      return;
    }

    const target = document.getElementById(id);
    target?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start'
    });
    window.history.replaceState(null, '', `#${id}`);
  }

  function downloadResume() {
    if (!browser) return;
    const anchor = document.createElement('a');
    anchor.href = RESUME_URL;
    anchor.download = RESUME_FILENAME;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }

  function clearTerminal() {
    commandHistory = [];
    response = 'History cleared. Ready for a new command.';
    if (browser) window.localStorage.removeItem('daniel-command-history');
  }

  $: commands = [
    {
      id: 'projects',
      label: 'View projects',
      hint: 'Scroll to frontend builds and case studies',
      keywords: ['work', 'portfolio', 'case studies', 'projects'],
      run: () => scrollToSection('projects')
    },
    {
      id: 'skills',
      label: 'View skills',
      hint: 'Open the current skill map',
      keywords: ['stack', 'tools', 'frontend', 'capabilities'],
      run: () => scrollToSection('skills')
    },
    {
      id: 'contact',
      label: 'Contact',
      hint: 'Jump to email and WhatsApp contact options',
      keywords: ['hire', 'email', 'whatsapp', 'message'],
      run: () => scrollToSection('contact')
    },
    {
      id: 'download',
      label: 'Download resume',
      hint: 'Save Daniel’s resume PDF',
      keywords: ['cv', 'pdf', 'download'],
      run: () => {
        response = 'Downloading Daniel’s resume PDF.';
        downloadResume();
      }
    },
    {
      id: 'theme',
      label: 'Toggle theme',
      hint: 'Switch between dark and light modes',
      keywords: ['dark', 'light', 'mode', 'appearance'],
      run: () => {
        theme.toggle();
        response = 'Theme preference updated and saved in this browser.';
      }
    },
    {
      id: 'about',
      label: 'About',
      hint: 'Read Daniel’s background and service range',
      keywords: ['bio', 'background', 'profile'],
      run: () => scrollToSection('about')
    },
    {
      id: 'clear',
      label: 'Clear',
      hint: 'Clear command history',
      keywords: ['reset', 'terminal', 'history'],
      run: clearTerminal
    },
    ...projects.map((project) => ({
      id: `project-${project.slug}`,
      label: `Open ${project.title}`,
      hint: `${project.category} case study: ${project.status}`,
      keywords: [project.title, project.category, ...project.technologies],
      run: () => {
        closePalette();
        return goto(`/projects/${project.slug}`);
      }
    }))
  ] satisfies CommandItem[];

  $: filteredCommands = commands.filter((item) => {
    const haystack = `${item.label} ${item.hint} ${item.keywords.join(' ')}`.toLowerCase();
    return haystack.includes(query.toLowerCase().trim());
  });

  $: if (query) {
    selectedIndex = 0;
  }

  $: if ($commandPaletteOpen) {
    tick().then(() => input?.focus());
  }

  async function execute(command: CommandItem) {
    addHistory(command.label);
    response = `Running: ${command.label}`;
    await command.run();
  }

  function handleInputKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, filteredCommands.length - 1);
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, 0);
    }

    if (event.key === 'Home') {
      event.preventDefault();
      selectedIndex = 0;
    }

    if (event.key === 'End') {
      event.preventDefault();
      selectedIndex = Math.max(filteredCommands.length - 1, 0);
    }

    if (event.key === 'Enter' && filteredCommands[selectedIndex]) {
      event.preventDefault();
      execute(filteredCommands[selectedIndex]);
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      closePalette();
    }
  }

  onMount(() => {
    try {
      const saved = window.localStorage.getItem('daniel-command-history');
      commandHistory = saved ? JSON.parse(saved) : [];
    } catch {
      commandHistory = [];
    }

    function handleGlobalKeydown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        commandPaletteOpen.toggle();
      }
    }

    window.addEventListener('keydown', handleGlobalKeydown);
    return () => window.removeEventListener('keydown', handleGlobalKeydown);
  });
</script>

{#if $commandPaletteOpen}
  <div
    class="fixed inset-0 z-[100] grid place-items-start bg-black/70 px-4 pt-20 backdrop-blur-xl sm:place-items-center sm:pt-0"
    transition:fade={{ duration: 160 }}
    role="presentation"
    onclick={(event) => event.currentTarget === event.target && closePalette()}
  >
    <div
      class="glass w-full max-w-3xl overflow-hidden rounded-lg shadow-2xl"
      role="dialog"
      aria-modal="true"
      aria-label="Developer command palette"
      transition:scale={{ duration: 180, start: 0.97 }}
    >
      <div class="border-b border-line/15 p-4">
        <div class="flex items-center gap-3 rounded-lg border border-line/15 bg-surface/55 px-4">
          <Search class="size-4 text-electric" aria-hidden="true" />
          <input
            bind:this={input}
            bind:value={query}
            class="h-14 min-w-0 flex-1 bg-transparent font-mono text-sm text-ink outline-none placeholder:text-soft/70"
            placeholder="Search commands or type a project name..."
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            onkeydown={handleInputKeydown}
          />
          <kbd class="hidden rounded-md border border-line/20 px-2 py-1 font-mono text-[0.68rem] text-soft sm:inline">
            esc
          </kbd>
        </div>
      </div>

      <div class="grid max-h-[66vh] overflow-hidden md:grid-cols-[1.1fr_0.9fr]">
        <div class="max-h-[66vh] overflow-y-auto p-3">
          {#if filteredCommands.length}
            <ul id="command-list" role="listbox" aria-label="Available commands" class="grid gap-2">
              {#each filteredCommands as item, index}
                <li>
                  <button
                    class={`flex w-full items-center gap-3 rounded-lg border px-3 py-3 text-left transition ${
                      selectedIndex === index
                        ? 'border-neon/55 bg-neon/10 text-ink'
                        : 'border-transparent text-soft hover:border-electric/30 hover:bg-electric/10 hover:text-ink'
                    }`}
                    type="button"
                    role="option"
                    aria-selected={selectedIndex === index}
                    onmouseenter={() => (selectedIndex = index)}
                    onclick={() => execute(item)}
                  >
                    <span class="grid size-9 shrink-0 place-items-center rounded-lg border border-line/15 bg-elevated/45 text-electric">
                      {#if item.id === 'download'}
                        <Download class="size-4" aria-hidden="true" />
                      {:else if item.id === 'theme'}
                        <MoonStar class="size-4" aria-hidden="true" />
                      {:else if item.id.startsWith('project-')}
                        <ExternalLink class="size-4" aria-hidden="true" />
                      {:else if item.id === 'clear'}
                        <Terminal class="size-4" aria-hidden="true" />
                      {:else}
                        <Command class="size-4" aria-hidden="true" />
                      {/if}
                    </span>
                    <span class="min-w-0 flex-1">
                      <span class="block truncate text-sm font-bold">{item.label}</span>
                      <span class="block truncate text-xs text-soft">{item.hint}</span>
                    </span>
                  </button>
                </li>
              {/each}
            </ul>
          {:else}
            <div class="rounded-lg border border-line/15 bg-elevated/30 p-6 text-center text-sm text-soft">
              No command found. Try "projects", "contact", or "resume".
            </div>
          {/if}
        </div>

        <aside class="border-t border-line/15 bg-surface/42 p-4 md:border-l md:border-t-0">
          <div class="mb-4 flex items-center gap-2 text-neon">
            <Sparkles class="size-4" aria-hidden="true" />
            <p class="font-mono text-xs uppercase tracking-[0.22em]">Terminal Response</p>
          </div>
          <div class="rounded-lg border border-neon/20 bg-black/35 p-4 font-mono text-xs leading-6 text-soft">
            <p><span class="text-electric">daniel.dev</span> response:</p>
            <p class="mt-2 text-neon">{response}</p>
          </div>

          <div class="mt-5">
            <p class="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-soft">History</p>
            {#if commandHistory.length}
              <div class="grid gap-2">
                {#each commandHistory as item (item)}
                  <button
                    class="truncate rounded-md border border-line/15 bg-elevated/35 px-3 py-2 text-left font-mono text-xs text-soft transition hover:border-electric/35 hover:text-ink"
                    type="button"
                    onclick={() => (query = item)}
                  >
                    {item}
                  </button>
                {/each}
              </div>
            {:else}
              <p class="text-sm text-soft/80">No commands yet.</p>
            {/if}
          </div>
        </aside>
      </div>

      <div
        class="flex flex-wrap items-center justify-between gap-3 border-t border-line/15 px-4 py-3 font-mono text-[0.68rem] text-soft"
        transition:fly={{ y: 4, duration: 180 }}
      >
        <span>Arrow keys navigate</span>
        <span>Enter runs command</span>
        <span>Ctrl K toggles palette</span>
      </div>
    </div>
  </div>
{/if}

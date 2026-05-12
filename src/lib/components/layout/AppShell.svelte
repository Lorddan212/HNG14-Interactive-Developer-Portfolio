<script lang="ts">
  import { onMount } from 'svelte';
  import AnimatedBackground from '$components/effects/AnimatedBackground.svelte';
  import CursorGlow from '$components/effects/CursorGlow.svelte';
  import Header from '$components/layout/Header.svelte';
  import Footer from '$components/layout/Footer.svelte';
  import CommandPalette from '$components/ui/CommandPalette.svelte';
  import { theme } from '$stores/theme';

  onMount(() => {
    theme.init();
  });
</script>

<a class="skip-link" href="#main">Skip to content</a>
<AnimatedBackground />
<CursorGlow />
<div class="grain"></div>
<Header />
<main id="main" class="relative min-h-screen pt-16">
  <slot />
</main>
<Footer />
<CommandPalette />

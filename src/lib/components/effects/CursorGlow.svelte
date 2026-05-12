<script lang="ts">
  import { onMount } from 'svelte';

  let x = -200;
  let y = -200;
  let visible = false;

  onMount(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || window.matchMedia('(pointer: coarse)').matches) return;

    function handlePointerMove(event: PointerEvent) {
      x = event.clientX;
      y = event.clientY;
      visible = true;
    }

    function handlePointerLeave() {
      visible = false;
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  });
</script>

<div
  class="pointer-events-none fixed z-[80] size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/14 blur-3xl transition-opacity duration-300"
  style={`left:${x}px; top:${y}px; opacity:${visible ? 1 : 0};`}
  aria-hidden="true"
></div>

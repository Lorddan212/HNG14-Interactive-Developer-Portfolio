<script lang="ts">
  const nodes = Array.from({ length: 22 }, (_, index) => ({
    id: index,
    left: (index * 37) % 100,
    top: (index * 19) % 100,
    delay: (index % 8) * 0.4,
    size: 3 + (index % 4)
  }));
</script>

<div class="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
  <div class="absolute inset-0 bg-mesh"></div>
  <div class="absolute inset-0 opacity-45">
    {#each nodes as node}
      <span
        class="particle absolute rounded-full bg-electric"
        style={`left:${node.left}%; top:${node.top}%; width:${node.size}px; height:${node.size}px; animation-delay:${node.delay}s;`}
      ></span>
    {/each}
  </div>
  <div class="circuit absolute left-1/2 top-0 h-full w-px bg-electric/20"></div>
  <div class="absolute -left-24 top-1/4 size-72 rounded-full bg-electric/10 blur-3xl"></div>
  <div class="absolute -right-28 top-24 size-80 rounded-full bg-violet/12 blur-3xl"></div>
  <div class="absolute bottom-0 left-1/3 size-72 rounded-full bg-neon/10 blur-3xl"></div>
</div>

<style>
  .particle {
    box-shadow: 0 0 22px currentColor;
    animation: drift 9s ease-in-out infinite;
  }

  .circuit {
    mask-image: linear-gradient(transparent, black 15%, black 85%, transparent);
    animation: scan 5s linear infinite;
  }

  @keyframes drift {
    0%,
    100% {
      transform: translate3d(0, 0, 0);
      opacity: 0.25;
    }
    50% {
      transform: translate3d(24px, -34px, 0);
      opacity: 0.8;
    }
  }

  @keyframes scan {
    0% {
      transform: translateX(-28vw);
      opacity: 0;
    }
    18%,
    72% {
      opacity: 0.9;
    }
    100% {
      transform: translateX(28vw);
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .particle,
    .circuit {
      animation: none;
    }
  }
</style>

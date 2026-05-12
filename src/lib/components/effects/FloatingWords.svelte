<script lang="ts">
  import { floatingWords } from '$utils/constants';
</script>

<div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
  {#each floatingWords as word, index}
    <span
      class="word absolute rounded-md border border-line/15 bg-elevated/28 px-3 py-1 font-mono text-[0.68rem] text-soft backdrop-blur"
      style={`left:${8 + ((index * 17) % 78)}%; top:${12 + ((index * 23) % 70)}%; animation-delay:${index * 0.35}s;`}
    >
      {word}
    </span>
  {/each}
</div>

<style>
  .word {
    animation: floatWord 8s ease-in-out infinite;
  }

  @keyframes floatWord {
    0%,
    100% {
      transform: translate3d(0, 0, 0);
      opacity: 0.4;
    }
    50% {
      transform: translate3d(0, -18px, 0);
      opacity: 0.9;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .word {
      animation: none;
    }
  }
  @media (max-width: 768px) {
    .word:nth-child(n + 6) {
      display: none;
    }
  }
</style>

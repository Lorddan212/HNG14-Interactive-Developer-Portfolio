<script lang="ts">
  export let href: string | undefined = undefined;
  export let variant: 'primary' | 'secondary' | 'ghost' | 'terminal' = 'primary';
  export let size: 'sm' | 'md' | 'lg' = 'md';
  export let type: 'button' | 'submit' | 'reset' = 'button';
  export let target: string | undefined = undefined;
  export let download: string | boolean | undefined = undefined;
  export let disabled = false;
  export let ariaLabel: string | undefined = undefined;
  export let className = '';

  const variants = {
    primary:
      'border-electric/60 bg-electric/18 text-ink shadow-glow hover:border-neon/80 hover:bg-neon/16',
    secondary:
      'border-gold/45 bg-gold/10 text-ink shadow-gold hover:border-gold/80 hover:bg-gold/16',
    ghost:
      'border-line/20 bg-elevated/30 text-soft hover:border-electric/45 hover:bg-electric/10 hover:text-ink',
    terminal:
      'border-neon/40 bg-neon/10 font-mono text-neon hover:border-neon/80 hover:bg-neon/16'
  };

  const sizes = {
    sm: 'min-h-9 px-3 text-xs',
    md: 'min-h-11 px-4 text-sm',
    lg: 'min-h-12 px-5 text-sm'
  };

  $: classes = `inline-flex items-center justify-center gap-2 rounded-lg border font-semibold tracking-normal transition duration-200 ease-out ${sizes[size]} ${variants[variant]} ${className}`;
</script>

{#if href}
  <a
    class={classes}
    href={href}
    target={target}
    rel={target === '_blank' ? 'noopener noreferrer' : undefined}
    download={download}
    aria-label={ariaLabel}
  >
    <slot />
  </a>
{:else}
  <button class={classes} {type} {disabled} aria-label={ariaLabel}>
    <slot />
  </button>
{/if}

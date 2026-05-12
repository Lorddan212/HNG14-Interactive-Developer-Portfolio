<script lang="ts">
  export let className = '';
</script>

<div class={`glass rounded-lg ${className}`}>
  <slot />
</div>

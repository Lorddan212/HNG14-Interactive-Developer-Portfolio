<script lang="ts">
  export let className = '';
</script>

<div class={`glass card-hover rounded-lg ${className}`}>
  <slot />
</div>

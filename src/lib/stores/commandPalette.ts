import { writable } from 'svelte/store';

function createCommandPaletteStore() {
  const { subscribe, set, update } = writable(false);

  return {
    subscribe,
    open: () => set(true),
    close: () => set(false),
    toggle: () => update((open) => !open)
  };
}

export const commandPaletteOpen = createCommandPaletteStore();

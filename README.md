# Daniel Odion Jegbefumhen Interactive Portfolio

Premium SvelteKit portfolio for **Daniel Odion Jegbefumhen**, a Frontend Web Developer with UI implementation, Electrical/Electronics Engineering Technology, and general printing services experience.

Motto: **From Pixels to Power to Print — Premium Solutions, End-to-End.**

## Features

- Cinematic hero with generated 3D-inspired developer visual, animated background, cursor glow, floating technology words, counters, and CTAs.
- Typed dynamic project showcase with category filters, animated cards, modal previews, static case-study routes, scope details, and GitHub links.
- Interactive Ctrl+K command palette / terminal with searchable commands, keyboard navigation, command history, theme toggling, section navigation, project routing, resume download, and clear command.
- Skills section with category tabs, progress indicators, and orbit-style visual layout.
- Professional about section, animated experience timeline, and validated contact form.
- Dark/light theme support with localStorage persistence.
- Reduced-motion support, semantic sections, keyboard-friendly controls, visible focus states, and accessible form errors.

## Tech Stack

- SvelteKit + TypeScript
- Vite
- Tailwind CSS
- Motion One (`motion`) for scroll reveal animation actions
- Native Svelte transitions for modal, command palette, mobile nav, and card transitions
- Static adapter for portable deployment

## Setup

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

Production build:

```bash
npm run check
npm run build
npm run preview
```

## Folder Structure

```text
src/
  lib/
    components/
      layout/      App shell, header, footer, mobile nav
      sections/    Hero, About, Projects, Skills, Timeline, Contact
      ui/          Button, Modal, ThemeToggle, CommandPalette, TerminalPanel
      effects/     AnimatedBackground, CursorGlow, FloatingWords
    data/          Projects, skills, timeline, socials
    stores/        Theme and command palette stores
    types/         Project, skill, and timeline interfaces
    utils/         Animation actions, validation, constants
  routes/
    +page.svelte
    projects/
      +page.svelte
      [slug]/+page.svelte
```

## Architecture

The homepage is composed from focused Svelte sections. Project, skill, timeline, and social content is data-driven so the UI can scale without editing markup-heavy sections. Reusable primitives handle buttons, modals, terminal panels, project visuals, and section headings. Svelte stores isolate global theme and command palette state.

Static generation is enabled at the layout level. Dynamic project routes provide `entries()` so every project detail page is prerendered.

## Animation Decisions

- Motion One powers reusable `reveal` and `revealChildren` actions for scroll-triggered opacity/transform animation.
- Native Svelte transitions handle UI state changes where component lifecycle matters: modal, palette, and mobile navigation.
- Expensive visual effects are CSS transform/opacity based.
- `prefers-reduced-motion` is respected globally and inside JS animation helpers.

## Performance Optimizations

- Static output via `@sveltejs/adapter-static`.
- Typed data imported at build time; no client API dependency.
- Generated hero asset is loaded from `static/images/hero-developer-core.png`.
- Heavy visual treatment uses CSS gradients, transforms, and opacity instead of layout-thrashing animation.
- Event listeners in cursor glow, terminal, and command palette are cleaned up on destroy.
- Project detail routes are code-split by SvelteKit.

## Accessibility

- Skip navigation link.
- Semantic section structure and descriptive headings.
- Keyboard accessible command palette with Arrow keys, Enter, Escape, and Ctrl/Cmd+K.
- Visible focus states through global `:focus-visible`.
- Accessible form labels, `aria-invalid`, `aria-describedby`, and live feedback.
- External links use `rel="noopener noreferrer"`.
- Motion is reduced for users who request reduced motion.

## Security and Stability

- Contact input is sanitized before validation and mailto generation.
- No unsafe HTML injection is used.
- No secrets, tokens, or API keys are included.
- Download/contact actions are client-side only.
- Project previews route to internal case-study pages instead of fake external demo URLs.

## Deployment

The project builds to static files in `build/`.

### Vercel

- Framework preset: SvelteKit
- Build command: `npm run build`
- Output directory: `build`

### Netlify

- Build command: `npm run build`
- Publish directory: `build`

### Cloudflare Pages

- Framework preset: SvelteKit or None
- Build command: `npm run build`
- Build output directory: `build`

## Trade-offs

- Project screenshots are represented by animated, code-native interface previews so the portfolio works without external assets.
- The resume file is intentionally lightweight and should be replaced with Daniel’s final PDF before public deployment.
- The contact form validates and prepares a mailto fallback instead of sending through a backend, avoiding secrets in a static portfolio.

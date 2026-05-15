<script lang="ts">
  import { ArrowLeft, ArrowUpRight, GitBranch } from 'lucide-svelte';
  import type { PageData } from './$types';
  import Button from '$components/ui/Button.svelte';
  import ProjectVisual from '$components/ui/ProjectVisual.svelte';

  export let data: PageData;

  const { project } = data;
  const contactHref = '/#contact';
</script>

<svelte:head>
  <title>{project.title} | Daniel Odion Jegbefumhen</title>
  <meta name="description" content={project.description} />
</svelte:head>

<section class="section-pad">
  <div class="section-shell">
    <Button href="/projects" variant="ghost" size="sm">
      <ArrowLeft class="size-4" aria-hidden="true" />
      Projects
    </Button>

    <div class="mt-8 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start">
      <ProjectVisual {project} />

      <article class="glass card-hover rounded-lg p-5 sm:p-7">
        <p class="font-mono text-xs uppercase tracking-[0.2em] text-neon">{project.category}</p>
        <h1 class="mt-3 text-balance text-4xl font-black leading-tight text-ink sm:text-5xl">
          {project.title}
        </h1>
        <p class="mt-5 text-lg leading-9 text-soft">{project.longDescription}</p>

        <div class="mt-8 grid gap-3 sm:grid-cols-2">
          <div class="card-hover rounded-lg border border-line/15 bg-elevated/35 p-4">
            <p class="font-mono text-xs uppercase tracking-[0.18em] text-neon">Role</p>
            <p class="mt-2 font-bold text-ink">{project.role}</p>
          </div>
          <div class="card-hover rounded-lg border border-line/15 bg-elevated/35 p-4">
            <p class="font-mono text-xs uppercase tracking-[0.18em] text-neon">Status</p>
            <p class="mt-2 font-bold text-ink">{project.status}</p>
          </div>
        </div>

        <div class="mt-8 grid gap-3 sm:grid-cols-2">
          {#each project.metrics.slice(0, 2) as metric}
            <div class="card-hover rounded-lg border border-line/15 bg-surface/45 p-4">
              <p class="text-xs text-soft">{metric.label}</p>
              <p class="mt-1 text-lg font-black text-ink">{metric.value}</p>
            </div>
          {/each}
        </div>

        <div class="mt-8 grid gap-4">
          <section class="card-hover rounded-lg border border-line/15 bg-surface/35 p-4">
            <h2 class="text-lg font-black text-ink">Challenge</h2>
            <p class="mt-2 leading-7 text-soft">{project.challenge}</p>
          </section>
          <section class="card-hover rounded-lg border border-line/15 bg-surface/35 p-4">
            <h2 class="text-lg font-black text-ink">Approach</h2>
            <p class="mt-2 leading-7 text-soft">{project.approach}</p>
          </section>
          <section class="card-hover rounded-lg border border-line/15 bg-surface/35 p-4">
            <h2 class="text-lg font-black text-ink">Outcome</h2>
            <p class="mt-2 leading-7 text-soft">{project.outcome}</p>
          </section>
        </div>

        <div class="mt-8">
          <h2 class="text-sm font-bold uppercase tracking-[0.2em] text-soft">Scope handled</h2>
          <ul class="mt-3 grid gap-2">
            {#each project.scope as item}
              <li class="rounded-md border border-line/15 bg-elevated/40 px-3 py-2 text-sm text-soft">
                {item}
              </li>
            {/each}
          </ul>
        </div>

        <div class="mt-8">
          <h2 class="text-sm font-bold uppercase tracking-[0.2em] text-soft">Technology</h2>
          <div class="mt-3 flex flex-wrap gap-2">
            {#each project.technologies as tech}
              <span class="rounded-md border border-line/15 bg-elevated/40 px-2 py-1 font-mono text-xs text-soft">
                {tech}
              </span>
            {/each}
          </div>
        </div>

        <div class="mt-8 flex flex-wrap gap-3">
          {#if project.liveUrl.startsWith('http')}
            <Button href={project.liveUrl} target="_blank" variant="secondary">
              Visit Live Site
              <ArrowUpRight class="size-4" aria-hidden="true" />
            </Button>
          {/if}
          <Button href={contactHref} variant="primary">
            Discuss Similar Work
            <ArrowUpRight class="size-4" aria-hidden="true" />
          </Button>
          <Button href={project.githubUrl} target="_blank" variant="ghost">
            <GitBranch class="size-4" aria-hidden="true" />
            GitHub Repo
          </Button>
        </div>
      </article>
    </div>
  </div>
</section>

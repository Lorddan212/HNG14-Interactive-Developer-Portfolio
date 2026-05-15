<script lang="ts">
  import { flip } from 'svelte/animate';
  import { fly } from 'svelte/transition';
  import { ArrowUpRight, GitBranch, X } from 'lucide-svelte';
  import Button from '$components/ui/Button.svelte';
  import Modal from '$components/ui/Modal.svelte';
  import ProjectVisual from '$components/ui/ProjectVisual.svelte';
  import { projectCategories, projects } from '$data/projects';
  import type { Project } from '$types/project';
  import { reveal, revealChildren } from '$utils/animations';

  let selectedCategory: string = 'All';
  let selectedProject: Project | null = null;

  $: filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);
</script>

<section id="projects" class="section-pad scroll-mt-24" aria-labelledby="projects-title">
  <div class="section-shell">
    <div class="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(18rem,0.46fr)] lg:items-end">
      <div class="max-w-4xl" use:reveal>
        <p class="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-neon">Selected work</p>
        <h2 id="projects-title" class="text-balance text-3xl font-black leading-tight text-ink sm:text-4xl lg:text-5xl">
          Selected projects
        </h2>
        <p class="mt-4 max-w-2xl text-base leading-8 text-soft sm:text-lg">
          Real builds and case studies across business websites, dashboards, tools, service brands,
          and interactive frontend applications.
        </p>
      </div>

      <div class="glass card-hover rounded-lg p-4" use:reveal={{ delay: 0.08 }}>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <p class="font-mono text-xs uppercase tracking-[0.18em] text-soft">Projects</p>
            <p class="mt-1 text-3xl font-black text-ink">{projects.length}</p>
          </div>
          <div>
            <p class="font-mono text-xs uppercase tracking-[0.18em] text-soft">Categories</p>
            <p class="mt-1 text-3xl font-black text-ink">{projectCategories.length - 1}</p>
          </div>
        </div>
        <p class="mt-3 text-sm leading-6 text-soft">
          Use the filters below to scan live projects, service websites, dashboards, and app builds.
        </p>
      </div>
    </div>

    <div class="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects" use:revealChildren>
      {#each projectCategories as category}
        <button
          class={`rounded-lg border px-4 py-2 text-sm font-bold transition ${
            selectedCategory === category
              ? 'border-neon/60 bg-neon/12 text-ink'
              : 'border-line/15 bg-elevated/30 text-soft hover:border-electric/40 hover:text-ink'
          }`}
          type="button"
          role="tab"
          aria-selected={selectedCategory === category}
          onclick={() => (selectedCategory = category)}
        >
          {category}
        </button>
      {/each}
    </div>

    <div class="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3" use:revealChildren>
      {#each filteredProjects as project (project.slug)}
        <article
          class="glass card-hover group grid overflow-hidden rounded-lg"
          animate:flip={{ duration: 260 }}
          in:fly={{ y: 16, duration: 220 }}
        >
          <ProjectVisual {project} dense showOverlayDetails={false} />
          <div class="grid gap-4 p-5">
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="font-mono text-xs uppercase tracking-[0.18em] text-neon">{project.category}</p>
                <h3 class="mt-2 text-xl font-black text-ink">{project.title}</h3>
              </div>
              {#if project.featured}
                <span class="rounded-md border border-gold/35 bg-gold/10 px-2 py-1 font-mono text-[0.66rem] text-gold">
                  Featured
                </span>
              {/if}
            </div>

            <p class="text-sm leading-7 text-soft">{project.description}</p>

            <div class="grid grid-cols-3 gap-2">
              {#each project.metrics as metric}
                <div class="card-hover min-w-0 rounded-lg border border-line/15 bg-surface/35 p-3">
                  <p class="truncate text-[0.68rem] text-soft">{metric.label}</p>
                  <p class="mt-1 truncate text-sm font-black text-ink">{metric.value}</p>
                </div>
              {/each}
            </div>

            <div class="flex flex-wrap gap-2">
              {#each project.technologies.slice(0, 4) as tech}
                <span class="rounded-md border border-line/15 bg-surface/45 px-2 py-1 font-mono text-[0.66rem] text-soft">
                  {tech}
                </span>
              {/each}
            </div>

            <div class="mt-1 flex flex-wrap gap-2">
              <Button variant="ghost" size="sm" href={`/projects/${project.slug}`}>
                Detail
                <ArrowUpRight class="size-4" aria-hidden="true" />
              </Button>
              <button
                class="inline-flex min-h-9 items-center justify-center gap-2 rounded-lg border border-electric/30 bg-electric/10 px-3 text-sm font-semibold text-ink transition hover:border-neon/55 hover:bg-neon/12"
                type="button"
                onclick={() => (selectedProject = project)}
              >
                Preview
              </button>
            </div>
          </div>
        </article>
      {/each}
    </div>

    {#if filteredProjects.length === 0}
      <div class="card-hover mt-8 rounded-lg border border-line/15 bg-elevated/35 p-8 text-center text-soft">
        No projects match this category yet.
      </div>
    {/if}
  </div>
</section>

<Modal open={Boolean(selectedProject)} title={selectedProject?.title ?? 'Project'} onClose={() => (selectedProject = null)}>
  {#if selectedProject}
    <div class="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      <ProjectVisual
        project={selectedProject}
        imageFit="contain"
        overlayMetricLimit={2}
        heightOverride="card-hover min-h-[320px] sm:min-h-[380px] lg:min-h-[520px]"
      />
      <div>
        <div class="flex items-center justify-between gap-4">
          <p class="font-mono text-xs uppercase tracking-[0.2em] text-neon">{selectedProject.category}</p>
          <button
            class="inline-flex items-center gap-2 rounded-lg border border-line/15 px-3 py-2 text-xs font-semibold text-soft transition hover:border-electric/35 hover:text-ink"
            type="button"
            onclick={() => (selectedProject = null)}
          >
            <X class="size-3" aria-hidden="true" />
            Close
          </button>
        </div>
        <h3 class="mt-3 text-3xl font-black text-ink">{selectedProject.title}</h3>
        <p class="mt-4 leading-8 text-soft">{selectedProject.longDescription}</p>

        <div class="mt-6 grid gap-3 sm:grid-cols-2">
          <div class="card-hover rounded-lg border border-line/15 bg-elevated/35 p-4">
            <p class="font-mono text-xs uppercase tracking-[0.18em] text-neon">Role</p>
            <p class="mt-2 font-bold text-ink">{selectedProject.role}</p>
          </div>
          <div class="card-hover rounded-lg border border-line/15 bg-elevated/35 p-4">
            <p class="font-mono text-xs uppercase tracking-[0.18em] text-neon">Status</p>
            <p class="mt-2 font-bold text-ink">{selectedProject.status}</p>
          </div>
        </div>

        <div class="mt-6 grid gap-3 sm:grid-cols-3">
          {#each selectedProject.metrics as metric}
            <div class="card-hover rounded-lg border border-line/15 bg-elevated/35 p-4">
              <p class="text-xs text-soft">{metric.label}</p>
              <p class="mt-1 font-bold text-ink">{metric.value}</p>
            </div>
          {/each}
        </div>

        <div class="mt-6 grid gap-4">
          <div class="card-hover rounded-lg border border-line/15 bg-surface/35 p-4">
            <h4 class="font-bold text-ink">Challenge</h4>
            <p class="mt-2 text-sm leading-7 text-soft">{selectedProject.challenge}</p>
          </div>
          <div class="card-hover rounded-lg border border-line/15 bg-surface/35 p-4">
            <h4 class="font-bold text-ink">Approach</h4>
            <p class="mt-2 text-sm leading-7 text-soft">{selectedProject.approach}</p>
          </div>
          <div class="card-hover rounded-lg border border-line/15 bg-surface/35 p-4">
            <h4 class="font-bold text-ink">Outcome</h4>
            <p class="mt-2 text-sm leading-7 text-soft">{selectedProject.outcome}</p>
          </div>
        </div>

        <div class="mt-6">
          <h4 class="font-bold text-ink">Scope handled</h4>
          <ul class="mt-3 grid gap-2">
            {#each selectedProject.scope as item}
              <li class="rounded-md border border-line/15 bg-elevated/30 px-3 py-2 text-sm text-soft">
                {item}
              </li>
            {/each}
          </ul>
        </div>

        <div class="mt-6 flex flex-wrap gap-2">
          {#each selectedProject.technologies as tech}
            <span class="rounded-md border border-line/15 bg-surface/45 px-2 py-1 font-mono text-xs text-soft">
              {tech}
            </span>
          {/each}
        </div>

        <div class="mt-8 flex flex-wrap gap-3">
          <Button
            href={selectedProject.liveUrl}
            target={selectedProject.liveUrl.startsWith('http') ? '_blank' : undefined}
            variant="primary"
          >
            {selectedProject.liveUrl.startsWith('http') ? 'Visit Live Site' : 'View Case Study'}
            <ArrowUpRight class="size-4" aria-hidden="true" />
          </Button>
          <Button href={selectedProject.githubUrl} target="_blank" variant="ghost">
            <GitBranch class="size-4" aria-hidden="true" />
            GitHub
          </Button>
        </div>
      </div>
    </div>
  {/if}
</Modal>

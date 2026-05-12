<script lang="ts">
  import { ArrowLeft, ArrowUpRight, GitBranch } from 'lucide-svelte';
  import Button from '$components/ui/Button.svelte';
  import ProjectVisual from '$components/ui/ProjectVisual.svelte';
  import SectionHeading from '$components/ui/SectionHeading.svelte';
  import { projects } from '$data/projects';
</script>

<svelte:head>
  <title>Projects | Daniel Odion Jegbefumhen</title>
  <meta
    name="description"
    content="Frontend project archive for Daniel Odion Jegbefumhen, featuring business websites, publishing interfaces, dashboards, and admin UI case studies."
  />
</svelte:head>

<section class="section-pad">
  <div class="section-shell">
    <Button href="/#projects" variant="ghost" size="sm">
      <ArrowLeft class="size-4" aria-hidden="true" />
      Back home
    </Button>

    <div class="mt-8">
      <SectionHeading
        eyebrow="Project archive"
        title="Practical frontend work with clear scope."
        description="A deeper archive of Daniel’s selected builds and case studies, including role, scope, challenge, approach, and outcome for each project."
      />
    </div>

    <div class="mt-10 grid gap-6 md:grid-cols-2">
      {#each projects as project}
        <article class="glass overflow-hidden rounded-lg">
          <ProjectVisual {project} />
          <div class="p-5">
            <p class="font-mono text-xs uppercase tracking-[0.18em] text-neon">{project.category}</p>
            <h2 class="mt-2 text-2xl font-black text-ink">{project.title}</h2>
            <p class="mt-3 leading-7 text-soft">{project.longDescription}</p>
            <div class="mt-4 grid gap-3 sm:grid-cols-2">
              <div class="rounded-lg border border-line/15 bg-surface/35 p-3">
                <p class="text-xs text-soft">Role</p>
                <p class="mt-1 font-bold text-ink">{project.role}</p>
              </div>
              <div class="rounded-lg border border-line/15 bg-surface/35 p-3">
                <p class="text-xs text-soft">Status</p>
                <p class="mt-1 font-bold text-ink">{project.status}</p>
              </div>
            </div>
            <ul class="mt-4 grid gap-2">
              {#each project.scope.slice(0, 3) as item}
                <li class="rounded-md border border-line/15 bg-elevated/30 px-3 py-2 text-sm text-soft">
                  {item}
                </li>
              {/each}
            </ul>
            <div class="mt-5 flex flex-wrap gap-2">
              {#each project.technologies as tech}
                <span class="rounded-md border border-line/15 bg-surface/45 px-2 py-1 font-mono text-xs text-soft">
                  {tech}
                </span>
              {/each}
            </div>
            <div class="mt-6 flex flex-wrap gap-3">
              <Button href={`/projects/${project.slug}`} variant="primary">
                Read Detail
                <ArrowUpRight class="size-4" aria-hidden="true" />
              </Button>
              <Button href={project.githubUrl} target="_blank" variant="ghost">
                <GitBranch class="size-4" aria-hidden="true" />
                Repo
              </Button>
            </div>
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

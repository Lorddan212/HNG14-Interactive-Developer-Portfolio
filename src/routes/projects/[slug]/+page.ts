import { error } from '@sveltejs/kit';
import { getProjectBySlug, projects } from '$data/projects';

export const prerender = true;

export function entries() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function load({ params }) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    error(404, 'Project not found');
  }

  return {
    project
  };
}

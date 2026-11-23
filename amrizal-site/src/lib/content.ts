// Typed access to the content JSON files in src/data/.
// To add/edit content, edit those JSON files and rebuild — no database.
import projectsData from '../data/projects.json';
import postsData from '../data/posts.json';
import categoriesData from '../data/categories.json';
import tagsData from '../data/tags.json';
import certificatesData from '../data/certificates.json';
import experiencesData from '../data/experiences.json';
import educationsData from '../data/educations.json';
import skillsData from '../data/skills.json';
import profileData from '../data/profile.json';

export interface Project {
  slug: string; title_id: string; title_en: string | null;
  type: string; company_name: string | null; role: string | null; period: string | null;
  thumbnail: string | null; gallery: string[];
  demo_url: string | null; repo_url: string | null;
  technologies: string[]; members: { name: string; role?: string | null }[];
  short_description_id: string; short_description_en: string | null;
  full_description_id: string; full_description_en: string | null;
}
export interface Post {
  slug: string; title_id: string; title_en: string | null;
  category: string | null; tags: string[]; thumbnail: string | null;
  author: string; published_at: string;
  content_id: string; content_en: string | null;
}
export interface Term { slug: string; name_id: string; name_en: string }

export const projects = projectsData as Project[];            // ordered by sort_order
export const posts = postsData as Post[];                     // newest first
export const categories = categoriesData as Term[];
export const tags = tagsData as Term[];
export const certificates = certificatesData;
export const experiences = experiencesData;
export const educations = educationsData;
export const skills = skillsData;
export const profile = profileData;

export const categoryOf = (slug: string | null) => categories.find((c) => c.slug === slug);
export const tagOf = (slug: string) => tags.find((t) => t.slug === slug);

export function projectNeighbors(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const current = projects[i];
  return {
    previous: projects[i - 1] ?? null,
    next: projects[i + 1] ?? null,
    related: projects
      .filter((p) => p.slug !== slug && p.technologies.some((t) => current.technologies.includes(t)))
      .slice(0, 3),
  };
}

export function postNeighbors(slug: string) {
  const i = posts.findIndex((p) => p.slug === slug);
  const current = posts[i];
  return {
    // posts are sorted newest first: "previous" = older, "next" = newer
    previous: posts[i + 1] ?? null,
    next: posts[i - 1] ?? null,
    related: posts
      .filter((p) => p.slug !== slug && (p.category === current.category || p.tags.some((t) => current.tags.includes(t))))
      .slice(0, 3),
  };
}

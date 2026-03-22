type Project = {
  title: string;
  description: string;
  stack: string[];
  githubUrl: string;
};

const projects: Project[] = [
  {
    title: "HabitFlow",
    description:
      "A mobile app for building daily routines with gentle reminders and streak insights.",
    stack: ["Swift", "SwiftUI", "Core Data"],
    githubUrl: "https://github.com/example/habitflow",
  },
  {
    title: "Campus Maps",
    description:
      "Interactive indoor navigation prototype for university buildings with accessibility-first routing.",
    stack: ["React Native", "TypeScript", "Mapbox"],
    githubUrl: "https://github.com/example/campus-maps",
  },
  {
    title: "Design System Kit",
    description:
      "Reusable UI tokens, components, and documentation for consistent product surfaces.",
    stack: ["Figma", "Storybook", "CSS"],
    githubUrl: "https://github.com/example/design-system-kit",
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-background dark:border-zinc-800">
      <div
        className="flex aspect-[16/10] items-center justify-center bg-zinc-100 dark:bg-zinc-900"
        aria-hidden
      >
        <span className="text-sm font-medium text-zinc-400 dark:text-zinc-500">
          Screenshot
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {project.description}
          </p>
        </div>
        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech}>
              <span className="inline-block rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                {tech}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex text-sm font-medium text-foreground underline-offset-4 hover:underline"
          >
            View on GitHub
            <span className="sr-only"> ({project.title})</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-8 border-t border-zinc-200 px-6 py-24 sm:px-10 lg:px-16 dark:border-zinc-800"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="projects-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          Projects
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

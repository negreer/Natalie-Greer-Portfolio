const categories = [
  {
    title: "Languages",
    items: ["Swift", "TypeScript", "Python", "Kotlin"],
  },
  {
    title: "Frameworks & Tools",
    items: ["SwiftUI", "React Native", "Git", "Figma", "Xcode"],
  },
  {
    title: "Concepts",
    items: [
      "UI & UX design",
      "Mobile architecture",
      "REST APIs",
      "Accessibility",
    ],
  },
] as const;

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-8 border-t border-zinc-200 px-6 py-24 sm:px-10 lg:px-16 dark:border-zinc-800"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="skills-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          Skills
        </h2>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {categories.map((category) => (
            <div key={category.title}>
              <h3 className="text-sm font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
                {category.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

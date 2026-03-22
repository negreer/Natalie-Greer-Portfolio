export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-8 border-t border-zinc-200 px-6 py-24 sm:px-10 lg:px-16 dark:border-zinc-800"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-2xl">
        <h2
          id="about-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          About
        </h2>
        <p className="mt-6 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
          I am a computer science student with a focus on mobile development
          and product design. I work on products end to end—framing problems,
          shaping how they look and behave on small screens, and writing the
          code to ship them with care.
        </p>
      </div>
    </section>
  );
}

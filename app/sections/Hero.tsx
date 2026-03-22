export function Hero() {
  return (
    <header className="flex flex-1 flex-col justify-center px-6 py-24 sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto w-full max-w-2xl">
        <p className="text-sm font-medium tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
          Portfolio
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl sm:leading-tight">
          Natalie
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600 sm:text-xl dark:text-zinc-400">
          Product-minded developer focused on clear interfaces and reliable
          code.
        </p>
        <p className="mt-8 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
          I design and build web experiences that balance usability,
          performance, and craft. This site highlights selected work and how I
          approach problems from discovery through launch.
        </p>
        <div className="mt-10">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            View projects
          </a>
        </div>
      </div>
    </header>
  );
}

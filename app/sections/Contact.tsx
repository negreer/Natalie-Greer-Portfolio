const email = "natalie@example.com";
const linkedInUrl = "https://www.linkedin.com/in/yourprofile";
const githubUrl = "https://github.com/yourusername";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-8 border-t border-zinc-200 px-6 py-24 sm:px-10 lg:px-16 dark:border-zinc-800"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-xl text-center">
        <h2
          id="contact-heading"
          className="text-2xl font-semibold tracking-tight"
        >
          Contact
        </h2>
        <nav
          className="mt-10 flex flex-col items-center gap-5"
          aria-label="Contact links"
        >
          <a
            href={`mailto:${email}`}
            className="text-base text-zinc-600 underline-offset-4 transition-colors hover:text-foreground hover:underline dark:text-zinc-400"
          >
            {email}
          </a>
          <a
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base text-zinc-600 underline-offset-4 transition-colors hover:text-foreground hover:underline dark:text-zinc-400"
          >
            LinkedIn
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base text-zinc-600 underline-offset-4 transition-colors hover:text-foreground hover:underline dark:text-zinc-400"
          >
            GitHub
          </a>
        </nav>
      </div>
    </section>
  );
}

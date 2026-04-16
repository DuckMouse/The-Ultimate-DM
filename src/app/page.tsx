const stack = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "Prisma",
  "Postgres",
  "Docker Compose",
];

const phases = [
  "Stories normalized into a machine-parseable Markdown contract",
  "App scaffolded and ready for validation/indexing work",
  "Mini and terrain inventory planned as reusable relational data",
];

const nextSteps = [
  "Build story validation against the PREP content contract",
  "Index normalized stories and combat encounter rooms into Postgres",
  "Layer in mini, terrain, and assignment workflows after indexing is reliable",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10 sm:px-10 lg:px-12">
        <div className="rounded-[2rem] border border-border bg-surface px-6 py-8 shadow-sm sm:px-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Phase 2 Scaffold
          </p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.35fr_0.95fr]">
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-accent-strong sm:text-5xl">
                DM Story Library
              </h1>
              <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
                A story-first prep app for browsing normalized adventures,
                tracking printed minis, managing terrain, and eventually tying
                physical setup directly to combat encounter rooms.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-border bg-surface-strong p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Locked Stack
              </p>
              <ul className="mt-4 grid gap-2 text-sm text-foreground sm:grid-cols-2">
                {stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-surface px-3 py-2"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Current Readiness
            </p>
            <ul className="mt-5 space-y-4 text-sm leading-7 text-muted">
              {phases.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-border bg-background px-4 py-4"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[1.5rem] border border-border bg-surface p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Next Up
            </p>
            <ol className="mt-5 space-y-4 text-sm leading-7 text-muted">
              {nextSteps.map((item, index) => (
                <li
                  key={item}
                  className="rounded-2xl border border-border bg-background px-4 py-4"
                >
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    Step {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </article>
        </section>
      </section>
    </main>
  );
}

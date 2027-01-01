import { aboutParagraphs } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <span className="mb-4 block h-[2px] w-10 rounded-full bg-accent" aria-hidden="true" />
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-4xl">
            About
          </h2>
        </div>

        <div className="max-w-3xl border-l-2 border-accent pl-6 sm:pl-8">
          <div className="space-y-5 text-base leading-[1.75] text-ink-secondary sm:text-[1.0625rem]">
            {aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { awards, certifications, education, experience, interests, intro, journey, projects, site, skills, type Project } from "@/data/portfolio";

const external = { target: "_blank", rel: "noopener noreferrer" };
const container = "mx-auto max-w-6xl px-5 sm:px-8";

function Section({ id, title, wide, children }: { id: string; title: string; wide?: boolean; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`grid gap-5 py-9 sm:py-11 ${wide ? "" : "md:grid-cols-[10rem_1fr] md:gap-10"}`}
    >
      <h2 id={`${id}-title`} className="text-2xl font-bold tracking-tight text-accent">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-orange">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Tech({ items }: { items: string }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
      {items.split(", ").map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="card flex flex-col overflow-hidden">
      {project.image && (
        <div className="browser">
          <div className="browser-bar" aria-hidden="true">
            <i /> <i /> <i />
            <span>{project.live?.replace("https://", "").replace(/\/$/, "")}</span>
          </div>
          <Image
          src={project.image.src}
          alt={project.image.alt}
          width={960}
          height={600}
          sizes="(min-width: 768px) 470px, 100vw"
          className="aspect-[16/9] w-full object-cover object-top"
          />
        </div>
      )}
      {project.terminal && (
        <div className="browser">
          <div className="browser-bar" aria-hidden="true">
            <i /> <i /> <i />
            <span>Terminal</span>
          </div>
          <div className="terminal" role="group" aria-label="Example question and answer">
            <p>
              <span aria-hidden="true">$ </span>
              {project.terminal.command}
            </p>
            <p>{project.terminal.answer}</p>
            <p className="text-hero-orange">{project.terminal.source}</p>
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        {project.note && <p className="text-[0.95rem] text-muted">{project.note}</p>}
        <p className="mt-1.5">{project.text}</p>
        <Points items={project.points} />
        <Tech items={project.tech} />
        {(project.live || project.code) && (
          <p className="mt-auto flex gap-6 pt-4">
            {project.live && (
              <a href={project.live} {...external} className="link">
                Live site<span className="sr-only"> for {project.title}</span>
              </a>
            )}
            {project.code && (
              <a href={project.code} {...external} className="link">
                Code<span className="sr-only"> for {project.title}</span>
              </a>
            )}
          </p>
        )}
      </div>
    </li>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Nav />

      <header id="top" className="hero">
        <div className={`${container} flex flex-col gap-10 pt-10 pb-16 md:flex-row md:items-center md:justify-between sm:pt-14 sm:pb-24`}>
          <div className="max-w-xl">
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">{site.name}</h1>
            <p className="mt-3 text-xl font-semibold text-hero-orange sm:text-2xl">
              {site.role}
            </p>
            <p className="text-hero-muted">{site.location}</p>
            <p className="mt-3 text-lg text-pretty text-hero-text">{intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={site.resume} {...external} className="button">
                View resume
              </a>
              <a href={site.github} {...external} className="hero-link">
                GitHub
              </a>
              <a href={site.linkedin} {...external} className="hero-link">
                LinkedIn
              </a>
            </div>
          </div>
          <Image
            src={site.photo}
            alt="Muskan Gupta"
            width={320}
            height={368}
            quality={90}
            priority
            className="photo h-64 w-56 shrink-0 object-cover sm:h-92 sm:w-80"
          />
        </div>
      </header>

      <main id="main" tabIndex={-1} className={`${container} py-5 outline-none sm:py-8`}>
        <Section id="journey" title="From web to AI" wide>
          <ol className="journey">
            {journey.map(({ when, title, text }) => (
              <li key={title}>
                <p className="font-mono text-[0.85rem] text-muted">{when}</p>
                <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                <p className="mt-1">{text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="interests" title="AI interests">
          <dl className="space-y-3">
            {interests.map(({ title, text }) => (
              <div key={title} className="sm:grid sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt className="font-semibold">{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="projects" title="Projects" wide>
          <ul className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience">
          <div className="card p-5 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h3 className="text-xl font-semibold">{experience.role}</h3>
              <p className="text-[0.95rem] text-muted">{experience.period}</p>
            </div>
            <p className="text-muted">{experience.company}</p>
            <dl className="mt-5 grid gap-4 border-y border-line py-5 sm:grid-cols-3">
              {experience.results.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="text-[0.95rem] text-muted">{label}</dt>
                  <dd className="font-mono text-3xl font-semibold text-accent">{value}</dd>
                </div>
              ))}
            </dl>
            <Points items={experience.points} />
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-3">
            {skills.map(({ group, items }) => (
              <div key={group} className="sm:grid sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt className="font-semibold">{group}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <h3 className="font-semibold">{education.degree}</h3>
          <p className="text-muted">{education.detail}</p>
          <h3 className="mt-6 font-semibold">Certifications</h3>
          <ul className="mt-1 space-y-1">
            {certifications.map(({ title, issuer, href }) => (
              <li key={title}>
                {title}, <span className="text-muted">{issuer}</span>
                {href && (
                  <>
                    {" "}
                    <a href={href} {...external} className="link ml-1">
                      View<span className="sr-only"> {title} certificate</span>
                    </a>
                  </>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="awards" title="Awards">
          <ul className="space-y-1">
            {awards.map(({ title, detail }) => (
              <li key={title}>
                {title}, <span className="text-muted">{detail}</span>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer id="contact" className="hero">
        <div className={`${container} py-12`}>
          <h2 className="text-2xl font-bold tracking-tight text-white">Contact</h2>
          <p className="mt-3 text-hero-text">
            The easiest way to reach me is by email, at{" "}
            <a href={`mailto:${site.email}`} className="hero-link break-words">
              {site.email}
            </a>
            .
          </p>
          <p className="mt-8 text-[0.95rem] text-hero-muted">© {new Date().getFullYear()} {site.name}. Built with Next.js, TypeScript and Tailwind CSS.{" "}
            <a href={site.source} {...external} className="hero-link">
              View the code
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}

import Image from "next/image";
import type { ReactNode } from "react";
import { about, awards, certifications, education, experience, intro, nav, projects, site, skills, type Project } from "@/data/portfolio";

const external = { target: "_blank", rel: "noopener noreferrer" };
const container = "mx-auto max-w-5xl px-5 sm:px-8";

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
    <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-gold">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="card flex flex-col overflow-hidden">
      {project.image && (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={960}
          height={600}
          sizes="(min-width: 768px) 470px, 100vw"
          className="aspect-[16/9] w-full border-b border-line object-cover object-top"
        />
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        {project.note && <p className="text-[0.95rem] text-muted">{project.note}</p>}
        <p className="mt-1.5">{project.text}</p>
        <Points items={project.points} />
        <p className="mt-4 text-[0.95rem] text-muted">{project.tech}</p>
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

      <header id="top" className="hero">
        <div className={`${container} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-5`}>
          <a href="#top" className="py-2 font-semibold text-white">
            {site.name}
          </a>
          <nav aria-label="Main">
            <ul className="flex flex-wrap gap-x-4 text-[0.95rem] sm:gap-x-6">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="inline-block py-2 text-hero-muted hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          className={`${container} flex flex-col-reverse gap-8 pt-8 pb-14 sm:flex-row sm:items-center sm:justify-between sm:gap-12 sm:pt-12 sm:pb-20`}
        >
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{site.name}</h1>
            <p className="mt-2 text-xl text-hero-gold">
              {site.role}, {site.location}
            </p>
            <p className="mt-5 text-lg text-hero-text">{intro}</p>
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
            width={240}
            height={240}
            quality={90}
            priority
            className="photo size-32 shrink-0 object-cover sm:size-60"
          />
        </div>
      </header>

      <main id="main" tabIndex={-1} className={`${container} py-5 outline-none sm:py-8`}>
        <Section id="about" title="About">
          <div className="space-y-4">
            {about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="card p-5 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h3 className="text-xl font-semibold">{experience.role}</h3>
              <p className="text-[0.95rem] text-muted">{experience.period}</p>
            </div>
            <p className="text-muted">{experience.company}</p>
            <Points items={experience.points} />
            <p className="mt-4 text-[0.95rem] text-muted">{experience.tech}</p>
          </div>
        </Section>

        <Section id="projects" title="Projects" wide>
          <ul className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </ul>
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
            . You can also message me on{" "}
            <a href={site.linkedin} {...external} className="hero-link">
              LinkedIn
            </a>
            .
          </p>
          <p className="mt-8 text-[0.95rem] text-hero-muted">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </footer>
    </>
  );
}

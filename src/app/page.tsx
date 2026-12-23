import Image from "next/image";
import type { ReactNode } from "react";
import { certifications, education, experience, intro, nav, projects, site, skills } from "@/data/portfolio";

const external = { target: "_blank", rel: "noopener noreferrer" };

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-5 border-t border-line py-12 md:grid-cols-[9rem_1fr] md:gap-10">
      <h2 id={`${id}-title`} className="text-lg font-semibold text-accent">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-5">
        <a href="#main" className="py-2 font-semibold">
          {site.name}
        </a>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-x-5 text-[0.95rem] text-muted sm:gap-x-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-block py-2 hover:text-accent">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <div className="flex flex-col-reverse gap-7 pt-8 pb-14 sm:flex-row sm:items-start sm:justify-between sm:gap-12 sm:pt-12">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold tracking-tight">{site.name}</h1>
            <p className="mt-2 text-lg text-muted">
              {site.role}, {site.location}
            </p>
            {intro.map((text) => (
              <p key={text} className="mt-4">
                {text}
              </p>
            ))}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={site.resume} {...external} className="button">
                View resume
              </a>
              <a href={site.github} {...external} className="link">
                GitHub
              </a>
              <a href={site.linkedin} {...external} className="link">
                LinkedIn
              </a>
            </div>
          </div>
          <Image
            src={site.photo}
            alt="Muskan Gupta"
            width={176}
            height={176}
            quality={90}
            priority
            className="size-28 shrink-0 rounded-md object-cover sm:size-44"
          />
        </div>

        <Section id="experience" title="Experience">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <h3 className="font-semibold">
              {experience.role}, {experience.company}
            </h3>
            <p className="text-[0.95rem] text-muted">{experience.period}</p>
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-muted">
            {experience.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className="mt-4 text-muted">{experience.awards}</p>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="space-y-10">
            {projects.map((project) => (
              <li key={project.title} className="flex flex-col gap-4 sm:flex-row-reverse sm:justify-between sm:gap-8">
                {project.image && (
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={480}
                    height={300}
                    sizes="(min-width: 640px) 208px, 100vw"
                    className="aspect-[16/10] w-full self-start rounded border border-line object-cover object-top sm:w-52 sm:shrink-0"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold">{project.title}</h3>
                  {project.note && <p className="text-[0.95rem] text-muted">{project.note}</p>}
                  <p className="mt-1">{project.text}</p>
                  <p className="mt-2 text-[0.95rem] text-muted">{project.tech}</p>
                  {(project.live || project.code) && (
                    <p className="mt-2 flex gap-5">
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

        <Section id="contact" title="Contact">
          <p>
            Email me at{" "}
            <a href={`mailto:${site.email}`} className="link break-words">
              {site.email}
            </a>{" "}
            or message me on{" "}
            <a href={site.linkedin} {...external} className="link">
              LinkedIn
            </a>
            .
          </p>
        </Section>
      </main>

      <footer className="border-t border-line py-8 text-[0.95rem] text-muted">© {new Date().getFullYear()} {site.name}</footer>
    </div>
  );
}

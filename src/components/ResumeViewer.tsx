import { useState } from 'react';
import { motion } from 'framer-motion';
import { achievements, certifications, education, experience, profile, projects, skillCategories } from '../data/portfolio';
import { EASE, Magnetic, SectionHeading } from './fx';

/** THE FULL STORY — a designed resume preview plus view / download actions. */
export default function ResumeSection({ onView }: { onView: () => void }) {
  return (
    <>
      <SectionHeading kicker="The screenplay" title="The Full Story" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.1, ease: EASE }}
          style={{ transformPerspective: 1600 }}
        >
          <CollapsibleSheet />
        </motion.div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-serif text-3xl italic leading-tight text-bone">Every episode, on one page.</p>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            Professional summary, technical skills, experience, education, and {certifications.length} Microsoft certifications.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Magnetic className="w-full">
              <button
                type="button"
                data-cursor="view"
                onClick={onView}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-bone px-6 text-[15px] font-bold text-ink transition hover:bg-white"
              >
                ▶ View Resume
              </button>
            </Magnetic>
            <Magnetic className="w-full">
              <a
                href={profile.resumePdf}
                download
                data-cursor="link"
                className="glass flex min-h-12 w-full items-center justify-center gap-2 rounded-md px-6 text-[15px] font-semibold text-bone transition hover:bg-white/15"
              >
                ⤓ Download Resume
              </a>
            </Magnetic>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-white/10 text-center">
            {[
              { v: String(experience.length), k: 'Roles' },
              { v: String(projects.length), k: 'Originals' },
              { v: String(certifications.length), k: 'Certs' },
            ].map((s) => (
              <div key={s.k} className="bg-ink-2 px-2 py-4">
                <dd className="font-display text-3xl leading-none text-bone">{s.v}</dd>
                <dt className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}

/** On phones the sheet starts as a teaser so the page keeps its pace; desktop shows it in full. */
function CollapsibleSheet() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <div className={`overflow-hidden transition-[max-height] duration-700 ease-[var(--ease-cine)] md:max-h-none ${open ? 'max-h-[4000px]' : 'max-h-[560px]'}`}>
        <ResumeSheet />
      </div>
      {!open && (
        <div className="absolute inset-x-0 bottom-0 flex h-48 items-end justify-center rounded-b-2xl bg-gradient-to-t from-ink via-ink/85 to-transparent pb-4 md:hidden">
          <button type="button" onClick={() => setOpen(true)} className="glass min-h-11 rounded-full px-5 text-sm font-semibold text-bone">
            Read the full story ↓
          </button>
        </div>
      )}
    </div>
  );
}

function ResumeHeading({ children }: { children: string }) {
  return <h4 className="mb-2 border-b border-white/10 pb-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-crimson-2">{children}</h4>;
}

export function ResumeSheet() {
  const recognition = achievements.find((achievement) => achievement.id === 'automation');

  return (
    <article className="relative overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#121218,#0c0c11)] p-6 ring-1 ring-white/10 sm:p-10">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson-2/70 to-transparent" />
      <header className="border-b border-white/10 pb-5">
        <h3 className="font-display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-none tracking-wide text-bone">{profile.fullName}</h3>
        <p className="mt-2 text-sm font-semibold leading-snug text-bone sm:text-base">{profile.resumeHeadline}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-relaxed text-mist">
          <span>{profile.location}</span>
          <a href={`mailto:${profile.email}`} className="break-all hover:text-bone">{profile.email}</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-bone">LinkedIn ↗</a>
        </div>
      </header>

      <div className="mt-6 space-y-6 text-[13px] leading-relaxed text-mist">
        <section>
          <ResumeHeading>Professional Summary</ResumeHeading>
          <p>{profile.resumeSummary}</p>
        </section>

        <section>
          <ResumeHeading>Technical Skills</ResumeHeading>
          <dl className="space-y-1.5">
            {skillCategories.map((category) => (
              <div key={category.id}>
                <dt className="mr-2 inline font-semibold text-bone">{category.title}</dt>
                <dd className="inline">{category.skills.map((skill) => skill.name).join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <ResumeHeading>Professional Experience</ResumeHeading>
          <div className="space-y-5">
            {experience.map((role) => (
              <div key={role.company}>
                <h5 className="text-sm font-semibold leading-snug text-bone">{role.role}</h5>
                <div className="mt-1 flex flex-wrap justify-between gap-x-4">
                  <p>{role.company}</p>
                  <p className="text-xs text-smoke">{role.period}</p>
                </div>
                <ul className="mt-2 list-disc space-y-1.5 pl-4 marker:text-crimson-2">
                  {role.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <ResumeHeading>Microsoft Certifications & Recognition</ResumeHeading>
          <p>{certifications.map((certification) => `${certification.name} (${certification.exam})`).join(' · ')}</p>
          {recognition && <p className="mt-1.5">{recognition.detail}</p>}
        </section>

        <section>
          <ResumeHeading>Education</ResumeHeading>
          {education.map((entry) => (
            <div key={entry.school}>
              <h5 className="text-sm font-semibold leading-snug text-bone">{entry.degree}</h5>
              <div className="mt-1 flex flex-wrap justify-between gap-x-4">
                <p>{entry.school}, {entry.place}</p>
                <p className="text-xs text-smoke">{entry.period}</p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </article>
  );
}

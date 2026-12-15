import { profile, projects } from "@/content/portfolio";
import { resume } from "@/content/resume";
import { Section } from "./Heading";

const label = "mb-3 mt-10 text-xs font-bold uppercase tracking-[0.25em] text-brand";

function DownloadButton() {
  return (
    <a href={profile.resume} download="Anjana-P-Resume.pdf" className="inline-block rounded bg-white px-6 py-2.5 text-sm font-bold text-black hover:bg-white/80">
      ⬇ Download Resume
    </a>
  );
}

export function Resume() {
  return (
    <Section id="resume" eyebrow="The screenplay" title="The Full Story">
      <div className="rounded-lg border border-white/10 bg-panel p-6 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-4xl">{profile.fullName}</h3>
            <p className="text-sm text-white/55">{profile.role} · {profile.location}</p>
            <p className="mt-1 text-sm text-white/55">
              <a href={`mailto:${profile.email}`} className="hover:text-white">{profile.email}</a>
              {profile.phone && <> · {profile.phone}</>}
            </p>
          </div>
          {profile.resume && <DownloadButton />}
        </div>

        <h4 className={label}>Profile summary</h4>
        <p className="max-w-3xl text-sm leading-relaxed text-white/75">{resume.summary}</p>

        <h4 className={label}>Skills</h4>
        <dl className="grid gap-x-10 gap-y-3 text-sm md:grid-cols-2">
          {resume.skills.map(([name, list]) => (
            <div key={name}><dt className="font-semibold">{name}</dt><dd className="text-white/70">{list}</dd></div>
          ))}
        </dl>

        <h4 className={label}>Experience</h4>
        <div className="space-y-8">
          {resume.experience.map((job) => (
            <article key={job.company}>
              <p className="font-semibold">{job.role} · {job.company}</p>
              <p className="text-xs text-white/50">{job.period} · {job.place}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/75 marker:text-brand">
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <h4 className={label}>Projects</h4>
        <ul className="space-y-3 text-sm">
          {projects.map((p) => (
            <li key={p.id}><p className="font-semibold">{p.title} · {p.genre}</p><p className="text-white/70">{p.summary}</p></li>
          ))}
        </ul>

        <h4 className={label}>Certifications</h4>
        <ul className="list-disc space-y-1 pl-5 text-sm text-white/75 marker:text-brand">
          {resume.certifications.map((c) => <li key={c}>{c}</li>)}
        </ul>

        <h4 className={label}>Education</h4>
        <ul className="space-y-3 text-sm">
          {resume.education.map((e) => (
            <li key={e.degree}><p className="font-semibold">{e.degree}</p><p className="text-white/50">{e.school} · {e.period}</p></li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
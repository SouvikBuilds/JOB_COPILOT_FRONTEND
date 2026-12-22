function Section({ title, children }) {
  return (
    <section className="border-t border-line pt-6">
      <h3 className="mb-3 text-lg font-bold">{title}</h3>
      {children}
    </section>
  )
}

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <li key={i} className="rounded-md bg-accent-soft px-2.5 py-1 text-sm font-medium">
          {item}
        </li>
      ))}
    </ul>
  )
}

function Bullets({ items }) {
  return (
    <ul className="mt-2 max-w-prose list-disc space-y-1 pl-5 leading-relaxed text-muted">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

const formatDate = (date) =>
  new Date(date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })

export default function ResumeProfile({ resume }) {
  const { fileName, createdAt, profile = {} } = resume
  const { name, summary, level } = profile
  const { skills = [], roles = [], experience = [], projects = [], education = [] } = profile

  return (
    <article className="card space-y-6">
      <header>
        <h2 className="text-2xl font-extrabold tracking-tight">{name || 'Name not found'}</h2>
        <p className="mt-1 text-sm break-words text-muted">
          {level && <span className="capitalize">{level} level · </span>}
          {fileName} · uploaded {formatDate(createdAt)}
        </p>
        {summary && <p className="mt-4 max-w-prose leading-relaxed">{summary}</p>}
      </header>

      {roles.length > 0 && (
        <Section title="Target roles">
          <Tags items={roles} />
        </Section>
      )}

      {skills.length > 0 && (
        <Section title="Skills">
          <Tags items={skills} />
        </Section>
      )}

      {experience.length > 0 && (
        <Section title="Experience">
          <div className="space-y-6">
            {experience.map((item) => (
              <div key={item._id}>
                <h4 className="font-semibold">{item.title || 'Untitled role'}</h4>
                <p className="text-sm text-muted">
                  {[item.company, item.duration].filter(Boolean).join(' · ')}
                </p>
                <Bullets items={item.bullets} />
              </div>
            ))}
          </div>
        </Section>
      )}

      {projects.length > 0 && (
        <Section title="Projects">
          <div className="space-y-6">
            {projects.map((item) => (
              <div key={item._id}>
                <h4 className="font-semibold">{item.name || 'Untitled project'}</h4>
                <p className="text-sm text-muted">{item.techStack.join(', ')}</p>
                <Bullets items={item.bullets} />
              </div>
            ))}
          </div>
        </Section>
      )}

      {education.length > 0 && (
        <Section title="Education">
          <ul className="space-y-3">
            {education.map((item) => (
              <li key={item._id}>
                <p className="font-semibold">{item.degree || 'Degree not listed'}</p>
                <p className="text-sm text-muted">
                  {[item.institute, item.year].filter(Boolean).join(' · ')}
                </p>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </article>
  )
}

import Link from 'next/link';
import { profile, projects, experience, skillGroups, testimonials, education, type Project } from '@/lib/data';

export function Nav({ active }: { active: string }) {
  const items = [['Desktop', '/'], ['Overview', '/overview'], ['Projects', '/projects'], ['About & Resume', '/about'], ['Contact', '/contact']];
  return (
    <header className="no-print sticky top-0 z-40 glass border-b border-black/5">
      <div className="mx-auto max-w-6xl px-5 h-14 flex items-center gap-5">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid grid-cols-2 gap-[2px] w-5 h-5"><i className="bg-[#2dd4bf] rounded-[2px]"/><i className="bg-[#22d3ee] rounded-[2px]"/><i className="bg-[#0ea5e9] rounded-[2px]"/><i className="bg-[#a3e635] rounded-[2px]"/></span>
          Jaswinder Workspace
        </Link>
        <nav className="ml-auto hidden md:flex items-center gap-1 text-sm">
          {items.map(([label, href]) => (
            <Link key={href} href={href} className={`px-3 py-1.5 rounded-full ${active === label ? 'bg-black text-white' : 'hover:bg-black/5 text-neutral-700'}`}>{label}</Link>
          ))}
          <a href="/Jaswinder_Singh_Resume.pdf" className="ml-2 px-3 py-1.5 rounded-full border border-black/15 hover:bg-black hover:text-white transition">Resume PDF</a>
        </nav>
        <nav className="ml-auto flex md:hidden items-center gap-3 text-sm">
          <Link href="/overview">Overview</Link><Link href="/projects">Projects</Link><Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="rise">
      <p className="font-mono text-xs tracking-[.25em] uppercase text-neutral-500">Jaswinder Workspace</p>
      <h1 className="mt-3 text-4xl md:text-6xl font-bold tracking-tight">{profile.name}<span className="text-neutral-400">,</span><br />{profile.title}<span className="text-neutral-400">,</span> <span className="text-neutral-500 text-2xl md:text-4xl font-semibold">Montréal</span></h1>
      <p className="mt-5 max-w-3xl text-lg text-neutral-600 leading-relaxed">{profile.summary}</p>
      <p className="mt-3 max-w-3xl text-neutral-600 leading-relaxed">{profile.suited}</p>
      <div className="mt-6 space-y-1 text-[15px]">
        <p>GitHub: <a className="text-[#0078d4] hover:underline" href={profile.github} target="_blank" rel="noreferrer">github.com/jaswinder2412</a></p>
        <p>LinkedIn: <a className="text-[#0078d4] hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/jaswinder-singh-maan-b1846913a</a></p>
        <p>Email: <a className="text-[#0078d4] hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a></p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3 no-print">
        <a href="/Jaswinder_Singh_Resume.pdf" className="px-5 py-2.5 rounded-full bg-black text-white text-sm font-medium hover:bg-neutral-800">Download resume</a>
        <Link href="/" className="px-5 py-2.5 rounded-full border border-black/15 text-sm font-medium hover:bg-black/5">Open the desktop</Link>
      </div>
    </section>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card bg-white rounded-2xl border border-black/5 overflow-hidden flex flex-col">
      {p.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt={`${p.name} preview`} className="h-44 w-full object-cover object-top" />
      ) : (
        <div className="h-44 wall-windows grid place-items-center text-white/90 font-mono text-sm px-6 text-center">{p.name}</div>
      )}
      <div className="p-5 flex flex-col gap-2 grow">
        <p className="text-xs font-mono uppercase tracking-wider text-neutral-500">{p.kind} · {p.status}</p>
        <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
        <p className="text-sm text-neutral-600 leading-relaxed">{p.description}</p>
        <div className="flex flex-wrap gap-1.5 mt-1">{p.tags.map(t => <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700">{t}</span>)}</div>
        <div className="mt-auto pt-3 flex gap-4 text-sm">
          <Link href={`/projects/${p.slug}`} className="font-medium text-[#0078d4] hover:underline">Details</Link>
          <Link href={`/?open=${p.slug}`} className="text-neutral-600 hover:underline">Open on desktop</Link>
          {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-neutral-600 hover:underline">Live site ↗</a>}
        </div>
      </div>
    </article>
  );
}

export function TopProjects() {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold tracking-tight">Top projects</h2>
      <div className="mt-6 space-y-8">
        {projects.slice(0, 5).map(p => (
          <div key={p.slug} className="border-t border-black/5 pt-6 grid md:grid-cols-[1fr_auto] gap-2">
            <div>
              <h3 className="text-lg font-semibold"><Link href={`/projects/${p.slug}`} className="hover:underline">{p.name}</Link></h3>
              <p className="text-sm text-neutral-500">{p.kind}, {p.period}</p>
              <p className="mt-2 text-neutral-600 leading-relaxed max-w-3xl">{p.description}</p>
              {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-sm text-[#0078d4] hover:underline">{p.linkLabel} (opens in a new tab)</a>}
            </div>
          </div>
        ))}
      </div>
      <Link href="/projects" className="inline-block mt-8 text-sm font-medium text-[#0078d4] hover:underline">See all projects →</Link>
    </section>
  );
}

export function Experience() {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold tracking-tight">Experience</h2>
      <div className="mt-6 space-y-8">
        {experience.map(e => (
          <div key={e.company} className="border-t border-black/5 pt-6 grid md:grid-cols-[1fr_auto] gap-2">
            <div>
              <h3 className="text-lg font-semibold">{e.title}<span className="text-neutral-400">, </span><span className="font-medium text-neutral-700">{e.company}</span></h3>
              <ul className="mt-2 space-y-1.5 text-neutral-600 leading-relaxed list-disc pl-5 max-w-3xl">
                {e.points.map(pt => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
            <p className="text-sm text-neutral-500 whitespace-nowrap">{e.date}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold tracking-tight">Skills</h2>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {skillGroups.map(g => (
          <div key={g.name} className="bg-white rounded-2xl border border-black/5 p-5">
            <h3 className="font-mono text-xs tracking-[.2em] uppercase text-neutral-500">{g.name}</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">{g.items.map(i => <span key={i} className="text-sm px-2.5 py-1 rounded-full bg-neutral-100">{i}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold tracking-tight">What people say</h2>
      <div className="mt-6 grid md:grid-cols-3 gap-5">
        {testimonials.map(t => (
          <figure key={t.name} className="bg-white rounded-2xl border border-black/5 p-5 flex flex-col">
            <blockquote className="text-neutral-600 leading-relaxed text-[15px]">“{t.text}”</blockquote>
            <figcaption className="mt-4 pt-4 border-t border-black/5"><p className="font-semibold">{t.name}</p><p className="text-sm text-neutral-500">{t.role}</p></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold tracking-tight">Education</h2>
      <div className="mt-6 space-y-5">
        {education.map(e => (
          <div key={e.title} className="border-t border-black/5 pt-5 flex flex-wrap justify-between gap-2">
            <div><h3 className="font-semibold">{e.title}</h3><p className="text-neutral-600">{e.school}</p></div>
            <p className="text-sm text-neutral-500">{e.date}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-neutral-500">Certifications: Zero To Mastery Academy — React and Computer Science · React Basic · SQL Basic. English fluent (IELTS General 8.0), basic French. Canadian permanent resident.</p>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 border-t border-black/5 py-10 flex flex-wrap items-center justify-between gap-3 text-sm text-neutral-500">
      <p><span className="font-semibold text-neutral-800">{profile.name}</span>, {profile.title}</p>
      <Link href="/contact" className="font-medium text-[#0078d4] hover:underline">Get in touch →</Link>
    </footer>
  );
}

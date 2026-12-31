import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Nav, Footer } from '@/components/Site';
import { projects } from '@/lib/data';
export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = projects.find(x => x.slug === slug);
  return { title: p ? `${p.name} | Jaswinder Singh` : 'Project | Jaswinder Singh', description: p?.description };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = projects.find(x => x.slug === slug);
  if (!p) notFound();
  return (<><Nav active="Projects" /><main className="mx-auto max-w-4xl px-5 py-12 md:py-16">
    <Link href="/projects" className="text-sm text-[#0078d4] hover:underline">← All projects</Link>
    <p className="mt-6 font-mono text-xs uppercase tracking-widest text-neutral-500">{p.kind} · {p.status} · {p.period}</p>
    <h1 className="mt-2 text-4xl md:text-5xl font-bold tracking-tight">{p.name}</h1>
    <p className="mt-4 text-lg text-neutral-600 leading-relaxed">{p.description}</p>
    {p.image && /* eslint-disable-next-line @next/next/no-img-element */ <img src={p.image} alt={`${p.name} preview`} className="mt-8 w-full rounded-3xl border border-black/5 shadow-xl" />}
    <ul className="mt-8 space-y-2.5 text-neutral-700 leading-relaxed list-disc pl-5">{p.details.map(d => <li key={d}>{d}</li>)}</ul>
    <div className="mt-6 flex flex-wrap gap-1.5">{p.tags.map(t => <span key={t} className="text-sm px-2.5 py-1 rounded-full bg-white border border-black/5">{t}</span>)}</div>
    <div className="mt-8 flex flex-wrap gap-3">
      {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-full bg-black text-white text-sm font-medium">Visit {p.linkLabel} ↗</a>}
      <Link href={`/?open=${p.slug}`} className="px-5 py-2.5 rounded-full border border-black/15 text-sm font-medium">Open on desktop</Link>
    </div><Footer /></main></>);
}

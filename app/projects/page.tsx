import type { Metadata } from 'next';
import { Nav, ProjectCard, Footer } from '@/components/Site';
import { projects } from '@/lib/data';
export const metadata: Metadata = { title: 'Projects and case studies | Jaswinder Singh' };
export default function Page() {
  return (<><Nav active="Projects" /><main className="mx-auto max-w-6xl px-5 py-12 md:py-16">
    <h1 className="text-4xl md:text-5xl font-bold tracking-tight rise">Projects</h1>
    <p className="mt-3 text-neutral-600">{projects.length} projects: client websites, platforms and concept work. Read about each one here, or open it on the desktop.</p>
    <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{projects.map(p => <ProjectCard key={p.slug} p={p} />)}</div>
    <Footer /></main></>);
}

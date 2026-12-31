import type { Metadata } from 'next';
import { Nav, Hero, TopProjects, Experience, Skills, Testimonials, Footer } from '@/components/Site';
export const metadata: Metadata = { title: 'Overview: projects, experience and skills | Jaswinder Singh' };
export default function Page() {
  return (<><Nav active="Overview" /><main className="mx-auto max-w-6xl px-5 py-12 md:py-16"><Hero /><TopProjects /><Experience /><Skills /><Testimonials /><Footer /></main></>);
}

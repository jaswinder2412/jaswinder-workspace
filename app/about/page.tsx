import type { Metadata } from 'next';
import { Nav, Hero, Experience, Skills, Education, Testimonials, Footer } from '@/components/Site';
export const metadata: Metadata = { title: 'About & Resume | Jaswinder Singh' };
export default function Page() {
  return (<><Nav active="About & Resume" /><main className="mx-auto max-w-6xl px-5 py-12 md:py-16"><Hero /><Experience /><Skills /><Education /><Testimonials /><Footer /></main></>);
}

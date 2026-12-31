import type { Metadata } from 'next';
import { Nav, Footer } from '@/components/Site';
import { profile } from '@/lib/data';
export const metadata: Metadata = { title: 'Contact | Jaswinder Singh' };
export default function Page() {
  return (<><Nav active="Contact" /><main className="mx-auto max-w-6xl px-5 py-12 md:py-16">
    <h1 className="text-4xl md:text-5xl font-bold tracking-tight rise">Get in touch</h1>
    <p className="mt-3 text-neutral-600">Start a conversation — projects, roles and collaborations welcome.</p>
    <div className="mt-10 grid md:grid-cols-2 gap-5">
      <form action={`mailto:${profile.email}`} method="get" className="bg-white rounded-2xl border border-black/5 p-6 space-y-4">
        <p className="font-semibold">Direct message</p>
        <label className="block text-sm">Name<input required name="subject" className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2.5 outline-none focus:ring-2 ring-sky-300" placeholder="Your name" /></label>
        <label className="block text-sm">Message<textarea required name="body" rows={5} maxLength={5000} className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2.5 outline-none focus:ring-2 ring-sky-300" placeholder="How can I help?" /></label>
        <button className="px-5 py-2.5 rounded-full bg-black text-white text-sm font-medium">Send message</button>
        <p className="text-xs text-neutral-500">Opens your email app addressed to {profile.name}. This site does not keep a copy.</p>
      </form>
      <div className="space-y-5">
        <div className="bg-white rounded-2xl border border-black/5 p-6"><p className="font-mono text-xs uppercase tracking-widest text-neutral-500">Email</p><a href={`mailto:${profile.email}`} className="text-lg font-medium text-[#0078d4] hover:underline">{profile.email}</a><p className="mt-3 font-mono text-xs uppercase tracking-widest text-neutral-500">Phone</p><a href="tel:+14389792412" className="text-lg font-medium hover:underline">{profile.phone}</a><p className="mt-3 font-mono text-xs uppercase tracking-widest text-neutral-500">Location</p><p className="text-lg font-medium">{profile.location}</p></div>
        <div className="bg-white rounded-2xl border border-black/5 p-6"><p className="font-semibold mb-3">Profiles &amp; Resume</p><div className="flex flex-wrap gap-2 text-sm">
          <a className="px-4 py-2 rounded-full border border-black/10 hover:bg-black hover:text-white transition" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a className="px-4 py-2 rounded-full border border-black/10 hover:bg-black hover:text-white transition" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className="px-4 py-2 rounded-full border border-black/10 hover:bg-black hover:text-white transition" href="/Jaswinder_Singh_Resume.pdf">Resume (PDF)</a>
        </div></div>
      </div>
    </div><Footer /></main></>);
}

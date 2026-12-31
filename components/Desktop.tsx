'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { profile, projects, experience, skillGroups } from '@/lib/data';

type OS = 'windows' | 'macos' | 'linux';
type WinId = 'overview' | 'projects' | 'about' | 'contact' | string;

const osMeta: Record<OS, { name: string; blurb: string; wall: string }> = {
  windows: { name: 'Windows 11', blurb: 'Bloom-style wallpaper, Start Menu, centered taskbar, and tabbed dark File Explorer.', wall: 'wall-windows' },
  macos: { name: 'macOS', blurb: 'MacBook desktop with translucent Menu Bar, Dock, Spotlight, Finder, and Safari.', wall: 'wall-mac' },
  linux: { name: 'Linux', blurb: 'Ubuntu / GNOME desktop with Activities bar, left dock, Adwaita windows, and Files.', wall: 'wall-linux' },
};

function Icon({ label, glyph, onOpen, dark }: { label: string; glyph: string; onOpen: () => void; dark?: boolean }) {
  return (
    <button onClick={onOpen} onDoubleClick={onOpen} className="flex flex-col items-center gap-1.5 w-20 py-2 rounded-xl hover:bg-white/15 focus:bg-white/20 outline-none">
      <span className="w-11 h-11 rounded-xl glass grid place-items-center text-lg shadow-lg">{glyph}</span>
      <span className={`text-[11px] leading-tight text-center ${dark ? 'text-neutral-800' : 'text-white [text-shadow:0_1px_4px_rgba(0,0,0,.6)]'}`}>{label}</span>
    </button>
  );
}

function WindowBody({ id, open }: { id: WinId; open: (id: WinId) => void }) {
  if (id === 'overview') return (
    <div className="space-y-4">
      <div><h2 className="text-2xl font-bold tracking-tight">{profile.name}, {profile.title}</h2><p className="text-sm text-neutral-500">{profile.location} · 9 years full-stack</p></div>
      <p className="text-neutral-600 leading-relaxed">{profile.summary}</p>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => open('projects')} className="px-4 py-2 rounded-full bg-black text-white text-sm">View projects</button>
        <a href="/Jaswinder_Singh_Resume.pdf" className="px-4 py-2 rounded-full border border-black/15 text-sm">Download resume (PDF)</a>
        <Link href="/overview" className="px-4 py-2 rounded-full border border-black/15 text-sm">One-page overview</Link>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {projects.slice(0, 4).map(p => (
          <button key={p.slug} onClick={() => open(p.slug)} className="text-left bg-neutral-50 hover:bg-neutral-100 rounded-xl p-4 border border-black/5">
            <p className="font-semibold">{p.name}</p><p className="text-xs text-neutral-500 mt-0.5">{p.kind} · {p.period}</p>
            <p className="text-sm text-neutral-600 mt-2 line-clamp-3">{p.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
  if (id === 'projects') return (
    <div className="space-y-3">
      <h2 className="text-2xl font-bold tracking-tight">Projects</h2>
      <p className="text-sm text-neutral-500">{projects.length} projects: client websites, platforms and concept work.</p>
      {projects.map(p => (
        <button key={p.slug} onClick={() => open(p.slug)} className="w-full text-left flex gap-4 bg-neutral-50 hover:bg-neutral-100 rounded-xl p-3 border border-black/5 items-center">
          {p.image ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={p.image} alt="" className="w-20 h-14 object-cover object-top rounded-lg shrink-0" /> : <span className="w-20 h-14 rounded-lg wall-windows shrink-0 grid place-items-center text-white text-xs font-mono px-1 text-center">{p.name}</span>}
          <span><span className="font-semibold block">{p.name}</span><span className="text-xs text-neutral-500">{p.kind} · {p.status} · {p.tags.join(' · ')}</span></span>
        </button>
      ))}
    </div>
  );
  if (id === 'about') return (
    <div className="space-y-5">
      <h2 className="text-2xl font-bold tracking-tight">About &amp; Resume</h2>
      <p className="text-neutral-600 leading-relaxed">{profile.suited}</p>
      {experience.map(e => (
        <div key={e.company} className="border-t border-black/5 pt-4">
          <p className="font-semibold">{e.title}, <span className="text-neutral-600 font-medium">{e.company}</span></p>
          <p className="text-xs text-neutral-500">{e.date}</p>
          <p className="text-sm text-neutral-600 mt-1.5">{e.points[0]}</p>
        </div>
      ))}
      <div className="flex flex-wrap gap-1.5">{skillGroups.flatMap(g => g.items).slice(0, 18).map(s => <span key={s} className="text-xs px-2 py-1 rounded-full bg-neutral-100">{s}</span>)}</div>
      <a href="/Jaswinder_Singh_Resume.pdf" className="inline-block px-4 py-2 rounded-full bg-black text-white text-sm">Download resume (PDF)</a>
    </div>
  );
  if (id === 'contact') return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold tracking-tight">Get in touch</h2>
      <p className="text-neutral-600">Start a conversation — {profile.location}.</p>
      <div className="space-y-2 text-[15px]">
        <p>Email: <a className="text-[#0078d4] hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <p>Phone: <a className="text-[#0078d4] hover:underline" href="tel:+14389792412">{profile.phone}</a></p>
        <p>GitHub: <a className="text-[#0078d4] hover:underline" href={profile.github} target="_blank" rel="noreferrer">github.com/jaswinder2412</a></p>
        <p>LinkedIn: <a className="text-[#0078d4] hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">Jaswinder Singh on LinkedIn</a></p>
      </div>
      <Link href="/contact" className="inline-block px-4 py-2 rounded-full bg-black text-white text-sm">Open contact page</Link>
    </div>
  );
  const p = projects.find(x => x.slug === id);
  if (!p) return null;
  return (
    <div className="space-y-4">
      {p.image && /* eslint-disable-next-line @next/next/no-img-element */ <img src={p.image} alt={`${p.name} preview`} className="w-full h-52 object-cover object-top rounded-xl" />}
      <div><p className="text-xs font-mono uppercase tracking-wider text-neutral-500">{p.kind} · {p.status} · {p.period}</p>
      <h2 className="text-2xl font-bold tracking-tight mt-1">{p.name}</h2></div>
      <p className="text-neutral-600 leading-relaxed">{p.description}</p>
      <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">{p.details.map(d => <li key={d}>{d}</li>)}</ul>
      <div className="flex flex-wrap gap-1.5">{p.tags.map(t => <span key={t} className="text-xs px-2 py-1 rounded-full bg-neutral-100">{t}</span>)}</div>
      {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="inline-block px-4 py-2 rounded-full bg-black text-white text-sm">Visit {p.linkLabel} ↗</a>}
    </div>
  );
}

const titles: Record<string, string> = { overview: 'Overview', projects: 'Projects', about: 'About & Resume', contact: 'Contact' };

export default function Desktop() {
  const [os, setOs] = useState<OS | null>(null);
  const [wins, setWins] = useState<WinId[]>([]);
  const [active, setActive] = useState<WinId | null>(null);
  const [pos, setPos] = useState<Record<string, { x: number; y: number }>>({});
  const [clock, setClock] = useState('');
  const [menu, setMenu] = useState(false);
  const drag = useRef<{ id: string; dx: number; dy: number } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('jw-os') as OS | null;
    const openParam = new URLSearchParams(location.search).get('open');
    if (openParam) { setOs(saved || 'windows'); setWins(['overview', openParam]); setActive(openParam); }
    else if (saved) { setOs(saved); setWins(['overview']); setActive('overview'); }
    const tick = () => setClock(new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }));
    tick(); const t = setInterval(tick, 20000); return () => clearInterval(t);
  }, []);

  const launch = (choice: OS) => { localStorage.setItem('jw-os', choice); setOs(choice); setWins(['overview']); setActive('overview'); };
  const open = (id: WinId) => { setWins(w => (w.includes(id) ? w : [...w, id])); setActive(id); setMenu(false); };
  const close = (id: WinId) => setWins(w => w.filter(x => x !== id));

  if (!os) {
    return (
      <main className="min-h-screen bg-[#0b0e14] text-white flex flex-col">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 md:py-20 grow flex flex-col justify-center">
          <p className="font-mono text-xs tracking-[.3em] uppercase text-white/50 rise">Jaswinder Workspace</p>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight rise">{profile.name}<span className="text-white/40">,</span><br />{profile.title}</h1>
          <h2 className="mt-10 text-2xl md:text-3xl font-semibold rise">Choose your desktop</h2>
          <p className="mt-2 text-white/60 max-w-2xl rise">Explore {profile.name}&rsquo;s portfolio in your preferred desktop environment. You can switch anytime in Settings.</p>
          <p className="mt-4 text-sm rise">In a hurry? <Link href="/overview" className="underline underline-offset-4 hover:text-white">View the one-page version</Link></p>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {(Object.keys(osMeta) as OS[]).map((key, i) => (
              <button key={key} onClick={() => launch(key)} className="card text-left rounded-3xl overflow-hidden bg-white/[.06] border border-white/10 rise" style={{ animationDelay: `${i * 90}ms` }}>
                <div className={`h-44 ${osMeta[key].wall} relative`}>
                  {key === 'windows' && <span className="absolute bottom-3 left-1/2 -translate-x-1/2 glass-dark rounded-xl px-3 py-1.5 flex gap-2 text-sm"><i>⊞</i><i>◎</i><i>▣</i><i>✉</i></span>}
                  {key === 'macos' && <><span className="absolute top-0 inset-x-0 h-6 glass-dark text-[11px] flex items-center px-3 gap-3"><b></b><span>Finder</span><span>File</span><span>Edit</span></span><span className="absolute bottom-3 left-1/2 -translate-x-1/2 glass rounded-2xl px-3 py-1.5 flex gap-2 text-sm"><i>☺</i><i>◎</i><i>✉</i><i>♫</i></span></>}
                  {key === 'linux' && <><span className="absolute top-0 inset-x-0 h-7 bg-black/70 text-[11px] flex items-center px-3 justify-between"><span>Activities</span><span>{clock}</span></span><span className="absolute left-2 top-10 glass-dark rounded-xl px-1.5 py-2 flex flex-col gap-2 text-sm"><i>▣</i><i>◎</i><i>✉</i></span></>}
                </div>
                <div className="p-5">
                  <p className="text-lg font-semibold">{osMeta[key].name}</p>
                  <p className="text-sm text-white/55 mt-1 leading-relaxed">{osMeta[key].blurb}</p>
                  <span className="inline-block mt-4 px-4 py-1.5 rounded-full bg-white text-black text-sm font-medium">Launch {osMeta[key].name}</span>
                </div>
              </button>
            ))}
          </div>
          <p className="mt-8 text-xs text-white/40">Use Left/Right arrow keys and Enter to launch · Your choice is saved in this browser</p>
          <div className="sr-only"><p>{profile.summary}</p><ul>{projects.map(p => <li key={p.slug}><Link href={`/projects/${p.slug}`}>{p.name}</Link>: {p.description}</li>)}</ul></div>
        </div>
      </main>
    );
  }

  const meta = osMeta[os];
  const dockApps: [WinId, string, string][] = [['overview', 'Overview', '☺'], ['projects', 'Projects', '▣'], ['about', 'About', '◎'], ['contact', 'Contact', '✉']];

  return (
    <main className={`fixed inset-0 overflow-hidden ${meta.wall} select-none`}
      onPointerMove={e => { if (drag.current) setPos(p => ({ ...p, [drag.current!.id]: { x: e.clientX - drag.current!.dx, y: Math.max(28, e.clientY - drag.current!.dy) } })); }}
      onPointerUp={() => (drag.current = null)}>
      {/* top bar */}
      {os === 'macos' && <div className="absolute top-0 inset-x-0 h-7 glass-dark text-white/90 text-xs flex items-center px-4 gap-4 z-50"><b></b><b>{active ? titles[active] || projects.find(p => p.slug === active)?.name : 'Finder'}</b><span className="hidden sm:inline">File</span><span className="hidden sm:inline">Edit</span><span className="hidden sm:inline">View</span><span className="ml-auto">{clock}</span></div>}
      {os === 'linux' && <div className="absolute top-0 inset-x-0 h-8 bg-black/80 text-white/90 text-xs flex items-center px-4 z-50"><button onClick={() => setMenu(m => !m)} className="font-medium">Activities</button><span className="mx-auto">{new Date().toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}&nbsp; {clock}</span><span>⏻</span></div>}

      {/* desktop icons */}
      <div className={`absolute ${os === 'linux' ? 'left-16 top-12' : 'left-3 top-10'} flex flex-col gap-1 z-10`}>
        {dockApps.map(([id, label, glyph]) => <Icon key={id} label={label} glyph={glyph} onOpen={() => open(id)} />)}
        <a href="/Jaswinder_Singh_Resume.pdf" className="flex flex-col items-center gap-1.5 w-20 py-2 rounded-xl hover:bg-white/15">
          <span className="w-11 h-11 rounded-xl glass grid place-items-center text-lg shadow-lg">⇩</span>
          <span className="text-[11px] text-white text-center [text-shadow:0_1px_4px_rgba(0,0,0,.6)]">Resume PDF</span>
        </a>
      </div>

      {/* windows */}
      {wins.map((id, i) => {
        const p = pos[id] || { x: 90 + i * 36, y: 56 + i * 28 };
        const title = titles[id] || projects.find(x => x.slug === id)?.name || id;
        return (
          <section key={id} onPointerDown={() => setActive(id)}
            className={`pop absolute w-[min(680px,calc(100vw-24px))] max-h-[calc(100dvh-110px)] flex flex-col rounded-2xl shadow-2xl border border-black/10 overflow-hidden ${os === 'windows' ? 'bg-[#1c1c1e]/95 text-neutral-100' : 'bg-white/95 text-neutral-900'}`}
            style={{ left: `min(${p.x}px, calc(100vw - 60px))`, top: p.y, zIndex: active === id ? 30 : 20 + i }}>
            <div className={`flex items-center gap-2 px-4 h-11 shrink-0 cursor-grab active:cursor-grabbing ${os === 'windows' ? 'bg-white/5' : 'bg-neutral-100/80'}`}
              onPointerDown={e => { drag.current = { id, dx: e.clientX - p.x, dy: e.clientY - p.y }; }}>
              {os === 'macos' ? (
                <span className="flex gap-2"><button aria-label="Close" onClick={() => close(id)} className="w-3 h-3 rounded-full bg-[#ff5f57]" /><i className="w-3 h-3 rounded-full bg-[#febc2e]" /><i className="w-3 h-3 rounded-full bg-[#28c840]" /></span>
              ) : <span className="text-sm">{id === 'projects' ? '▣' : '☺'}</span>}
              <p className="text-sm font-medium truncate">{title}</p>
              {os !== 'macos' && <span className="ml-auto flex gap-1"><i className="w-8 text-center opacity-60">—</i><i className="w-8 text-center opacity-60">▢</i><button aria-label="Close" onClick={() => close(id)} className="w-8 text-center hover:bg-red-500 hover:text-white rounded">✕</button></span>}
            </div>
            <div className={`overflow-y-auto p-5 md:p-6 ${os === 'windows' ? '[&_p]:text-neutral-300 [&_h2]:text-white [&_.bg-neutral-50]:bg-white/5 [&_.bg-neutral-100]:bg-white/10' : ''}`}>
              <WindowBody id={id} open={open} />
            </div>
          </section>
        );
      })}

      {/* start / activities menu */}
      {menu && (
        <div className="pop absolute z-50 left-1/2 -translate-x-1/2 bottom-16 w-[min(520px,calc(100vw-24px))] rounded-3xl glass-dark text-white p-5 shadow-2xl">
          <p className="font-semibold">{profile.name}</p><p className="text-sm text-white/60">{profile.title} · Montréal</p>
          <div className="grid grid-cols-4 gap-3 mt-4">
            {dockApps.map(([id, label, glyph]) => <button key={id} onClick={() => open(id)} className="flex flex-col items-center gap-1.5 py-3 rounded-2xl hover:bg-white/10"><span className="text-xl">{glyph}</span><span className="text-xs">{label}</span></button>)}
          </div>
          <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-2 text-sm">
            <span className="text-white/50 mr-1">Switch desktop:</span>
            {(Object.keys(osMeta) as OS[]).map(k => <button key={k} onClick={() => { launch(k); setMenu(false); }} className={`px-3 py-1 rounded-full ${k === os ? 'bg-white text-black' : 'bg-white/10 hover:bg-white/20'}`}>{osMeta[k].name}</button>)}
            <Link href="/overview" className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20">One-page version</Link>
          </div>
        </div>
      )}

      {/* taskbar / dock */}
      {os === 'windows' && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-50 glass-dark text-white rounded-2xl px-3 py-2 flex items-center gap-1.5 shadow-2xl max-w-[calc(100vw-16px)] overflow-x-auto">
          <button onClick={() => setMenu(m => !m)} className="w-10 h-10 rounded-xl hover:bg-white/15 grid place-items-center text-lg" aria-label="Start">⊞</button>
          {dockApps.map(([id, label, glyph]) => <button key={id} title={label} onClick={() => open(id)} className={`w-10 h-10 rounded-xl hover:bg-white/15 grid place-items-center ${wins.includes(id) ? 'bg-white/15 border-b-2 border-sky-400' : ''}`}>{glyph}</button>)}
          <span className="text-xs text-white/70 px-2 whitespace-nowrap">{clock}</span>
        </div>
      )}
      {os === 'macos' && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-50 glass rounded-3xl px-3 py-2 flex items-end gap-2 shadow-2xl max-w-[calc(100vw-16px)] overflow-x-auto">
          {dockApps.map(([id, label, glyph]) => <button key={id} title={label} onClick={() => open(id)} className="w-12 h-12 rounded-2xl bg-white shadow grid place-items-center text-xl hover:scale-110 transition">{glyph}</button>)}
          <button title="Settings — switch desktop" onClick={() => setMenu(m => !m)} className="w-12 h-12 rounded-2xl bg-neutral-200 shadow grid place-items-center text-xl hover:scale-110 transition">⚙</button>
        </div>
      )}
      {os === 'linux' && (
        <div className="absolute left-2 top-1/2 -translate-y-1/2 z-50 glass-dark text-white rounded-2xl px-1.5 py-2 flex flex-col gap-1.5 shadow-2xl">
          {dockApps.map(([id, label, glyph]) => <button key={id} title={label} onClick={() => open(id)} className={`w-10 h-10 rounded-xl hover:bg-white/15 grid place-items-center ${wins.includes(id) ? 'bg-white/15 border-l-2 border-[#e95420]' : ''}`}>{glyph}</button>)}
          <button title="Show applications" onClick={() => setMenu(m => !m)} className="w-10 h-10 rounded-xl hover:bg-white/15 grid place-items-center">⠿</button>
        </div>
      )}
    </main>
  );
}

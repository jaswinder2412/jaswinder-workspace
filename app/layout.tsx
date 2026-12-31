import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Jaswinder Singh, Full-Stack Developer | Jaswinder Workspace',
  description: 'Jaswinder Singh is a full-stack developer based in Montréal with 9 years of experience across React, Next.js, TypeScript, Node.js, PHP/Laravel, AWS and AI-backed products.',
  openGraph: { title: 'Jaswinder Singh, Full-Stack Developer | Jaswinder Workspace', description: 'Explore Jaswinder Singh\u2019s portfolio in your preferred desktop environment — Windows 11, macOS or Linux — or read the one-page overview.', type: 'website' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

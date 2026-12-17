import type { Metadata } from 'next';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'İletişim',
  description: 'LimonScore ile veri bildirimi, teknik destek, öneri ve iş birliği talepleriniz için iletişime geçin.',
  alternates: {
    canonical: 'https://limonscore.com/contact',
  },
  openGraph: {
    title: 'İletişim | LimonScore',
    description: 'LimonScore ile veri bildirimi, teknik destek, öneri ve iş birliği talepleriniz için iletişime geçin.',
    url: 'https://limonscore.com/contact',
    type: 'website',
  },
};

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </div>
  );
}
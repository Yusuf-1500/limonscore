import type { Metadata } from 'next';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Gizlilik Politikası',
  description: 'LimonScore gizlilik politikası, yerel depolama kullanımı, çerezler ve Google AdSense reklam ilkeleri.',
  alternates: {
    canonical: 'https://limonscore.com/privacy',
  },
  openGraph: {
    title: 'Gizlilik Politikası | LimonScore',
    description: 'LimonScore gizlilik politikası, yerel depolama kullanımı, çerezler ve Google AdSense reklam ilkeleri.',
    url: 'https://limonscore.com/privacy',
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
import type { Metadata } from 'next';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Kullanım Şartları',
  description: 'LimonScore hizmet kapsamı, veri doğruluğu beyanı ve sorumluluk reddi koşulları.',
  alternates: {
    canonical: 'https://limonscore.com/terms',
  },
  openGraph: {
    title: 'Kullanım Şartları | LimonScore',
    description: 'LimonScore hizmet kapsamı, veri doğruluğu beyanı ve sorumluluk reddi koşulları.',
    url: 'https://limonscore.com/terms',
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
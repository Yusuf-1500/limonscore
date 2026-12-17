import type { Metadata } from 'next';
import { AboutClient } from '@/components/AboutClient';

export const metadata: Metadata = {
  title: 'Hakkımızda — Veri İlkeleri ve Bağımsızlık Beyanı',
  description:
    'LimonScore hakkında kurumsal bilgiler, veri kaynakları, çok dilli yayın ilkeleri ve bağımsızlık beyanı.',
  alternates: {
    canonical: 'https://limonscore.com/about',
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
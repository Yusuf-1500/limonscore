import type { Metadata } from 'next';
import { GuidesListClient } from '@/components/GuidesListClient';

export const metadata: Metadata = {
  title: 'Futbol Rehberleri ve İstatistik Analiz Notları',
  description:
    'Gol beklentisi (xG), modern futbol dizilişleri, VAR ve ofsayt kuralları, averaj sistemleri ve Avrupa kupaları formatı hakkında özgün rehberler.',
  alternates: {
    canonical: 'https://limonscore.com/rehber',
  },
};

export default function GuidesPage() {
  return <GuidesListClient />;
}
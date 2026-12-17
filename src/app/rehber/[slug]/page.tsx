import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GUIDES, getGuideBySlug } from '@/lib/guides';
import { GuideDetailClient } from '@/components/GuideDetailClient';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const guide = getGuideBySlug(params.slug);
  if (!guide) {
    return {
      title: 'Rehber Bulunamadı',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: guide.title.tr,
    description: guide.excerpt.tr,
    alternates: {
      canonical: `https://limonscore.com/rehber/${guide.slug}`,
    },
    openGraph: {
      title: guide.title.tr,
      description: guide.excerpt.tr,
      type: 'article',
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      url: `https://limonscore.com/rehber/${guide.slug}`,
    },
  };
}

export default function GuideDetailPage({ params }: PageProps) {
  const guide = getGuideBySlug(params.slug);
  if (!guide) {
    notFound();
  }

  const relatedGuides = GUIDES.filter((item) => item.slug !== guide.slug).slice(0, 2);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title.tr,
    description: guide.excerpt.tr,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    inLanguage: 'tr',
    author: {
      '@type': 'Organization',
      name: guide.author.tr,
      url: 'https://limonscore.com/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'LimonScore',
      url: 'https://limonscore.com',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://limonscore.com/rehber/${guide.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GuideDetailClient guide={guide} relatedGuides={relatedGuides} />
    </>
  );
}
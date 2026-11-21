import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { stories } from '@/data/stories';
import { StoryArticle } from '@/components/StoryArticle';
export function generateStaticParams() { return stories.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const story = stories.find(s => s.slug === slug);
  if (!story) return { title: 'Story not found' };
  return { title: story.title, description: story.summary, openGraph: { title: story.title, description: story.summary, type: 'article', images: [{ url: story.hero.src, width: story.hero.width, height: story.hero.height, alt: story.hero.alt }] } };
}
export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const index = stories.findIndex(s => s.slug === slug); if (index < 0) notFound();
  return <StoryArticle story={stories[index]} next={stories[(index + 1) % stories.length]} />;
}

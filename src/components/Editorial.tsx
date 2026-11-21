import Image from 'next/image';
import { BrandLogo } from './BrandLogo';
import Link from 'next/link';
import { Story, StoryImage } from '@/data/stories';
export function Photo({ image, priority = false, natural = false }: { image: StoryImage; priority?: boolean; natural?: boolean }) {
  return <Image src={image.src} alt={image.alt} width={image.width} height={image.height} priority={priority} sizes="(max-width: 700px) 100vw, (max-width: 1440px) 92vw, 1320px" style={{ objectPosition: image.position }} className={natural ? 'natural-photo' : 'editorial-photo'} />;
}
export function StoryFeature({ story, lead = false, className = '' }: { story: Story; lead?: boolean; className?: string }) {
  const Heading = lead ? 'h1' : 'h2';
  return <article className={`story-feature ${lead ? 'lead-feature' : ''} ${className}`}>
    <Link href={`/stories/${story.slug}`} className="story-link">
      <div className="story-heading"><p className="eyebrow">{story.category}</p><Heading>{story.title}</Heading></div>
      <div className="photo-window"><Photo image={story.hero} priority={lead} /></div>
      <div className="story-caption"><span>{story.name}</span><span className="read-story">READ THE STORY</span></div>
    </Link>
  </article>;
}
export function StoryCard({ story }: { story: Story }) { return <StoryFeature story={story} />; }
export function StorySplitGrid({ stories, className = '' }: { stories: Story[]; className?: string }) {
  return <div className={`story-split ${className}`}>{stories.map(story => <StoryCard key={story.slug} story={story} />)}</div>;
}
export function ProjectCTA() {
  return <section className="project-cta"><p className="eyebrow">YOUR NEXT IDEA STARTS HERE</p><div><h2>LET’S MAKE<br />IT REAL.</h2><div className="cta-copy"><p>A stubborn problem. A first prototype.<br />Something you can’t stop thinking about.</p><Link className="solid-link" href="/contact">START A PROJECT</Link></div></div></section>;
}
export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-top"><Link href="/" className="footer-wordmark" aria-label="Ruhul Engineering home"><BrandLogo /></Link><p>Global in Vision,<br />Local at Heart.</p><nav aria-label="Footer"><Link href="/stories">Stories</Link><Link href="/about">About</Link><Link href="/capabilities">Capabilities</Link><Link href="/contact">Contact</Link></nav><a className="footer-email" href="mailto:ameen@marshall.edu">ameen@marshall.edu</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Ruhul Engineering</span><span>RAJSHAHI, BANGLADESH</span><span>DREAM BIG. BUILD HERE.</span></div></footer>;
}

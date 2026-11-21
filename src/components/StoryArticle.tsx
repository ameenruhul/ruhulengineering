import Link from 'next/link';
import { Story } from '@/data/stories';
import { Photo } from './Editorial';
export function StoryArticle({ story, next }: { story: Story; next: Story }) {
  return <article className="page-shell article">
    <header className="article-heading"><Link href="/stories" className="eyebrow back-link">ALL STORIES</Link><p className="eyebrow">{story.category}</p><h1>{story.title}</h1></header>
    <figure className="article-hero"><Photo image={story.hero} priority natural /><figcaption>{story.hero.alt}</figcaption></figure>
    <div className="article-layout"><aside><p className="eyebrow">{story.name}</p><p>{story.attribution}</p><Link href="/contact" className="text-link">HAVE A RELATED PROJECT?</Link></aside><div className="article-body"><p className="article-lead">{story.summary}</p>{story.sections.map(section => <section key={section.heading}><h2>{section.heading}</h2><p>{section.text}</p></section>)}<div className="source-note"><p className="eyebrow">FROM THE FOUNDER’S JOURNAL</p><p>This editorial is based on Ruhul Ameen’s published project account. Project descriptions and reported outcomes are attributed to that source.</p><a className="text-link" href={story.source} target="_blank" rel="noreferrer">READ THE ORIGINAL ARTICLE <span className="sr-only">(opens in a new tab)</span></a></div></div></div>
    {story.gallery.length > 0 && <section className="gallery-section" aria-label="Project photographs and process"><p className="eyebrow">FROM THE WORKBENCH & THE FIELD</p><div className="article-gallery">{story.gallery.map(image => <figure key={image.src}><Photo image={image} natural /><figcaption>{image.alt}</figcaption></figure>)}</div></section>}
    <div className="next-story"><p className="eyebrow">THE NEXT STORY</p><Link href={`/stories/${next.slug}`}><h2>{next.title}</h2><span className="text-link">KEEP READING</span></Link></div>
  </article>;
}

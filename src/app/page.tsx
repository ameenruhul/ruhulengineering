import Link from 'next/link';
import { StoryFeature, StorySplitGrid, ProjectCTA } from '@/components/Editorial';
import { stories } from '@/data/stories';
export default function Home() {
  return <div className="page-shell home">
    <StoryFeature story={stories[0]} lead />
    <div className="journal-intro"><p className="eyebrow">THE RUHUL ENGINEERING JOURNAL</p><p>Real problems. Curious minds. Things we built.<br />An ongoing story, from Bangladesh.</p></div>
    <StorySplitGrid stories={[stories[1], stories[2]]} className="asymmetric" />
    <StoryFeature story={stories[4]} className="wide-feature" />
    <StorySplitGrid stories={[stories[3], stories[5]]} className="second-split" />
    <div className="all-stories"><Link className="text-link" href="/stories">EXPLORE ALL STORIES</Link></div>
    <section className="studio-intro"><p className="eyebrow">AN INDEPENDENT ENGINEERING STUDIO</p><div><h2>DREAM BIG.<br />BUILD HERE.</h2><div><p>Engineering born for Bangladesh.<br />Ready for the world.</p><p>We turn real-world questions into hardware, connected systems and software. Rooted in Rajshahi, driven by the belief that useful technology should be built close to the people who need it.</p><div className="inline-links"><Link className="text-link" href="/about">MEET THE STUDIO</Link><Link className="text-link" href="/capabilities">OUR CAPABILITIES</Link></div></div></div></section>
    <ProjectCTA />
  </div>;
}

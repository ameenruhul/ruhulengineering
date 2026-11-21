import type { Metadata } from 'next';
import { StoryIndex } from '@/components/StoryIndex';
import { ProjectCTA } from '@/components/Editorial';
export const metadata: Metadata = { title: 'The stories', description: 'Dream projects, field engineering and the maker origins of Ruhul Engineering.' };
export default function Stories() { return <div className="page-shell"><header className="page-heading"><p className="eyebrow">THE JOURNAL</p><h1>BUILT HERE.<br />STORIES FROM THE FIELD.</h1><p>Prototypes, experiments and the people behind them.</p></header><StoryIndex /><ProjectCTA /></div>; }

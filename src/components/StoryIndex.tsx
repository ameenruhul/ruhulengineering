'use client';
import { useState } from 'react';
import { categories, stories } from '@/data/stories';
import { StoryCard } from './Editorial';
export function StoryIndex() {
  const [selected, setSelected] = useState<string>('All stories');
  const filtered = selected === 'All stories' ? stories : stories.filter(s => s.group === selected);
  return <><div className="filters" role="group" aria-label="Filter stories by category">{categories.map(category => <button key={category} aria-pressed={selected === category} onClick={() => setSelected(category)}>{category}</button>)}</div><p className="sr-only" role="status">{filtered.length} stories shown</p><div className="story-index">{filtered.map(story => <StoryCard key={story.slug} story={story} />)}</div></>;
}

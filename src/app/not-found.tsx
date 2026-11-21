import Link from 'next/link';
export default function NotFound() { return <div className="page-shell not-found"><p className="eyebrow">404 / A WRONG TURN</p><h1>BACK TO<br />THE WORKBENCH.</h1><p>We couldn’t find that page. There are more stories to explore.</p><Link className="solid-link" href="/stories">EXPLORE THE STORIES</Link></div>; }

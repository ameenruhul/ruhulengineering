'use client';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
const links = [['/stories', 'The stories'], ['/about', 'The studio'], ['/capabilities', 'What we build'], ['/contact', 'Start a project']];
export function SiteHeader() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  function close() { dialog.current?.close(); trigger.current?.focus(); }
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <button ref={trigger} className="menu-trigger" aria-label="Open navigation menu" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><span className="hamburger"><i /><i /></span><span className="menu-label">MENU</span></button>
      <Link className="wordmark" href="/" aria-label="Ruhul Engineering home"><BrandLogo /></Link>
      <nav className="header-links" aria-label="Primary"><Link href="/stories" aria-current={pathname === '/stories' ? 'page' : undefined}>PROJECTS</Link><Link className="project-link" href="/contact">START A PROJECT</Link></nav>
    </header>
    <dialog ref={dialog} className="menu-dialog" aria-labelledby="menu-title" onClick={e => { if (e.target === dialog.current) close(); }}>
      <div className="menu-top"><span id="menu-title" className="eyebrow">RUHUL ENGINEERING</span><button onClick={close} aria-label="Close navigation menu" className="close-menu">CLOSE <span aria-hidden="true">×</span></button></div>
      <nav aria-label="Expanded navigation">{links.map(([href, label]) => <Link key={href} href={href} onClick={close} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}</nav>
      <div className="menu-bottom"><p>Dream big. Build here.</p><span className="eyebrow">RAJSHAHI, BANGLADESH</span></div>
    </dialog>
  </>;
}

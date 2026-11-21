'use client';
import { useState } from 'react';
export function EnquiryForm() {
  const [prepared, setPrepared] = useState(false);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); const data = new FormData(event.currentTarget);
    const subject = `Project enquiry — ${data.get('name')}`;
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nArea: ${data.get('area')}\n\n${data.get('message')}\n\nSent from the Ruhul Engineering website.`;
    window.location.href = `mailto:ameen@marshall.edu?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; setPrepared(true);
  }
  return <form className="enquiry-form" onSubmit={submit}><div className="form-row"><label>Your name<input autoComplete="name" name="name" required maxLength={100} placeholder="Name" /></label><label>Email address<input type="email" name="email" autoComplete="email" required maxLength={180} placeholder="you@example.com" /></label></div><label>What are you working on?<select name="area" defaultValue="Not sure yet"><option>Not sure yet</option><option>Electronics & PCB design</option><option>IoT, automation & control</option><option>Edge AI & computer vision</option><option>Software & dashboards</option><option>A little of everything</option></select></label><label>Tell us about your idea<textarea name="message" required minLength={15} maxLength={2500} rows={6} placeholder="The problem, where it happens, and what you have in mind. A rough budget or timeline is helpful too." /></label><p className="form-help">This opens a draft in your email app. Review it and press send there. Nothing is submitted from this website.</p><button type="submit" className="solid-link">OPEN EMAIL DRAFT</button>{prepared && <p role="status" className="form-status">Email draft requested. If your email app did not open, write directly to <a href="mailto:ameen@marshall.edu">ameen@marshall.edu</a>. No message has been sent by this website.</p>}</form>;
}

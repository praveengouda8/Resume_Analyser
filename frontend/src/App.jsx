import { useState } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { profile, projects, skills } from './data';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function Layout({ children }) {
  return <div className="resume-shell"><header className="masthead"><Link className="monogram" to="/">PK</Link><nav aria-label="Resume sections"><a href="/#summary">Summary</a><a href="/#experience">Experience</a><a href="/#skills">Skills</a><a href="/#contact">Contact</a></nav></header>{children}<footer className="resume-footer"><span>{profile.name}</span><span>{profile.location}</span><a href={`mailto:${profile.email}`}>{profile.email}</a></footer></div>;
}

function DownloadResume() {
  const resume = `%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Count 1/Kids[3 0 R]>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Contents 4 0 R/Resources<< /Font<</F1 5 0 R>>>>>>endobj\n4 0 obj<</Length 190>>stream\nBT /F1 28 Tf 72 700 Td (Praveen Kumar) Tj /F1 14 Tf 0 -32 Td (Full-stack developer) Tj 0 -24 Td (React | Node | Express | Supabase | AWS) Tj ET\nendstream\nendobj\n5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF`;
  const url = URL.createObjectURL(new Blob([resume], { type: 'application/pdf' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Praveen-gouda-Resume.pdf';
  anchor.click();
  URL.revokeObjectURL(url);
}

function Rule({ weight = 'light' }) { return <hr className={`rule ${weight}`} />; }
function SectionHeading({ number, title }) { return <div className="section-heading"><span>{number}</span><h2>{title}</h2></div>; }

function Summary() {
  return <section className="resume-section summary" id="summary"><SectionHeading number="01" title="Profile" /><div className="summary-content"><div><p className="intro">{profile.intro}</p><p className="summary-copy">{profile.about}</p><div className="actions"><button className="button" onClick={DownloadResume}>Download resume ↓</button><a className="text-link" href={`mailto:${profile.email}`}>Start a conversation ↗</a></div></div><img src="/assets/profile.svg" alt="Minimal portrait of Praveen Kumar" /></div></section>;
}

function Experience() {
  return <section className="resume-section" id="experience"><SectionHeading number="02" title="Experience" /><div className="experience-list">{projects.map((project) => <article className="experience-item" key={project.number}><div className="experience-date">{project.number}</div><div><h3>{project.title}</h3><p>{project.description}</p><span>{project.stack}</span></div><a href={project.link} aria-label={`View ${project.title}`}>↗</a></article>)}</div></section>;
}

function Skills() {
  return <section className="resume-section" id="skills"><SectionHeading number="03" title="Skills" /><div className="skills-grid">{skills.map((group) => <div className="skill-group" key={group.label}><h3>{group.label}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}</div></section>;
}

function Education() {
  return <section className="resume-section education" id="education"><SectionHeading number="04" title="Education" /><div className="education-copy"><div><h3>Computer Science &amp; Engineering</h3><p>Foundations in software development, systems thinking, and problem solving.</p></div><div><h3>Continuous practice</h3><p>Building with modern JavaScript, cloud services, and production-minded APIs.</p></div></div></section>;
}

function Contact() {
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);
  async function submit(event) {
    event.preventDefault(); setSending(true); setStatus({ type: '', text: '' });
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    try {
      const response = await fetch(`${API_URL}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(form)) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Something went wrong.');
      setStatus({ type: 'success', text: 'Thanks. Your message is on its way.' }); formElement.reset();
    } catch (error) { setStatus({ type: 'error', text: error.message || 'Unable to send your message right now.' }); } finally { setSending(false); }
  }
  return <section className="resume-section contact" id="contact"><SectionHeading number="05" title="Correspondence" /><div className="contact-layout"><p>Have a product, problem, or idea in mind? Send a note.</p><form onSubmit={submit}><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" type="email" required placeholder="you@company.com" /></label><label>Message<textarea name="message" required rows="4" placeholder="Tell me a little about the work..." /></label><button className="button" disabled={sending}>{sending ? 'Sending...' : 'Send message ↗'}</button>{status.text && <p className={`form-status ${status.type}`} role="status">{status.text}</p>}</form></div></section>;
}

function Home() {
  return <main><header className="identity"><p className="identity-kicker">Curriculum vitae · Full-stack developer</p><h1>{profile.name}</h1><p className="identity-meta">{profile.role} · {profile.location} · {profile.email}</p></header><Rule weight="heavy" /><Summary /><Rule /><Experience /><Rule weight="medium" /><Skills /><Rule /><Education /><Rule weight="medium" /><Contact /></main>;
}

function App() { return <BrowserRouter><Layout><Routes><Route path="*" element={<Home />} /></Routes></Layout></BrowserRouter>; }
export default App;

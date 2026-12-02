import { useEffect, useState } from 'react'
import { ArrowDown, ArrowDownToLine, ArrowUpRight, Check, Copy, Menu, X } from 'lucide-react'
import { experience, featuredProjects, focusTags, navigation, profile, projects, sectionCopy, skillGroups, uiCopy } from './data/content'
const visibleProjects = projects.filter((project) => !project.hidden)

function SocialIcon({ kind }: { kind: 'github' | 'linkedin' }) {
  if (kind === 'github') return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.23.71-1.51-2.48-.28-5.1-1.24-5.1-5.53 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.67.11 2.96.72.78 1.16 1.78 1.16 3.01 0 4.3-2.62 5.24-5.11 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" /></svg>
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.97V9.2h2.96v9.55ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.85h-2.96V14.1c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.73H9.5V9.2h2.84v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.57 1.97 3.57 4.53v5.26Z" /></svg>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.12 })
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return <>
    <a className="skip-link" href="#main">{uiCopy.skipToContent}</a>
    <header className="site-header">
      <a href="#top" className="wordmark" aria-label={uiCopy.homeLabel}><span className="wordmark-mark">✳</span><span>{profile.firstName.toUpperCase()}<br />{profile.lastName.toUpperCase()}</span></a>
      <nav className="desktop-nav" aria-label={uiCopy.mainNavigation}>{navigation.map(({ label, href }) => <a key={label} href={href}>{label}</a>)}</nav>
      <a className="hire-button" href="#contact">{uiCopy.hireMe} <ArrowUpRight size={14} aria-hidden="true" /></a>
      <button className="menu-button" type="button" aria-label={menuOpen ? uiCopy.closeMenu : uiCopy.openMenu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      {menuOpen && <nav className="mobile-nav" aria-label={uiCopy.mobileNavigation}>{navigation.map(({ label, href }) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={20} /></a>)}</nav>}
    </header>

    <main id="main">
      <section className="hero wrap" id="top" aria-labelledby="hero-title">
        <div className="hero-copy" data-reveal>
          <h1 id="hero-title">{uiCopy.heroTitle[0]}<br />{uiCopy.heroTitle[1]}<br />{uiCopy.heroTitle[2]}</h1>
          <svg className="zigzag" viewBox="0 0 250 12" aria-hidden="true"><path d="M1 6h8l5-4 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 4h8" /></svg>
          <div className="stats">{profile.stats.map((stat) => <div className={`stat stat-${stat.kind}`} key={stat.label}>{stat.kind === 'github' ? <a className="stat-github-link" href={stat.href} target={stat.target} rel={stat.rel} aria-label={stat.ariaLabel}><div className="stat-number"><strong>{stat.value}</strong></div><span className="stat-caption">{stat.label}<ArrowUpRight size={11} aria-hidden="true" /></span></a> : <><div className="stat-number"><strong>{stat.value}</strong><a className="stat-scroll-button" href={stat.href} aria-label={stat.ariaLabel}><ArrowDown size={12} aria-hidden="true" /></a></div><span className="stat-caption">{stat.label}</span></>}</div>)}</div>
        </div>
        <div className="hero-photo" data-reveal>
          <div className="photo-halo"><picture><source srcSet="/images/profile-round.webp" type="image/webp" /><img src="/images/profile-round.png" alt={uiCopy.photoAlt} width="1200" height="1200" fetchPriority="high" /></picture></div>
        </div>
        <div className="hero-intro" data-reveal><span className="asterisk" aria-hidden="true">*</span><p>{profile.intro}</p><div className="social-row"><a className="social-button" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label={uiCopy.socialGitHub}><SocialIcon kind="github" /></a><a className="social-button" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={uiCopy.socialLinkedIn}><SocialIcon kind="linkedin" /></a><a className="social-button" href={`mailto:${profile.email}`} aria-label={uiCopy.email}><span aria-hidden="true">@</span></a><a className="social-button" href="/Kashyap_Majumdar_Resume.pdf" target="_blank" rel="noopener noreferrer" aria-label={uiCopy.openResume}><ArrowDownToLine size={17} /></a></div></div>
      </section>

      <div className="hero-strip wrap" data-reveal><div className="focus-tags"><span className="strip-star">*</span>{focusTags.map((tag) => <span className="orange-tag" key={tag}>{tag}</span>)}</div><div className="availability"><span>* {uiCopy.openToWork}</span><strong>{profile.location} <span aria-hidden="true">&middot;</span> {profile.availability}</strong></div></div>

      <section className="section wrap" id="about" aria-labelledby={sectionCopy.about.id}>
        <SectionHeading {...sectionCopy.about} />
        <div className="about-grid"><div className="about-copy" data-reveal>{profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="education" data-reveal><h3>{uiCopy.education}</h3>{profile.education.map((item) => <article className="education-item" key={item.school}><div className="education-top"><strong>{item.degree}</strong><span>{item.dates}</span></div><p>{item.school}</p><small>{item.detail}</small></article>)}</div></div>
      </section>

      <section className="section section-tinted" id="experience" aria-labelledby={sectionCopy.experience.id}><div className="wrap"><SectionHeading {...sectionCopy.experience} /><div className="timeline">{experience.map((item) => <article className="timeline-item" key={`${item.org}-${item.role}`} data-reveal><div className="timeline-marker" /><div className="timeline-heading"><div><h3>{item.role}</h3><p>{item.org} <span aria-hidden="true">&middot;</span> {item.location}</p></div><time>{item.dates}</time></div><ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul><div className="chip-row">{item.skills.map((skill) => <span className="chip" key={skill}>{skill}</span>)}</div></article>)}</div></div></section>

      <section className="section wrap" id="projects" aria-labelledby={sectionCopy.projects.id}><SectionHeading {...sectionCopy.projects} /><div className="featured-grid">{featuredProjects.map((project, index) => <article className={`featured-card featured-${index + 1}`} key={project.title} data-reveal><div className="card-number">0{index + 1}</div><h3>{project.title}</h3><p>{project.description}</p><div className="project-footer"><div className="tag-row">{project.tags.map((tag) => <span className="chip" key={tag}>{tag}</span>)}</div>{project.href ? <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">{uiCopy.viewProject} <ArrowUpRight size={16} /></a> : <span className="project-label">{project.label}</span>}</div></article>)}</div><h3 className="subsection-title">{uiCopy.moreProjects}</h3><div className="projects-grid">{visibleProjects.map((project) => <article className="project-card" key={project.title} data-reveal><div className="project-card-title"><h4>{project.title}</h4><a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={uiCopy.viewProjectOnGitHub.replace('{project}', project.title)}><SocialIcon kind="github" /></a></div><p>{project.description}</p><div className="project-footer"><div className="tag-row">{project.tags.map((tag) => <span className="chip" key={tag}>{tag}</span>)}</div>{project.live && <a className="live-link" href={project.live} target="_blank" rel="noopener noreferrer">{uiCopy.liveProject} <ArrowUpRight size={13} /></a>}</div></article>)}</div></section>

      <section className="section section-tinted" id="skills" aria-labelledby={sectionCopy.skills.id}><div className="wrap"><SectionHeading {...sectionCopy.skills} /><div className="skill-grid">{skillGroups.map((group) => <div className="skill-group" key={group.title} data-reveal><h3>{group.title}</h3><div className="tag-row">{group.skills.map((skill) => <span className="chip" key={skill}>{skill}</span>)}</div></div>)}</div></div></section>

      <section className="section wrap" id="resume" aria-labelledby={sectionCopy.resume.id}><SectionHeading {...sectionCopy.resume} /><div className="resume-actions"><a className="hire-button resume-button" href="/Kashyap_Majumdar_Resume.pdf" download><ArrowDownToLine size={16} />{uiCopy.downloadResume}</a><a className="text-link" href="/Kashyap_Majumdar_Resume.pdf" target="_blank" rel="noopener noreferrer">{uiCopy.openResumeLink} <ArrowUpRight size={16} /></a></div><div className="resume-preview"><object data="/Kashyap_Majumdar_Resume.pdf" type="application/pdf" aria-label={uiCopy.resumePreviewLabel}><p>{uiCopy.pdfFallback} <a href="/Kashyap_Majumdar_Resume.pdf">{uiCopy.openResumeLink}</a>.</p></object></div></section>

      <section className="contact-section" id="contact" aria-labelledby={sectionCopy.contact.id}><div className="wrap contact-wrap"><SectionHeading {...sectionCopy.contact} /><div className="contact-main"><div className="email-line"><a href={`mailto:${profile.email}`}>{profile.email}</a><button type="button" className="copy-button" onClick={copyEmail} aria-label={uiCopy.copyEmail}>{copied ? <Check /> : <Copy />}</button></div><a className="phone-link" href={`tel:${profile.phone.replace(/[ -]/g, '')}`}>{profile.phone}</a><div className="contact-social"><a className="hire-button" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><SocialIcon kind="linkedin" />{uiCopy.socialLinkedIn} <ArrowUpRight size={14} /></a><a className="hire-button" href={profile.github} target="_blank" rel="noopener noreferrer"><SocialIcon kind="github" />{uiCopy.socialGitHub} <ArrowUpRight size={14} /></a></div></div></div>{copied && <div className="toast" role="status">{uiCopy.emailCopied}</div>}</section>
    </main>

    <footer className="site-footer wrap"><a href="#top" className="wordmark footer-mark"><span className="wordmark-mark">✳</span><span>{profile.firstName.toUpperCase()}<br />{profile.lastName.toUpperCase()}</span></a><p>{uiCopy.footerCopyright}</p><div className="footer-end"><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label={uiCopy.socialGitHub}><SocialIcon kind="github" /></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={uiCopy.socialLinkedIn}><SocialIcon kind="linkedin" /></a><a href="#top" className="back-top">{uiCopy.backToTop}</a></div></footer>
  </>
}

function SectionHeading({ number, label, title, id }: { number: string; label: string; title: string; id: string }) {
  return <div className="section-heading" data-reveal><span>{number} / {label}</span><h2 id={id}>{title}</h2></div>
}

export default App

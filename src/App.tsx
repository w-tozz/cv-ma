import { type ReactNode, useMemo, useState } from 'react'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  Code2,
  ExternalLink,
  GitBranch,
  Globe2,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Moon,
  PanelsTopLeft,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  X,
} from 'lucide-react'
import { cvData, type DetailBlock, type ProjectItem, type TimelineItem } from './data/cvData'
import './styles.css'

function App() {
  const [detailMode, setDetailMode] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  const normalizedQuery = normalize(query)
  const filteredExperience = useMemo(
    () =>
      cvData.experience.filter((item) =>
        matchesQuery(
          [
            item.title,
            item.organization,
            item.period,
            item.summary,
            ...item.bullets,
            ...item.tags,
            ...item.details.map((detail) => `${detail.title} ${detail.text}`),
          ],
          normalizedQuery,
        ),
      ),
    [normalizedQuery],
  )
  const filteredProjects = useMemo(
    () =>
      cvData.projects.filter((project) =>
        matchesQuery(
          [
            project.name,
            project.type,
            project.summary,
            project.impact,
            ...project.tags,
            ...project.details.map((detail) => `${detail.title} ${detail.text}`),
          ],
          normalizedQuery,
        ),
      ),
    [normalizedQuery],
  )
  const filteredSkills = useMemo(
    () =>
      cvData.skills.filter((group) =>
        matchesQuery([group.title, ...group.skills], normalizedQuery),
      ),
    [normalizedQuery],
  )

  const resultCount = filteredExperience.length + filteredProjects.length + filteredSkills.length

  function handlePrint() {
    setDetailMode(true)
    window.setTimeout(() => window.print(), 80)
  }

  return (
    <div className="app" data-theme={theme}>
      <header className="topbar">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">{cvData.identity.initials}</span>
          <span>
            <strong>{cvData.identity.name}</strong>
            <small>{cvData.domain}</small>
          </span>
        </a>

        <button
          className="icon-button mobile-only"
          type="button"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          title={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={menuOpen ? 'nav is-open' : 'nav'} aria-label="Navigation principale">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="top-actions">
          <button
            className="icon-button"
            type="button"
            title={theme === 'light' ? 'Mode sombre' : 'Mode clair'}
            aria-label={theme === 'light' ? 'Activer le mode sombre' : 'Activer le mode clair'}
            onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            className={detailMode ? 'tool-button is-active' : 'tool-button'}
            type="button"
            onClick={() => setDetailMode((current) => !current)}
          >
            <Layers3 size={18} />
            <span>{detailMode ? 'Détails ouverts' : 'Vue rapide'}</span>
          </button>
          <button
            className="icon-button"
            type="button"
            title="Imprimer"
            aria-label="Imprimer"
            onClick={handlePrint}
          >
            <Printer size={18} />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">
              <Sparkles size={16} />
              CV interactif
            </p>
            <h1>{cvData.identity.name}</h1>
            <p className="role">{cvData.identity.role}</p>
            <p className="pitch">{cvData.identity.pitch}</p>
            <div className="hero-meta">
              <span>
                <MapPin size={16} />
                {cvData.identity.location}
              </span>
              <span>
                <ShieldCheck size={16} />
                {cvData.identity.availability}
              </span>
            </div>
            <div className="hero-actions">
              <a className="primary-action" href="#contact">
                <Mail size={18} />
                Contact
              </a>
              <button className="secondary-action" type="button" onClick={handlePrint}>
                <Printer size={18} />
                Imprimer
              </button>
              <a className="secondary-action" href="https://github.com/w-tozz" target="_blank" rel="noreferrer">
                <GitBranch size={18} />
                GitHub
              </a>
            </div>
          </div>

          <figure className="hero-visual">
            <img src={cvData.heroImage.src} alt={cvData.heroImage.alt} />
            <figcaption>{cvData.heroImage.credit}</figcaption>
          </figure>
        </section>

        <section className="utility-band" aria-label="Recherche et indicateurs">
          <label className="search-box">
            <Search size={18} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filtrer le CV"
            />
          </label>
          <div className="result-pill">
            <Target size={18} />
            {query ? `${resultCount} résultats` : 'Lecture complète'}
          </div>
          <div className="link-row">
            {cvData.links.map((link) => (
              <SmartLink key={link.href} link={link} />
            ))}
          </div>
        </section>

        <section id="profil" className="content-band">
          <SectionHeader
            icon={<PanelsTopLeft size={20} />}
            kicker="Profil"
            title="Ce que la première lecture doit retenir"
            intro="Une synthèse courte pour orienter la conversation, suivie de preuves et détails lorsque nécessaire."
          />
          <div className="metric-grid">
            {cvData.metrics.map((metric) => (
              <article className="metric-card" key={metric.value}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </article>
            ))}
          </div>
          <div className="strength-layout">
            <div className="image-strip">
              <img src={cvData.sectionImages.collaboration.src} alt={cvData.sectionImages.collaboration.alt} />
            </div>
            <div className="strength-list">
              {cvData.strengths.map((strength) => (
                <div className="strength-item" key={strength}>
                  <Sparkles size={17} />
                  <p>{strength}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="content-band alt-band">
          <SectionHeader
            icon={<BriefcaseBusiness size={20} />}
            kicker="Expérience"
            title="Parcours et responsabilités"
            intro="Les cartes se lisent en résumé; les volets ouvrent le contexte, l’impact et les informations techniques."
          />
          <div className="timeline">
            {filteredExperience.length > 0 ? (
              filteredExperience.map((item) => (
                <ExperienceCard key={`${item.title}-${item.period}`} item={item} expanded={detailMode} />
              ))
            ) : (
              <EmptyState />
            )}
          </div>
        </section>

        <section id="projets" className="content-band">
          <SectionHeader
            icon={<Code2 size={20} />}
            kicker="Projets"
            title="Réalisations et preuves de travail"
            intro="Chaque projet peut contenir une lecture publique, puis des précisions adaptées aux recruteurs techniques."
          />
          <div className="project-grid">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                <ProjectCard key={project.name} project={project} expanded={detailMode} />
              ))
            ) : (
              <EmptyState />
            )}
          </div>
        </section>

        <section id="competences" className="content-band alt-band">
          <SectionHeader
            icon={<GraduationCap size={20} />}
            kicker="Compétences"
            title="Domaines de contribution"
            intro="Une vue compacte des compétences, outils et angles de travail à adapter selon les opportunités ciblées."
          />
          <div className="skills-grid">
            {filteredSkills.length > 0 ? (
              filteredSkills.map((group) => (
                <article className="skill-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <TagList tags={group.skills} />
                </article>
              ))
            ) : (
              <EmptyState />
            )}
          </div>
        </section>

        <section id="formation" className="content-band">
          <SectionHeader
            icon={<CalendarDays size={20} />}
            kicker="Formation"
            title="Formation, langues et éléments complémentaires"
            intro="Cette zone est prévue pour les informations formelles qui complètent le parcours."
          />
          <div className="education-grid">
            {cvData.education.map((item) => (
              <article className="simple-card" key={item}>
                <GraduationCap size={18} />
                <p>{item}</p>
              </article>
            ))}
          </div>
          <div className="principles">
            {cvData.principles.map((principle) => (
              <span key={principle}>{principle}</span>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-band">
          <div>
            <p className="eyebrow">
              <Globe2 size={16} />
              Contact
            </p>
            <h2>Un CV vivant, prêt à être enrichi avec tes données finales.</h2>
            <p>
              Le site est déjà déployable. Les textes personnels exacts, liens publics, expériences,
              diplômes et preuves peuvent être remplacés dans le fichier de données sans retoucher
              la mise en page.
            </p>
          </div>
          <div className="contact-actions">
            {cvData.links.map((link) => (
              <SmartLink key={link.href} link={link} variant="large" />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

const navItems = [
  { href: '#profil', label: 'Profil' },
  { href: '#experience', label: 'Expérience' },
  { href: '#projets', label: 'Projets' },
  { href: '#competences', label: 'Compétences' },
  { href: '#formation', label: 'Formation' },
  { href: '#contact', label: 'Contact' },
]

function SectionHeader({
  icon,
  kicker,
  title,
  intro,
}: {
  icon: ReactNode
  kicker: string
  title: string
  intro: string
}) {
  return (
    <div className="section-header">
      <p className="eyebrow">
        {icon}
        {kicker}
      </p>
      <h2>{title}</h2>
      <p>{intro}</p>
    </div>
  )
}

function ExperienceCard({ item, expanded }: { item: TimelineItem; expanded: boolean }) {
  return (
    <article className="timeline-card">
      <div className="timeline-date">{item.period}</div>
      <div className="timeline-body">
        <div className="card-heading">
          <div>
            <h3>{item.title}</h3>
            <p>
              {item.organization} · {item.location}
            </p>
          </div>
        </div>
        <p className="card-summary">{item.summary}</p>
        <ul className="bullet-list">
          {item.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <TagList tags={item.tags} />
        <DetailList details={item.details} expanded={expanded} />
      </div>
    </article>
  )
}

function ProjectCard({ project, expanded }: { project: ProjectItem; expanded: boolean }) {
  return (
    <article className="project-card">
      <div className="card-heading">
        <div>
          <p className="project-type">{project.type}</p>
          <h3>{project.name}</h3>
        </div>
        {project.link ? <SmartLink link={project.link} compact /> : null}
      </div>
      <p className="card-summary">{project.summary}</p>
      <p className="impact">{project.impact}</p>
      <TagList tags={project.tags} />
      <DetailList details={project.details} expanded={expanded} />
    </article>
  )
}

function DetailList({ details, expanded }: { details: DetailBlock[]; expanded: boolean }) {
  return (
    <div className="detail-stack">
      {details.map((detail) => (
        <details key={detail.title} className="detail-panel" open={expanded || undefined}>
          <summary>
            <span>{detail.title}</span>
            <ChevronDown size={18} />
          </summary>
          <p>{detail.text}</p>
        </details>
      ))}
    </div>
  )
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="tag-list">
      {tags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  )
}

function SmartLink({
  link,
  variant = 'default',
  compact = false,
}: {
  link: { label: string; value: string; href: string }
  variant?: 'default' | 'large'
  compact?: boolean
}) {
  const isExternal = link.href.startsWith('http')
  return (
    <a
      className={compact ? 'smart-link is-compact' : `smart-link ${variant === 'large' ? 'is-large' : ''}`}
      href={link.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
    >
      <span>
        <small>{link.label}</small>
        {!compact ? <strong>{link.value}</strong> : null}
      </span>
      {isExternal ? <ArrowUpRight size={18} /> : <ExternalLink size={18} />}
    </a>
  )
}

function EmptyState() {
  return (
    <div className="empty-state">
      <Search size={18} />
      <p>Aucun élément ne correspond à ce filtre.</p>
    </div>
  )
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function matchesQuery(values: string[], normalizedQuery: string) {
  if (!normalizedQuery) {
    return true
  }

  return normalize(values.join(' ')).includes(normalizedQuery)
}

export default App

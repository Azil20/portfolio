import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  ChevronDown,
  Copy,
  Download,
  GraduationCap,
  Loader2,
  Mail,
  Phone,
  Send
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import Footer from '../components/Footer';
import ProjectSheet from '../components/ProjectSheet';
import { CERTIFICATIONS, CV, EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE, PHONE_HREF, getAge } from '../data/profile';
import { PROJECTS } from '../data/projects';

const EASE = [0.16, 1, 0.3, 1] as const;

function SectionHeader({ section, className = '' }: { section: 'journey' | 'projects' | 'skills' | 'faq' | 'contact'; className?: string }) {
  const { t } = useTranslation();
  return (
    <motion.div
      className={`section-header ${className}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <span className="section-eyebrow">{t(`${section}.eyebrow`)}</span>
      <h2 className="section-title">{t(`${section}.title`)}</h2>
      <p className="text-muted section-desc">{t(`${section}.description`)}</p>
    </motion.div>
  );
}

export default function Home() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language.startsWith('fr') ? 'fr' : 'en';

  // An open project lives in the URL (?project=bma), so it can be shared and the back button closes it
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const openProject = PROJECTS.find((p) => p.id === searchParams.get('project'));
  const projectLink = (id: string) => ({ to: { search: `?project=${id}` }, state: { fromPage: true } });
  const closeProject = () => (location.state?.fromPage ? navigate(-1) : navigate('/', { replace: true }));

  const [previewId, setPreviewId] = useState(PROJECTS[0].id);

  useEffect(() => {
    document.title = openProject ? `${t(`projects.items.${openProject.id}.title`)} | Mohamed Azil` : t('meta.title');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
  }, [openProject, t]);

  // The browser looks for #section before React has drawn it
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }).catch(() => setCopiedEmail(false));
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setFormStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          // Read by its full name: any other form makes Vite publish every VITE_ variable
          access_key: (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '').trim(),
          name: formState.name.trim(),
          email: formState.email.trim(),
          subject: formState.subject.trim() || `Nouveau message de ${formState.name.trim()} (Portfolio Mohamed Azil)`,
          message: formState.message.trim(),
          from_name: formState.name.trim()
        })
      });
      const data = await response.json();
      if (!data.success) throw new Error(data.message);
      setFormStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setFormStatus('idle'), 6000);
    } catch (error) {
      console.warn('Contact form failed', error);
      setFormStatus('error');
    }
  };

  const mailtoFallback = `mailto:${EMAIL}?subject=${encodeURIComponent(formState.subject.trim() || 'Contact Portfolio Mohamed Azil')}&body=${encodeURIComponent(`${formState.message.trim()}\n\n${formState.name.trim()} (${formState.email.trim()})`)}`;

  const [timelineFilter, setTimelineFilter] = useState<'all' | 'education' | 'internship'>('all');

  const journeyItems = [
    {
      id: 'm2',
      category: 'education',
      categoryLabel: t('journey.items.m2.categoryLabel'),
      period: t('journey.items.m2.period'),
      role: t('journey.items.m2.role'),
      institution: t('journey.items.m2.institution'),
      icon: <GraduationCap size={20} />,
      description: t('journey.items.m2.description'),
      skills: ['Deep Learning', 'Machine Learning', 'NLP', 'Transformers', 'Hadoop & Spark', 'PyTorch', 'Scikit-Learn', t('journey.items.m2.pfeSkill')]
    },
    {
      id: 'abhoer',
      category: 'internship',
      categoryLabel: t('journey.items.abhoer.categoryLabel'),
      period: t('journey.items.abhoer.period'),
      role: t('journey.items.abhoer.role'),
      institution: t('journey.items.abhoer.institution'),
      icon: <Briefcase size={20} />,
      description: t('journey.items.abhoer.description'),
      skills: ['Windows Server 2012', 'Active Directory', 'DNS / DHCP', 'VPN', t('journey.items.abhoer.skillMaintenance'), t('journey.items.abhoer.skillSecurity')]
    },
    {
      id: 'licence',
      category: 'education',
      categoryLabel: t('journey.items.licence.categoryLabel'),
      period: t('journey.items.licence.period'),
      role: t('journey.items.licence.role'),
      institution: t('journey.items.licence.institution'),
      icon: <BookOpen size={20} />,
      description: t('journey.items.licence.description'),
      skills: [t('journey.items.licence.skillAlgo'), t('journey.items.licence.skillSys'), 'C++', 'Java', t('journey.items.licence.skillDb'), t('journey.items.licence.skillRo')]
    },
    {
      id: 'onssa',
      category: 'internship',
      categoryLabel: t('journey.items.onssa.categoryLabel'),
      period: t('journey.items.onssa.period'),
      role: t('journey.items.onssa.role'),
      institution: t('journey.items.onssa.institution'),
      icon: <Briefcase size={20} />,
      description: t('journey.items.onssa.description'),
      skills: [t('journey.items.onssa.skillData'), t('journey.items.onssa.skillExcel'), t('journey.items.onssa.skillSupport'), t('journey.items.onssa.skillMaint')]
    },
    {
      id: 'bts',
      category: 'education',
      categoryLabel: t('journey.items.bts.categoryLabel'),
      period: t('journey.items.bts.period'),
      role: t('journey.items.bts.role'),
      institution: t('journey.items.bts.institution'),
      icon: <Award size={20} />,
      description: t('journey.items.bts.description'),
      skills: [t('journey.items.bts.skillSysNet'), 'Linux / Windows Server', t('journey.items.bts.skillProtocols'), t('journey.items.bts.skillTelecom'), t('journey.items.bts.skillSec')]
    }
  ];

  const educationCount = journeyItems.filter(item => item.category === 'education').length;
  const internshipCount = journeyItems.filter(item => item.category === 'internship').length;
  const filteredJourney = timelineFilter === 'all'
    ? journeyItems
    : journeyItems.filter(item => item.category === timelineFilter);

  const skillGroups = [
    {
      title: t('skills.groups.prog'),
      skills: ['Python', 'C++', 'Java', 'SQL', 'TypeScript', 'JavaScript', 'Bash', 'PHP']
    },
    {
      title: t('skills.groups.ai'),
      skills: ['PyTorch', 'Scikit-Learn', 'Deep Learning', 'Transformers', 'NLP', t('skills.groups.ai_shap'), t('skills.groups.ai_imbalanced'), t('skills.groups.ai_expert')]
    },
    {
      title: t('skills.groups.bigdata'),
      skills: ['Hadoop & Spark', 'Kafka', t('skills.groups.bigdata_dist'), t('skills.groups.bigdata_parallel'), t('skills.groups.bigdata_storage'), t('skills.groups.bigdata_algo'), t('skills.groups.bigdata_ro')]
    },
    {
      title: t('skills.groups.se'),
      skills: ['FastAPI', 'Flask', 'React', 'REST APIs', 'Supabase', 'Tailwind CSS', t('skills.groups.se_sys')]
    },
    {
      title: t('skills.groups.db'),
      skills: [t('skills.groups.db_adv'), 'PostgreSQL', 'MySQL', 'SQLite', 'Supabase']
    },
    {
      title: t('skills.groups.tools_and_languages'),
      skills: ['Linux', 'Git', t('skills.groups.tools_problem'), t('skills.groups.tools_team'), t('skills.groups.lang_ar'), t('skills.groups.lang_fr'), t('skills.groups.lang_en')]
    }
  ];

  const faqs = ['q1', 'q2', 'q3', 'q4', 'q5'].map((id) => ({
    question: t(`faq.items.${id}.question`),
    answer: t(`faq.items.${id}.answer`)
  }));

  return (
    <>
      <main id="top" tabIndex={-1}>
        <section className="hero-section" id="hero">
          <div className="container hero-layout">
            <div className="hero-intro">
              <div className="hero-status-pill">
                <span className="status-indicator-dot pulse"></span>
                <span>{t('hero.status')}</span>
              </div>

              <h1 className="display-title">
                Mohamed <br />
                <span className="chrome-text">Azil</span>
              </h1>

              <p className="text-muted hero-desc">{t('hero.description')}</p>

              <div className="hero-cta-group">
                <a href="#projects" className="btn cursor-target">{t('hero.explore')}</a>
                <a href="#reach-out" className="btn btn-outline cursor-target">{t('hero.contact')}</a>
                <a href={CV[lang].href} download={CV[lang].download} className="hero-cv-link cursor-target">
                  <Download size={16} aria-hidden="true" /> {t('hero.cv')}
                </a>
              </div>
            </div>

            <nav className="hero-index" aria-label={t('hero.index_label')}>
              <div className="hero-index-preview" aria-hidden="true">
                {PROJECTS.map((project) => (
                  <img key={project.id} src={project.image} alt="" loading="lazy" width={1056} height={594} className={previewId === project.id ? 'active' : ''} />
                ))}
              </div>
              <ol>
                {PROJECTS.map((project) => (
                  <li key={project.id}>
                    <Link
                      {...projectLink(project.id)}
                      className={previewId === project.id ? 'active' : ''}
                      onPointerEnter={() => setPreviewId(project.id)}
                      onFocus={() => setPreviewId(project.id)}
                    >
                      <strong>{t(`projects.items.${project.id}.title`)}</strong>
                      <span>{t(`projects.items.${project.id}.tagline`)}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <a href="#experiences" className="hero-scroll" aria-label={t('hero.scroll')}>
            <ArrowDown size={26} aria-hidden="true" />
          </a>
        </section>

        <section className="section" id="experiences">
          <div className="container">
            <SectionHeader section="journey" />

            <div className="timeline-filter-tabs">
              <button
                type="button"
                className={`timeline-tab-btn ${timelineFilter === 'all' ? 'active' : ''}`}
                aria-pressed={timelineFilter === 'all'}
                onClick={() => setTimelineFilter('all')}
              >
                {t('journey.filters.all')} <span className="tab-count-pill">{journeyItems.length}</span>
              </button>
              <button
                type="button"
                className={`timeline-tab-btn ${timelineFilter === 'education' ? 'active' : ''}`}
                aria-pressed={timelineFilter === 'education'}
                onClick={() => setTimelineFilter('education')}
              >
                <GraduationCap size={16} aria-hidden="true" /> {t('journey.filters.education')} ({educationCount})
              </button>
              <button
                type="button"
                className={`timeline-tab-btn ${timelineFilter === 'internship' ? 'active' : ''}`}
                aria-pressed={timelineFilter === 'internship'}
                onClick={() => setTimelineFilter('internship')}
              >
                <Briefcase size={16} aria-hidden="true" /> {t('journey.filters.internship')} ({internshipCount})
              </button>
            </div>

            <div className="timeline-container">
              <AnimatePresence mode="popLayout">
                {filteredJourney.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    className="timeline-item"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    layout
                  >
                    <div className="timeline-marker">
                      <div className="timeline-icon-wrap">
                        {item.icon}
                      </div>
                      {idx < filteredJourney.length - 1 && <div className="timeline-line"></div>}
                    </div>

                    <div className="timeline-content">
                      <div className="timeline-meta">
                        <span className={`timeline-category-badge category-${item.category}`}>
                          {item.categoryLabel}
                        </span>
                        <span className="timeline-period">{item.period}</span>
                        <span className="timeline-institution">{item.institution}</span>
                      </div>
                      <h3 className="timeline-role">{item.role}</h3>
                      <p className="text-muted timeline-desc">{item.description}</p>
                      <div className="tag-cluster">
                        {item.skills.map((skill, sIdx) => (
                          <span key={sIdx} className="tech-badge">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="certifications">
              <h3>{t('journey.certifications.title')}</h3>
              <ul>
                {CERTIFICATIONS.map(({ id, code }) => (
                  <li key={id}>
                    <Award size={20} aria-hidden="true" />
                    <span>{t(`journey.certifications.${id}`)}</span>
                    <span className="text-muted">{code}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section section-tinted" id="projects">
          <div className="container">
            <SectionHeader section="projects" />

            <div className="projects-grid">
              {PROJECTS.map((project, idx) => {
                const key = `projects.items.${project.id}`;
                const title = t(`${key}.title`);
                return (
                  <motion.article
                    key={project.id}
                    className={`project-card ${idx === 0 ? 'featured' : ''}`}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.52, delay: (idx % 2) * 0.08, ease: EASE }}
                  >
                    <div className="project-card-media">
                      <img src={project.image} alt="" loading="lazy" decoding="async" width={1056} height={594} />
                    </div>
                    <div className="project-card-body">
                      <p className="project-meta">{t(`${key}.badge`)} · {t(`${key}.team`)}</p>
                      <h3 className="project-title">
                        <Link {...projectLink(project.id)} className="project-card-link">{title}</Link>
                      </h3>
                      <p className="project-tagline">{t(`${key}.tagline`)}</p>
                      <p className="project-description">{t(`${key}.description`)}</p>
                      <ul className="tag-cluster" aria-label="Stack">
                        {project.tags.slice(0, 4).map((tag) => <li key={tag} className="tech-badge">{tag}</li>)}
                      </ul>
                      <div className="project-card-footer">
                        <span className="project-card-open" aria-hidden="true">{t('projects.open')} <ArrowUpRight size={16} /></span>
                        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="project-card-github" aria-label={t('projects.github_label', { name: title })} title={t('projects.github')}>
                          <GithubIcon size={18} />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container">
            <SectionHeader section="skills" />

            <div className="skills-grid">
              {skillGroups.map((group, idx) => (
                <motion.div
                  key={group.title}
                  className="skill-category-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.48, delay: (idx % 3) * 0.07, ease: EASE }}
                >
                  <h3 className="skill-group-title">{group.title}</h3>
                  <ul className="tag-cluster">
                    {group.skills.map((skill) => <li key={skill} className="tech-badge">{skill}</li>)}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="container container-narrow">
            <SectionHeader section="faq" className="section-header-centered" />

            <div className="faq-accordion">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <motion.div
                    key={idx}
                    className={`faq-item ${isOpen ? 'active' : ''}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <button
                      type="button"
                      className="faq-question-btn"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span className="faq-question-text">{faq.question}</span>
                      <ChevronDown
                        size={20}
                        className={`faq-chevron ${isOpen ? 'rotate' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="faq-answer-content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: 'auto',
                            opacity: 1,
                            transition: {
                              height: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
                              opacity: { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
                            }
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: {
                              height: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
                              opacity: { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
                            }
                          }}
                          className="faq-answer-wrap"
                          id={`faq-answer-${idx}`}
                        >
                          <p className="faq-answer">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section section-bordered" id="reach-out">
          <div className="container">
            <SectionHeader section="contact" />

            <div className="reachout-grid">
              <div className="reachout-channels">
                <div className="reachout-status-card">
                  <div className="status-indicator">
                    <span className="status-indicator-dot pulse"></span>
                    <span className="status-label">{t('contact.availability')}</span>
                  </div>
                  <h3 className="reachout-status-title">{t('contact.statusTitle')}</h3>
                  <p className="text-muted">{t('contact.statusDesc')}</p>
                </div>

                <div className="contact-links-list">
                  <div className="contact-card">
                    <div className="contact-card-icon"><Mail size={22} aria-hidden="true" /></div>
                    <div className="contact-card-content">
                      <span className="contact-card-label">{t('contact.emailLabel')}</span>
                      <a href={`mailto:${EMAIL}`} className="contact-card-val">{EMAIL}</a>
                    </div>
                    <button type="button" onClick={handleCopyEmail} className="contact-action-btn" aria-label={t('contact.copyEmail')} title={t('contact.copyEmail')}>
                      {copiedEmail ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    </button>
                    <span className="sr-only" role="status">{copiedEmail ? t('contact.copied') : ''}</span>
                  </div>

                  <a
                    href={PHONE_HREF}
                    className="contact-card clickable"
                  >
                    <div className="contact-card-icon"><Phone size={22} /></div>
                    <div className="contact-card-content">
                      <span className="contact-card-label">{t('contact.phoneLabel')}</span>
                      <span className="contact-card-val">{PHONE}</span>
                    </div>
                    <ArrowUpRight size={18} className="text-muted" aria-hidden="true" />
                  </a>

                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-card clickable"
                  >
                    <div className="contact-card-icon"><LinkedinIcon size={22} /></div>
                    <div className="contact-card-content">
                      <span className="contact-card-label">LinkedIn</span>
                      <span className="contact-card-val">mohamed-azil</span>
                    </div>
                    <ArrowUpRight size={18} className="text-muted" aria-hidden="true" />
                  </a>

                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-card clickable"
                  >
                    <div className="contact-card-icon"><GithubIcon size={22} /></div>
                    <div className="contact-card-content">
                      <span className="contact-card-label">GitHub</span>
                      <span className="contact-card-val">github.com/Azil20</span>
                    </div>
                    <ArrowUpRight size={18} className="text-muted" aria-hidden="true" />
                  </a>

                  <div className="contact-card">
                    <div className="contact-card-icon"><Calendar size={22} aria-hidden="true" /></div>
                    <div className="contact-card-content">
                      <span className="contact-card-label">{t('contact.birthLabel')}</span>
                      <span className="contact-card-val">{t('contact.birthDate')} · {t('contact.years', { age: getAge() })}</span>
                    </div>
                  </div>

                  <div className="contact-card">
                    <div className="contact-card-icon"><Download size={22} aria-hidden="true" /></div>
                    <div className="contact-card-content">
                      <span className="contact-card-label">{t('contact.cvLabel')}</span>
                      <div className="contact-cv-actions">
                        {(['en', 'fr'] as const).map((l) => (
                          <a key={l} href={CV[l].href} download={CV[l].download} className="contact-cv-badge-btn">
                            <Download size={13} aria-hidden="true" /> {t(`hero.cv_${l}`)} (PDF)
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="reachout-form-wrapper">
                <form className="contact-form" onSubmit={handleSendMessage}>
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">{t('contact.nameLabel')}</label>
                    <input
                      id="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="form-input"
                      placeholder={t('contact.namePlaceholder')}
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">{t('contact.emailFieldLabel')}</label>
                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="form-input"
                      placeholder={t('contact.emailPlaceholder')}
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">{t('contact.subjectLabel')}</label>
                    <input
                      id="subject"
                      type="text"
                      className="form-input"
                      placeholder={t('contact.subjectPlaceholder')}
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">{t('contact.messageLabel')}</label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      className="form-input"
                      placeholder={t('contact.messagePlaceholder')}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn form-submit-btn" disabled={formStatus === 'sending'}>
                    {formStatus === 'sending' ? (
                      <><Loader2 size={18} className="animate-spin" aria-hidden="true" /> {t('contact.sending')}</>
                    ) : (
                      <><Send size={18} aria-hidden="true" /> {t('contact.sendBtn')}</>
                    )}
                  </button>

                  <div className="form-status" role="status">
                    {formStatus === 'success' && (
                      <p className="form-status-success"><Check size={18} aria-hidden="true" /> {t('contact.sentSuccess')}</p>
                    )}
                    {formStatus === 'error' && (
                      <>
                        <p className="form-status-error"><AlertCircle size={18} aria-hidden="true" /> {t('contact.sentError')}</p>
                        <a href={mailtoFallback} className="btn btn-outline"><Mail size={16} aria-hidden="true" /> {t('contact.sendByEmail')}</a>
                      </>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {openProject && <ProjectSheet key={openProject.id} project={openProject} onClose={closeProject} />}
    </>
  );
}

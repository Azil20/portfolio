import { ArrowUp, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CV, EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE, PHONE_HREF } from '../data/profile';
import { PROJECTS } from '../data/projects';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="engineering-footer">
      <div className="container">
        <div className="footer-columns-grid">
          <div className="footer-col footer-col-brand">
            <div className="footer-brand-title">Mohamed Azil</div>
            <p className="footer-bio-text">{t('footer.bio')}</p>
            <div className="footer-status-indicator">
              <span className="status-indicator-dot pulse"></span>
              <span className="footer-status-text">{t('footer.status')}</span>
            </div>
          </div>

          <div className="footer-col">
            <h2 className="footer-col-heading">{t('footer.projects')}</h2>
            <ul className="footer-links-list">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <Link to={{ search: `?project=${project.id}` }} state={{ fromPage: true }} className="footer-nav-link">
                    {t(`projects.items.${project.id}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-col-heading">{t('footer.contact')}</h2>
            <ul className="footer-links-list">
              <li><a href={`mailto:${EMAIL}`} className="footer-nav-link">{EMAIL}</a></li>
              <li><a href={PHONE_HREF} className="footer-nav-link">{PHONE}</a></li>
              <li><a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="footer-nav-link">LinkedIn</a></li>
              <li><a href={GITHUB_URL} target="_blank" rel="noreferrer" className="footer-nav-link">GitHub</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-col-heading">{t('footer.cv')}</h2>
            <div className="footer-cv-downloads">
              {(['en', 'fr'] as const).map((l) => (
                <a key={l} href={CV[l].href} download={CV[l].download} className="footer-cv-download-btn">
                  <Download size={15} aria-hidden="true" />
                  <span>{t(`footer.cv_${l}`)}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div className="footer-copyright">© {new Date().getFullYear()} Mohamed Azil. {t('footer.rights')}</div>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="footer-back-to-top">
            <span>{t('footer.top')}</span>
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

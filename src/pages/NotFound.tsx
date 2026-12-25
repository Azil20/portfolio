import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function NotFound() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = `404 | ${t('notFound.title')}`;
  }, [t]);

  return (
    <main id="top" tabIndex={-1} className="not-found-container">
      <div className="not-found-card">
        <p className="not-found-title chrome-text" aria-hidden="true">404</p>
        <h1 className="not-found-subtitle">{t('notFound.title')}</h1>
        <p className="not-found-desc">{t('notFound.desc')}</p>
        <div className="not-found-actions">
          <Link to="/" className="btn">{t('notFound.home')}</Link>
          <a href="/#projects" className="btn btn-outline">{t('notFound.projects')}</a>
          <a href="/#reach-out" className="btn btn-outline">{t('notFound.contact')}</a>
        </div>
      </div>
    </main>
  );
}

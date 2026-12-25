import { useEffect, useRef } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Project } from '../data/projects';
import { GithubIcon } from './BrandIcons';

const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export default function ProjectSheet({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const key = `projects.items.${project.id}`;
  const list = <T,>(name: string) => t(`${key}.${name}`, { returnObjects: true }) as T[];
  const title = t(`${key}.title`);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const playFrom = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = seconds;
    video.play().catch(() => {});
    video.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-sheet"
      aria-labelledby="project-sheet-title"
      // The close event arrives late, so ignore one left over from a remount
      onClose={() => { if (!dialogRef.current?.open) onClose(); }}
      onClick={(e) => { if (e.target === dialogRef.current) dialogRef.current?.close(); }}
    >
      <div className="project-sheet-body">
        <button type="button" className="project-sheet-close" onClick={() => dialogRef.current?.close()} aria-label={t('projects.close')} title={t('projects.close')}>
          <X size={20} aria-hidden="true" />
        </button>

        <header className="project-sheet-header">
          <p className="project-meta">{t(`${key}.badge`)} · {t(`${key}.team`)}</p>
          <h2 id="project-sheet-title" className="project-sheet-title">{title}</h2>
          <p className="project-sheet-tagline">{t(`${key}.tagline`)}</p>
        </header>

        <figure className="project-sheet-media">
          {project.video ? (
            <video ref={videoRef} src={project.video} poster={project.image} controls muted playsInline preload="none" aria-label={t('projects.video_label', { name: title })} />
          ) : (
            <img src={project.image} alt={t(`${key}.tagline`)} width={1056} height={594} />
          )}
          {project.mediaNote && <figcaption>{t(`projects.${project.mediaNote}`)}</figcaption>}
        </figure>

        {project.momentTimes.length > 0 && (
          <div className="project-moments" role="group" aria-label={t('projects.moments')}>
            {list<string>('moments').map((label, i) => (
              <button key={label} type="button" onClick={() => playFrom(project.momentTimes[i])}>
                <Play size={12} fill="currentColor" aria-hidden="true" />
                <span className="project-moment-time">{formatTime(project.momentTimes[i])}</span>
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="project-sheet-columns">
          <div>
            <p className="project-sheet-lead">{t(`${key}.description`)}</p>
            <h3>{t('projects.how')}</h3>
            <ol className="project-steps">
              {list<{ title: string; desc: string }>('steps').map((step) => (
                <li key={step.title}>
                  <strong>{step.title}</strong>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside>
            <h3>{t('projects.role')}</h3>
            <p>{t(`${key}.role`)}</p>
            <h3>{t('projects.facts')}</h3>
            <dl className="project-facts">
              {list<{ val: string; label: string }>('facts').map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.val}</dd>
                </div>
              ))}
            </dl>
            <ul className="tag-cluster" aria-label="Stack">
              {project.tags.map((tag) => <li key={tag} className="tech-badge">{tag}</li>)}
            </ul>
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn project-sheet-github">
              <GithubIcon size={18} /> {t('projects.github')} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </dialog>
  );
}

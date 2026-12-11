import { useId } from 'react';
import { useI18n } from '../i18n';
import { compareRecentProjects } from '../lib/project-order';
import type { Project } from '../types';
import { Icon } from './Icon';
import { WorkspaceMark } from './WorkspaceMark';
import { projectTint } from './project-mark-tint';

export function PersonalRecentProjects({
  projects,
  onOpen,
  onBrowse,
}: {
  projects: readonly Project[];
  onOpen: (id: string) => void;
  onBrowse: () => void;
}) {
  const { locale, t } = useI18n();
  const headingId = useId();
  if (projects.length === 0) return null;

  const recent = [...projects].sort(compareRecentProjects).slice(0, 4);
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' });

  return (
    <section className="personal-recents" aria-labelledby={headingId}>
      <header className="personal-recents__heading">
        <h2 id={headingId}>{t('recentProjects.title')}</h2>
        <button type="button" className="personal-recents__browse" onClick={onBrowse}>
          {t('recentProjects.viewAll')}
        </button>
      </header>
      <ul className="personal-recents__list">
        {recent.map((project) => {
          const updated = new Date(project.updatedAt);
          const tint = projectTint(project.id);
          return (
            <li key={project.id}>
              <button type="button" className="personal-recents__project" onClick={() => onOpen(project.id)}>
                <span className="personal-recents__icon" aria-hidden>
                  <WorkspaceMark name="project" size={18} deep={tint.deep} light={tint.light} />
                </span>
                <span className="personal-recents__name">{project.name?.trim() || t('common.untitled')}</span>
                {Number.isFinite(updated.valueOf()) ? (
                  <time className="personal-recents__date" dateTime={updated.toISOString()}>{date.format(updated)}</time>
                ) : null}
                <span className="personal-recents__arrow" aria-hidden><Icon name="chevron-right" size={16} /></span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

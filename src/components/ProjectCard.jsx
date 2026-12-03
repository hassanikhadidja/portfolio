import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getProjectCover, getProjectDetail } from '../data/projectDetails';
import { useLanguage } from '../i18n/LanguageContext';
import { imgUrl, withCloudinary } from '../utils/media';
import './ProjectCard.css';

export default function ProjectCard({ project, index = 0, media }) {
  const { t } = useLanguage();
  const cover = media || getProjectCover(getProjectDetail(project.slug));
  const previewVideo = cover.video
    ? withCloudinary(cover.video, 'w_720,c_limit,q_auto:eco,vc_auto,f_mp4')
    : null;
  const preview = cover.image ? imgUrl(cover.image, { width: 720 }) : null;
  const title = project.title || project.name;
  const category = project.category || project.stack || '';
  const year = project.year || '';

  return (
    <motion.article
      className="projectCard"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.04 }}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="projectCard-link"
        aria-label={`${t('common.viewProject')}: ${title}`}
      >
        <div className="projectCard-frame">
          {previewVideo ? (
            <video
              className="projectCard-media"
              src={previewVideo}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          ) : preview ? (
            <img
              className="projectCard-media"
              src={preview}
              alt=""
              loading={index < 2 ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'auto'}
            />
          ) : (
            <div
              className="projectCard-media projectCard-media--fallback"
              style={{ background: project.color || project.bg || '#1a1a1a' }}
              aria-hidden
            />
          )}

          <div className="projectCard-scrim" aria-hidden />

          {year ? <span className="projectCard-year">{year}</span> : null}

          <div className="projectCard-info">
            <div className="projectCard-copy">
              <h3 className="projectCard-title">{title}</h3>
              {category ? <p className="projectCard-sub">{category}</p> : null}
            </div>
            <span className="projectCard-go" aria-hidden>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

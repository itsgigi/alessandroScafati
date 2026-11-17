import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Heading from '../components/constants/ui/Heading';
import Block from '../components/constants/Block';
import GlobalApi from '../utils/GlobalApi';
import type { UpcomingProject } from '../utils/types';
import SEO from '../components/SEO';
import MediaCarousel from '../components/media/MediaCarousel';
import { toMediaItems } from '../utils/media';
import { formatRelease } from '../utils/upcoming';

function toExternalHref(url: string): string {
  const trimmed = url.trim();
  if (/^(https?:)?\/\//.test(trimmed)) return trimmed;
  return `https://${trimmed.replace(/^\/+/, '')}`;
}

const ComingSoonDetailsPage = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<UpcomingProject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!projectId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    GlobalApi.getUpcomingProjectById(projectId)
      .then((data) => setProject(data.upcomingProject))
      .catch(() => setProject(null))
      .finally(() => setLoading(false));
  }, [projectId]);

  if (loading) {
    return (
      <div className="min-h-screen text-gold font-lato flex items-center justify-center">
        <p className="text-gold">Caricamento progetto...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen text-gold font-lato flex items-center justify-center">
        <Heading title="Progetto non trovato" />
      </div>
    );
  }

  const mediaItems = toMediaItems(project.image, project.videos);
  const coverImage = mediaItems.find((item) => item.type === 'image')?.url;

  return (
    <div className="min-h-screen text-gold font-lato">
      <SEO
        title={`${project.title} — Coming soon, Alessandro Scafati`}
        description={project.subtitle || `${project.title}: prossimo progetto di Alessandro Scafati, attore.`}
        path={`/coming-soon/${projectId}`}
        image={coverImage}
        type="article"
      />
      <div className="max-w-4xl mx-auto px-6 py-30 xl:px-0">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            {project.category?.length > 0 && (
              <span className="px-4 py-2 bg-white/20 rounded-full text-sm font-medium">
                {project.category.map((category) => category.toUpperCase()).join(' - ')}
              </span>
            )}
            <span className="px-4 py-2 border border-gold/40 rounded-full text-sm font-medium">
              {formatRelease(project)}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">{project.title}</h1>
        </header>

        <MediaCarousel items={mediaItems} title={project.title} />

        <Block>
          {project.subtitle && (
            <div className="mb-12">
              <p className="text-xl opacity-90 leading-relaxed pl-6">{project.subtitle}</p>
            </div>
          )}

          {project.content && (
            <article className="prose prose-invert prose-lg max-w-none font-lato font-light">
              <div dangerouslySetInnerHTML={{ __html: project.content }} className="mb-4" />
            </article>
          )}

          {project.externalUrl && (
            <a
              className="text-sm font-semibold italic underline text-gold"
              href={toExternalHref(project.externalUrl)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Scopri di più
            </a>
          )}

          <footer className="mt-4 pt-4 border-t border-white/20 flex justify-end">
            <button
              onClick={() => navigate('/coming-soon')}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors duration-300"
            >
              Altri progetti
            </button>
          </footer>
        </Block>
      </div>
    </div>
  );
};

export default ComingSoonDetailsPage;

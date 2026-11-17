import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Heading from '../components/constants/ui/Heading';
import Divider from '../components/constants/ui/Divider';
import GlobalApi from '../utils/GlobalApi';
import type { UpcomingProject } from '../utils/types';
import SEO from '../components/SEO';
import MediaCover from '../components/media/MediaCover';
import { toMediaItems } from '../utils/media';
import { formatRelease, sortUpcoming } from '../utils/upcoming';

const ComingSoonPage = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<UpcomingProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    GlobalApi.getUpcomingProjects()
      .then((data) => setProjects(sortUpcoming(data.upcomingProjects)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen text-gold font-lato">
      <SEO
        title="Coming soon — I prossimi progetti di Alessandro Scafati, attore"
        description="I prossimi progetti di Alessandro Scafati: film, serie TV, spettacoli teatrali ed eventi in arrivo."
        path="/coming-soon"
      />
      <div className="max-w-6xl mx-auto px-6 xl:px-0 pt-25 md:pt-30">
        <Heading title="Coming soon" />

        <Divider className="mb-4" />

        {!loading && projects.length === 0 && (
          <p className="text-center opacity-70 py-12">Nuovi progetti in arrivo. Torna presto!</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => navigate(`/coming-soon/${project.id}`)}
              className="bg-white/5 backdrop-blur-sm rounded-lg overflow-hidden hover:bg-white/10 transition-all duration-300 cursor-pointer group border border-white/10"
            >
              <MediaCover items={toMediaItems(project.image, project.videos)} alt={project.title} />

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  {project.category?.length > 0 && (
                    <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium">
                      {project.category.map((category) => category.toUpperCase()).join(' - ')}
                    </span>
                  )}
                  <span className="text-xs opacity-60">{formatRelease(project)}</span>
                </div>

                <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>

                {project.subtitle && <p className="text-sm opacity-80 line-clamp-3">{project.subtitle}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ComingSoonPage;

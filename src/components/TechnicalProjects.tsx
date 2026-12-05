
import React, { useEffect, useState } from 'react';
import {
  ExternalLink,
  Terminal,
  CheckCircle2,
  Loader2,
} from 'lucide-react';

import { GithubIcon } from './SocialIcons';
import novaMartImage from '../assets/novamart.jpg.png';
import sigIotImage from '../assets/sig-iot.jpg.png';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  default_branch: string;
full_name: string;
}

interface TechnicalProject {
  id: number;
  title: string;
  description: string;
  category: string;
  role: string;
  tagline: string;
  timecodeBadge: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  images: string[];
}

const REQUIRED_PROJECTS = [
  'novamart',
  'smart-parking-reservation-system',
  'sig_workshop',
];
const SMART_PARKING_IMAGES = [
  'webapp/images/dashboard/admin-dashboard.jpg',
  'webapp/images/dashboard/user-dashboard.jpg',
  'webapp/images/parking/available-parking.jpg',
  'webapp/images/parking/ev-parking.jpg',
  'webapp/images/parking/parking-overview.jpg',
  'webapp/images/parking/parking-sensor.jpg',
  'webapp/images/reservation/confirmation.jpg',
  'webapp/images/reservation/history.jpg',
  'webapp/images/reservation/reserve.jpg',
];
export const TechnicalProjects: React.FC = () => {
  const [projects, setProjects] = useState<TechnicalProject[]>([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeSlide, setActiveSlide] = useState(0);
const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const categories = [
    'All',
    'Full Stack',
    'Frontend UI',
    'Algorithms',
    'Other',
  ];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          'https://api.github.com/users/Gokul-A-16/repos?sort=updated&per_page=100'
        );

        if (!response.ok) {
          throw new Error('Unable to fetch GitHub repositories.');
        }

        const repositories: GitHubRepo[] = await response.json();

        const selectedRepositories = REQUIRED_PROJECTS
          .map((name) =>
            repositories.find(
              (repo) => repo.name.toLowerCase() === name
            )
          )
          .filter((repo): repo is GitHubRepo => Boolean(repo));

        
const formattedProjects: TechnicalProject[] = await Promise.all(
  selectedRepositories.map(async (repo) => {
    const language = repo.language || 'Development';

    let category = 'Other';

    if (
      ['JavaScript', 'TypeScript', 'Java', 'Python'].includes(language)
    ) {
      category = 'Full Stack';
    }

    if (['HTML', 'CSS'].includes(language)) {
      category = 'Frontend UI';
    }

    // Fetch images from the GitHub repository
let images: string[] = [];

if (repo.name.toLowerCase() === 'novamart') {
  images = [novaMartImage];
} else if (repo.name.toLowerCase() === 'sig_workshop') {
  images = [sigIotImage];
} else if (repo.name.toLowerCase() === 'smart-parking-reservation-system') {
  images = SMART_PARKING_IMAGES.map(
    (path) =>
      `https://raw.githubusercontent.com/${repo.full_name}/${repo.default_branch}/${path}`
  );
} else {
  try {
    const treeResponse = await fetch(
      `https://api.github.com/repos/${repo.full_name}/git/trees/${repo.default_branch}?recursive=1`
    );

    if (treeResponse.ok) {
      const treeData = await treeResponse.json();

      const imageFiles = treeData.tree.filter(
        (file: { path: string; type: string }) =>
          file.type === 'blob' &&
          /\.(png|jpe?g|webp|gif)$/i.test(file.path) &&
          !/(logo|icon|avatar|favicon)/i.test(file.path)
      );

      const preferredImages = imageFiles.filter(
        (file: { path: string }) =>
          /(screenshot|dashboard|preview|images|assets|screenshots)/i.test(file.path)
      );

      const selectedImages =
        preferredImages.length > 0 ? preferredImages : imageFiles;

      images = selectedImages.slice(0, 8).map(
        (file: { path: string }) =>
          `https://raw.githubusercontent.com/${repo.full_name}/${repo.default_branch}/${file.path}`
      );
    }
  } catch (imageError) {
    console.error('Project image fetch failed:', imageError);
  }
}

    return {
      id: repo.id,
      title: repo.name.replace(/-/g, ' '),
      description:
        repo.description ||
        'Explore this project and its implementation on GitHub.',
      category,
      role: 'GITHUB PROJECT',
      tagline: `${language} · Software Development`,
      timecodeBadge: `REPO-${repo.id}`,
      highlights: [
        `Primary language: ${language}`,
        `GitHub stars: ${repo.stargazers_count}`,
        `Forks: ${repo.forks_count}`,
      ],
      technologies: [language, ...repo.topics].filter(
        (tech, index, arr) => arr.indexOf(tech) === index
      ),
      githubUrl: repo.html_url,
      liveUrl: repo.homepage || '',
      images,
    };
  })
);

        setProjects(formattedProjects);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Something went wrong.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (filteredProjects.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveSlide(
        (current) => (current + 1) % filteredProjects.length
      );
    }, 4500);

    return () => window.clearInterval(timer);
  }, [filteredProjects.length]);

  useEffect(() => {
    setActiveSlide(0);
  }, [activeFilter]);

  

  const currentProject = filteredProjects[activeSlide];
  const currentImage =
  currentProject?.images?.length
    ? currentProject.images[activeImageIndex % currentProject.images.length]
    : '';
    useEffect(() => {
  if (!currentProject || currentProject.images.length < 2) return;

  const imageTimer = window.setInterval(() => {
    setActiveImageIndex(
      (current) => (current + 1) % currentProject.images.length
    );
  }, 3000);

  return () => window.clearInterval(imageTimer);
}, [currentProject?.id]);

  return (
    <section
      id="projects"
      className="section-with-motion relative overflow-hidden py-24 bg-studio-900/40 border-b border-studio-800"
    >
      <video
        className="section-motion-video"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source
          src="/images/contact-background.mp4"
          type="video/mp4"
        />
      </video>

      <div className="section-motion-overlay" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-4 border-b border-studio-800">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-cinema-cyan mb-1">
              <Terminal className="w-3.5 h-3.5 text-cinema-cyan" />
              <span>SOFTWARE PROJECTS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">
              Projects
            </h2>

            <p className="text-studio-400 text-sm sm:text-base mt-2 max-w-2xl">
              Explore my selected projects directly from GitHub.
            </p>
          </div>

          <div className="mt-4 md:mt-0 font-mono text-xs text-studio-400 flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cinema-cyan animate-pulse" />
            <span>LIVE GITHUB REPOSITORIES</span>
          </div>
        </div>

        {loading && (
          <div className="flex items-center justify-center gap-3 py-16 text-cinema-cyan">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span className="font-mono text-sm">
              FETCHING GITHUB PROJECTS...
            </span>
          </div>
        )}

        {!loading && error && (
          <div className="text-center py-12 text-studio-300">
            <p>{error}</p>
            <p className="text-sm mt-2">
              Please check your internet connection and refresh the page.
            </p>
          </div>
        )}

        {!loading && !error && projects.length === 0 && (
          <p className="text-center py-12 text-studio-300">
            No matching public repositories found.
          </p>
        )}

        {!loading && !error && projects.length > 0 && (
          <>
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all ${
                    activeFilter === cat
                      ? 'bg-cinema-cyan text-studio-950 font-bold shadow-md shadow-cinema-cyan/20'
                      : 'bg-studio-900 text-studio-300 border border-studio-800 hover:border-studio-700 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {currentProject && (
              <div className="mb-10 grid overflow-hidden rounded-2xl border border-studio-700 bg-studio-950 shadow-xl lg:grid-cols-2">
                <div className="relative min-h-[260px] overflow-hidden bg-studio-900">
                  {currentImage ? (
  <img
    key={currentProject.id}
    src={currentImage}
    alt={`${currentProject.title} project screenshot`}
    className="h-full w-full object-contain animate-projectSlide"
  />
) : (
  <div className="h-full w-full flex items-center justify-center text-studio-400">
    Project screenshot not available
  </div>
)}

                  <div className="absolute inset-0 bg-gradient-to-t from-studio-950/70 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] text-white">
                    <span>
                      PROJECT PREVIEW / {String(activeSlide + 1).padStart(2, '0')}
                    </span>
                    <span className="rounded bg-studio-950/80 px-2 py-1 text-cinema-cyan">
                      AUTO PLAY
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex flex-col justify-center">
                  <span className="text-xs font-mono text-cinema-amber">
                    NOW SHOWING · {currentProject.category}
                  </span>

                  <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                    {currentProject.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-studio-300">
                    {currentProject.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {filteredProjects.map((project, index) => (
                      <button
                        key={project.id}
                        onClick={() => setActiveSlide(index)}
                        aria-label={`Show ${project.title}`}
                        className={`h-2 rounded-full transition-all ${
                          activeSlide === index
                            ? 'w-8 bg-cinema-cyan'
                            : 'w-2 bg-studio-600 hover:bg-studio-400'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-2xl bg-studio-950 border border-studio-750 hover:border-cinema-cyan/50 transition-all duration-300 p-6 flex flex-col justify-between group shadow-xl relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cinema-cyan/40 to-transparent group-hover:via-cinema-cyan transition-all" />

                  <div>
                    <div className="flex items-center justify-between font-mono text-xs pb-4 mb-4 border-b border-studio-850">
                      <div className="flex items-center space-x-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-studio-700 group-hover:bg-cinema-rec transition-colors" />
                        <span className="w-2.5 h-2.5 rounded-full bg-studio-700 group-hover:bg-cinema-amber transition-colors" />
                        <span className="w-2.5 h-2.5 rounded-full bg-studio-700 group-hover:bg-cinema-emerald transition-colors" />
                        <span className="text-studio-500 ml-2">
                          {project.timecodeBadge}
                        </span>
                      </div>

                      <span className="px-2 py-0.5 rounded bg-studio-900 border border-studio-750 text-[11px] text-cinema-cyan">
                        {project.category}
                      </span>
                    </div>

                    <div className="space-y-1 mb-3">
                      <div className="text-xs font-mono text-cinema-amber">
                        {project.role}
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cinema-cyan transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm font-medium text-studio-400">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-sm text-studio-300 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      <span className="text-xs font-mono text-studio-400 uppercase tracking-wider block">
                        Repository Details:
                      </span>

                      <ul className="space-y-1.5">
                        {project.highlights.map((highlight, index) => (
                          <li
                            key={index}
                            className="flex items-start space-x-2 text-xs text-studio-300"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-cinema-cyan shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-studio-850 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-2.5 py-1 rounded bg-studio-900 border border-studio-800 text-xs font-mono text-studio-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center space-x-3 pt-1">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-studio-900 border border-studio-700 text-xs font-mono font-medium text-studio-200 hover:text-white hover:border-cinema-cyan transition-all"
                      >
                        <GithubIcon className="w-3.5 h-3.5 text-studio-400" />
                        <span>Source Code</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cinema-cyan/15 border border-cinema-cyan/40 text-xs font-mono font-bold text-cinema-cyan hover:bg-cinema-cyan hover:text-studio-950 transition-all"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="mt-10 text-center">
          <a
            href="https://github.com/Gokul-A-16"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-mono text-cinema-cyan hover:text-white transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            VIEW MY GITHUB PROFILE
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

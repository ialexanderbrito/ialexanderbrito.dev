'use client';

import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/context/language';
import { Project } from '@/interfaces/project';
import {
  ArrowUpRight01Icon,
  Cancel01Icon,
  ChevronRightIcon,
  Github01Icon,
  Search01Icon,
  SearchXIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';

interface CraftProjectsListProps {
  projects: Project[];
}

export function CraftProjectsList({ projects }: CraftProjectsListProps) {
  const { locale, t } = useLanguage();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [expandedProjectId, setExpandedProjectId] = React.useState<
    string | null
  >(null);

  const sortByDateDesc = (a: Project, b: Project) => {
    const timeA = new Date(a.createdAt).getTime();
    const timeB = new Date(b.createdAt).getTime();
    if (isNaN(timeA)) return 1;
    if (isNaN(timeB)) return -1;
    return timeB - timeA;
  };

  const curatedProjects = React.useMemo(() => {
    return projects
      .filter((p) => {
        const cat = (p.category || '').toLowerCase();
        return cat === 'uollet' || p.category === 'Pessoal';
      })
      .sort(sortByDateDesc);
  }, [projects]);

  const filteredProjects = React.useMemo(() => {
    if (!searchQuery.trim()) return curatedProjects;

    const query = searchQuery.toLowerCase().trim();
    return curatedProjects.filter((p) => {
      const matchesName = p.name.toLowerCase().includes(query);
      const matchesDesc = (p.description || '').toLowerCase().includes(query);
      const matchesTech = p.technologies.some((tech) =>
        tech.name.toLowerCase().includes(query),
      );
      return matchesName || matchesDesc || matchesTech;
    });
  }, [curatedProjects, searchQuery]);

  const saasProjects = React.useMemo(() => {
    return filteredProjects
      .filter((p) => (p.category || '').toLowerCase() === 'uollet')
      .sort(sortByDateDesc);
  }, [filteredProjects]);

  const outrosProjects = React.useMemo(() => {
    return filteredProjects
      .filter((p) => (p.category || '').toLowerCase() !== 'uollet')
      .sort(sortByDateDesc);
  }, [filteredProjects]);

  const toggleExpand = (id: string) => {
    setExpandedProjectId((prev) => (prev === id ? null : id));
  };

  const renderProjectRow = (project: Project) => {
    const isExpanded = expandedProjectId === project.id;
    const year = new Date(project.createdAt).getFullYear();
    const displayYear = isNaN(year) ? '2024' : String(year);
    const primaryHref = project.urlProject || project.urlRepo;

    return (
      <div
        key={project.id}
        className="group transition-colors duration-150 hover:bg-muted/15 rounded-lg -mx-2.5 sm:-mx-3"
      >
        {/* Zero-friction Row: Scan + Direct 1-click Links + Optional Inline Expand */}
        <div
          role="button"
          tabIndex={0}
          aria-expanded={isExpanded}
          onClick={() => toggleExpand(project.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleExpand(project.id);
            }
          }}
          className="flex items-center justify-between gap-3 sm:gap-4 py-3.5 sm:py-4 px-2.5 sm:px-3 cursor-pointer select-none rounded-lg focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground touch-manipulation"
        >
          {/* Left: Subtle Chevron + Name + 1-line summary */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            <motion.span
              animate={{ rotate: isExpanded ? 90 : 0 }}
              transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
              className="text-muted-foreground/45 group-hover:text-foreground/70 transition-colors shrink-0"
            >
              <HugeiconsIcon
                icon={ChevronRightIcon}
                size={15}
                strokeWidth={1.5}
              />
            </motion.span>

            <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3 min-w-0 flex-1">
              <span className="text-sm sm:text-[15px] font-medium text-foreground shrink-0 truncate">
                {project.name}
              </span>
              {project.description && (
                <span className="text-xs sm:text-[13px] text-muted-foreground/75 truncate">
                  {project.description}
                </span>
              )}
            </div>
          </div>

          {/* Right: Year + Direct 1-click Links (fixed slot for vertical alignment) */}
          <div className="flex items-center justify-end gap-2.5 sm:gap-3 shrink-0 text-xs font-mono text-muted-foreground/65">
            <span className="tabular-nums">{displayYear}</span>

            <div className="flex items-center justify-end gap-1 sm:w-[62px]">
              {project.urlProject && (
                <Link
                  href={project.urlProject}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-1.5 rounded-md text-muted-foreground/70 hover:text-foreground hover:bg-muted/50 transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground"
                  title={t.projects.viewProject}
                  aria-label={`${t.projects.viewProject}: ${project.name}`}
                >
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    size={15}
                    strokeWidth={1.5}
                  />
                </Link>
              )}
              {project.urlRepo && (
                <Link
                  href={project.urlRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-1.5 rounded-md text-muted-foreground/70 hover:text-foreground hover:bg-muted/50 transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground"
                  title={t.projects.viewRepo}
                  aria-label={`${t.projects.viewRepo}: ${project.name}`}
                >
                  <HugeiconsIcon
                    icon={Github01Icon}
                    size={15}
                    strokeWidth={1.5}
                  />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Inline Editorial Details (zero modal friction) */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{
                opacity: 1,
                height: 'auto',
                transition: { duration: 0.2, ease: [0.23, 1, 0.32, 1] },
              }}
              exit={{
                opacity: 0,
                height: 0,
                transition: { duration: 0.13, ease: [0.23, 1, 0.32, 1] },
              }}
              className="overflow-hidden border-t border-border/25"
            >
              <div className="pl-8 sm:pl-10 pr-3 sm:pr-4 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-5 sm:gap-8">
                {/* Narrative, Stack & Links */}
                <div className="space-y-4 flex-1 min-w-0">
                  {project.description && (
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-pretty max-w-2xl">
                      {project.description}
                    </p>
                  )}

                  {project.technologies.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs font-mono text-muted-foreground/85">
                      {project.technologies.map((tech, idx) => (
                        <React.Fragment key={tech.id}>
                          <span className="inline-flex items-center gap-1.5 text-foreground/85">
                            {tech.iconSvg && (
                              <svg
                                dangerouslySetInnerHTML={{
                                  __html: tech.iconSvg,
                                }}
                                className="w-3.5 h-3.5 shrink-0 opacity-75"
                              />
                            )}
                            <span>{tech.name}</span>
                          </span>
                          {idx < project.technologies.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="text-muted-foreground/35"
                            >
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                    {project.urlProject && (
                      <Button
                        asChild
                        size="sm"
                        className="rounded-full h-8 px-3.5 text-xs font-medium gap-1.5"
                      >
                        <Link
                          href={project.urlProject}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{t.projects.viewProject}</span>
                          <HugeiconsIcon
                            icon={ArrowUpRight01Icon}
                            size={13}
                            strokeWidth={1.5}
                          />
                        </Link>
                      </Button>
                    )}
                    {project.urlRepo && (
                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="rounded-full h-8 px-3 text-xs font-medium gap-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/40"
                      >
                        <Link
                          href={project.urlRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <HugeiconsIcon
                            icon={Github01Icon}
                            size={13}
                            strokeWidth={1.5}
                          />
                          <span>{t.projects.viewRepo}</span>
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>

                {/* Compact Contained Thumbnail (only when available) */}
                {project.thumbnail?.url && (
                  <div className="w-full sm:w-48 shrink-0">
                    {primaryHref ? (
                      <Link
                        href={primaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group/img aspect-video w-full rounded-lg overflow-hidden ring-1 ring-border/45 bg-muted/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground"
                        aria-label={`${t.projects.viewProject}: ${project.name}`}
                      >
                        <img
                          src={project.thumbnail.url}
                          alt={project.name}
                          className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/img:scale-[1.03]"
                          loading="lazy"
                          decoding="async"
                        />
                      </Link>
                    ) : (
                      <div className="aspect-video w-full rounded-lg overflow-hidden ring-1 ring-border/45 bg-muted/20">
                        <img
                          src={project.thumbnail.url}
                          alt={project.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="relative space-y-10">
      {/* Page Header + Discreet Search */}
      <div className="space-y-6 pb-6 border-b border-border/35">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground font-sans">
              {t.nav.projects}
            </h1>
            <p className="text-sm sm:text-[15px] text-muted-foreground max-w-xl leading-relaxed text-pretty">
              {locale === 'en'
                ? 'SaaS products and personal projects built with a focus on product and user experience.'
                : 'Produtos SaaS e projetos autorais desenvolvidos com foco em produto e experiência de uso.'}
            </p>
          </div>
          <div className="text-xs font-mono text-muted-foreground/70 shrink-0 self-start sm:self-auto tabular-nums">
            {searchQuery.trim()
              ? `${filteredProjects.length} / ${curatedProjects.length}`
              : curatedProjects.length}{' '}
            {(searchQuery.trim()
              ? filteredProjects.length
              : curatedProjects.length) === 1
              ? locale === 'en'
                ? 'project'
                : 'projeto'
              : locale === 'en'
                ? 'projects'
                : 'projetos'}
          </div>
        </div>

        {/* Minimalist Search Input */}
        <div className="relative max-w-sm">
          <HugeiconsIcon
            icon={Search01Icon}
            size={15}
            strokeWidth={1.5}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/55 pointer-events-none"
          />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.projects.searchPlaceholder}
            aria-label={t.projects.searchPlaceholder}
            className="pl-9 pr-9 h-9 rounded-full bg-muted/15 border-border/45 text-xs sm:text-sm placeholder:text-muted-foreground/55 focus-visible:ring-1 focus-visible:ring-foreground"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 cursor-pointer rounded-full focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground"
              title={t.projects.clearSearchInput}
              aria-label={t.projects.clearSearchInput}
            >
              <HugeiconsIcon icon={Cancel01Icon} size={13} strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>

      {/* Empty Search State */}
      {filteredProjects.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border/50 bg-muted/10 p-8 sm:p-12 text-center space-y-3">
          <div className="mx-auto w-9 h-9 rounded-full bg-muted/40 flex items-center justify-center text-muted-foreground">
            <HugeiconsIcon icon={SearchXIcon} size={18} strokeWidth={1.5} />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-medium text-foreground">
              {t.projects.emptyTitle}
            </h3>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              {t.projects.emptyDescription}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSearchQuery('')}
            className="text-xs h-8 px-3.5 rounded-full border-border/60"
          >
            {t.projects.clearSearch}
          </Button>
        </div>
      )}

      {/* Section 1: SaaS */}
      {saasProjects.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between pb-2 border-b border-border/35">
            <h2 className="text-[11px] font-mono font-medium uppercase tracking-widest text-muted-foreground/75">
              {t.projects.saasTitle}
            </h2>
            <span className="text-[11px] font-mono text-muted-foreground/55 tabular-nums">
              {saasProjects.length}
            </span>
          </div>

          <div className="divide-y divide-border/25 border-b border-border/35">
            {saasProjects.map(renderProjectRow)}
          </div>
        </section>
      )}

      {/* Section 2: Outros projetos */}
      {outrosProjects.length > 0 && (
        <section className="space-y-2.5 pt-2">
          <div className="flex items-center justify-between pb-2 border-b border-border/35">
            <h2 className="text-[11px] font-mono font-medium uppercase tracking-widest text-muted-foreground/75">
              {t.projects.otherTitle}
            </h2>
            <span className="text-[11px] font-mono text-muted-foreground/55 tabular-nums">
              {outrosProjects.length}
            </span>
          </div>

          <div className="divide-y divide-border/25 border-b border-border/35">
            {outrosProjects.map(renderProjectRow)}
          </div>
        </section>
      )}
    </div>
  );
}

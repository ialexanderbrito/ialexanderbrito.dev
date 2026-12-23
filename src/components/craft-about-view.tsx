'use client';

import * as React from 'react';

import { formatJobType } from '@/config/translations';
import { useLanguage } from '@/context/language';
import { About } from '@/interfaces/about';
import { Experience } from '@/interfaces/experience';
import dayjs from 'dayjs';

interface CraftAboutViewProps {
  about?: About;
  experiences: Experience[];
}

interface GroupedExperience {
  companyKey: string;
  companyName: string;
  isCurrent: boolean;
  startDate: string;
  endDate: string | null;
  typeJob?: string;
  location?: string;
  roles: Experience[];
}

function groupExperiencesByCompany(
  experiences: Experience[],
): GroupedExperience[] {
  const map = new Map<string, GroupedExperience>();

  for (const exp of experiences) {
    const rawCompany = (exp.companyName || '').trim();
    const key = rawCompany.toLowerCase();
    const existing = map.get(key);

    if (!existing) {
      map.set(key, {
        companyKey: key || exp.id,
        companyName: rawCompany,
        isCurrent: !exp.finishedAt,
        startDate: exp.startedAt || '',
        endDate: exp.finishedAt || null,
        typeJob: exp.typeJob,
        location: exp.description,
        roles: [exp],
      });
    } else {
      existing.roles.push(exp);
      if (!exp.finishedAt) {
        existing.isCurrent = true;
        existing.endDate = null;
      } else if (
        !existing.isCurrent &&
        existing.endDate &&
        dayjs(exp.finishedAt).isAfter(dayjs(existing.endDate))
      ) {
        existing.endDate = exp.finishedAt;
      }

      if (
        exp.startedAt &&
        (!existing.startDate ||
          dayjs(exp.startedAt).isBefore(dayjs(existing.startDate)))
      ) {
        existing.startDate = exp.startedAt;
      }
    }
  }

  return Array.from(map.values())
    .map((group) => ({
      ...group,
      roles: [...group.roles].sort((a, b) => {
        if (!a.finishedAt && b.finishedAt) return -1;
        if (a.finishedAt && !b.finishedAt) return 1;
        const timeA = a.startedAt ? new Date(a.startedAt).getTime() : 0;
        const timeB = b.startedAt ? new Date(b.startedAt).getTime() : 0;
        return timeB - timeA;
      }),
    }))
    .sort((a, b) => {
      if (a.isCurrent !== b.isCurrent) return a.isCurrent ? -1 : 1;
      const latestA = a.roles[0]?.startedAt
        ? new Date(a.roles[0].startedAt).getTime()
        : 0;
      const latestB = b.roles[0]?.startedAt
        ? new Date(b.roles[0].startedAt).getTime()
        : 0;
      return latestB - latestA;
    });
}

export function CraftAboutView({
  about,
  experiences = [],
}: CraftAboutViewProps) {
  const { locale, t } = useLanguage();
  const isEn = locale === 'en';

  const groupedExperiences = React.useMemo(
    () => groupExperiencesByCompany(experiences),
    [experiences],
  );

  const profileSpecs = [
    {
      label: isEn ? 'Base' : 'Base',
      value: isEn ? 'Brazil' : 'Brasil',
    },
    {
      label: isEn ? 'Experience' : 'Experiência',
      value: isEn ? '7+ years' : '7+ anos',
    },
    {
      label: isEn ? 'Focus' : 'Foco',
      value: isEn ? 'Frontend, Mobile & AI' : 'Frontend, Mobile & IA',
    },
    {
      label: isEn ? 'Languages' : 'Idiomas',
      value: 'PT / EN',
    },
  ];

  return (
    <div className="space-y-16 md:space-y-20 w-full">
      {/* 1. Header, Bio Narrative & Subtle Editorial Index */}
      <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_200px] gap-10 lg:gap-14 items-start">
        <div className="space-y-8 min-w-0">
          <div className="space-y-2.5">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-foreground text-balance">
              {t.about.greeting}
            </h1>
            <p className="text-base sm:text-xl text-muted-foreground font-normal leading-relaxed text-balance">
              {t.about.subtitle}
            </p>
          </div>

          {/* Profile Narrative with Integrated Portrait */}
          <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8 pt-1">
            {about?.profilePicture?.url && (
              <div className="shrink-0">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden ring-1 ring-border/60 bg-muted/20">
                  <img
                    src={about.profilePicture.url}
                    alt="Alexander"
                    className="w-full h-full object-cover"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                </div>
              </div>
            )}

            {about?.introduction?.html ? (
              <div
                className="text-sm sm:text-[15px] text-muted-foreground/90 leading-relaxed flex-1 font-normal text-pretty prose prose-neutral dark:prose-invert max-w-none [&_p]:mb-4 [&_p:last-child]:mb-0 [&_a]:text-foreground [&_a]:font-medium [&_a]:underline [&_a]:decoration-border [&_a]:underline-offset-4 [&_a:hover]:decoration-foreground [&_a]:transition-colors"
                dangerouslySetInnerHTML={{ __html: about.introduction.html }}
              />
            ) : (
              <p className="text-sm sm:text-[15px] text-muted-foreground/90 leading-relaxed flex-1 font-normal text-pretty">
                {t.about.defaultBio}
              </p>
            )}
          </div>
        </div>

        {/* Ultra-clean Editorial Index */}
        <aside
          aria-label={isEn ? 'Profile summary' : 'Resumo do perfil'}
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-x-6 gap-y-4 pt-6 border-t border-border/30 lg:pt-1 lg:border-t-0 lg:border-l lg:border-border/30 lg:pl-6 lg:sticky lg:top-24"
        >
          {profileSpecs.map((spec) => (
            <div key={spec.label} className="space-y-0.5">
              <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground/60">
                {spec.label}
              </p>
              <p className="text-xs sm:text-[13px] font-medium text-foreground/85 leading-snug">
                {spec.value}
              </p>
            </div>
          ))}
        </aside>
      </section>

      {/* 2. Trajetória Profissional — Agrupada por Empresa com Progressão de Cargos */}
      {groupedExperiences.length > 0 && (
        <section className="space-y-8 pt-6 border-t border-border/30">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground/75">
              {t.about.trajectoryTitle}
            </h2>
            <span className="text-[11px] font-mono text-muted-foreground/55 hidden sm:inline">
              {t.about.trajectorySubtitle}
            </span>
          </div>

          <ol className="relative border-l border-border/50 ml-1.5 space-y-10">
            {groupedExperiences.map((group) => {
              const startYear = group.startDate
                ? dayjs(group.startDate).format('YYYY')
                : '';
              const endYear = group.isCurrent
                ? t.about.present
                : group.endDate
                  ? dayjs(group.endDate).format('YYYY')
                  : '';
              const totalPeriod = startYear ? `${startYear} — ${endYear}` : '';
              const hasMultipleRoles = group.roles.length > 1;
              const singleRole = group.roles[0];

              return (
                <li key={group.companyKey} className="relative pl-6 sm:pl-8">
                  {/* Company Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full ${
                      group.isCurrent
                        ? 'bg-foreground ring-4 ring-background'
                        : 'bg-background border border-muted-foreground/50 ring-4 ring-background'
                    }`}
                  />

                  {hasMultipleRoles ? (
                    <div className="space-y-4">
                      {/* Company Header Row */}
                      <div className="space-y-0.5">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                          <h3 className="text-sm sm:text-base font-medium text-foreground">
                            {group.companyName}
                          </h3>
                          <div className="flex items-center gap-2 text-xs font-mono shrink-0 tabular-nums">
                            <span
                              className={
                                group.isCurrent
                                  ? 'text-foreground/90 font-medium'
                                  : 'text-muted-foreground/60'
                              }
                            >
                              {totalPeriod}
                            </span>
                            {group.typeJob && (
                              <>
                                <span
                                  aria-hidden="true"
                                  className="text-muted-foreground/30"
                                >
                                  ·
                                </span>
                                <span className="text-muted-foreground/55">
                                  {formatJobType(group.typeJob, locale)}
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        {group.location && (
                          <p className="text-xs text-muted-foreground/70">
                            {group.location}
                          </p>
                        )}
                      </div>

                      {/* Nested Role Progression Track */}
                      <ol className="relative border-l border-border/35 ml-1 space-y-4">
                        {group.roles.map((roleItem) => {
                          const roleIsCurrent = !roleItem.finishedAt;
                          const rStart = roleItem.startedAt
                            ? dayjs(roleItem.startedAt).format('YYYY')
                            : '';
                          const rEnd = roleItem.finishedAt
                            ? dayjs(roleItem.finishedAt).format('YYYY')
                            : t.about.present;
                          const rolePeriod = rStart
                            ? `${rStart} — ${rEnd}`
                            : '';
                          const showRoleDesc =
                            roleItem.description &&
                            roleItem.description.trim() !==
                              (group.location || '').trim();

                          return (
                            <li
                              key={roleItem.id}
                              className="relative pl-5 space-y-1"
                            >
                              <span
                                aria-hidden="true"
                                className={`absolute -left-[3.5px] top-2 h-1.5 w-1.5 rounded-full ${
                                  roleIsCurrent
                                    ? 'bg-foreground/90'
                                    : 'bg-muted-foreground/40'
                                }`}
                              />
                              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-4">
                                <span className="text-xs sm:text-sm font-medium text-foreground/90">
                                  {roleItem.role}
                                </span>
                                <span className="text-[11px] font-mono text-muted-foreground/60 tabular-nums shrink-0">
                                  {rolePeriod}
                                </span>
                              </div>
                              {showRoleDesc && (
                                <p className="text-xs text-muted-foreground/80 leading-relaxed max-w-2xl text-pretty">
                                  {roleItem.description}
                                </p>
                              )}
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <h3 className="text-sm sm:text-base font-medium text-foreground">
                            {singleRole.role}
                          </h3>
                          <span className="text-xs sm:text-sm text-muted-foreground/80">
                            · {group.companyName}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs font-mono shrink-0 tabular-nums">
                          <span
                            className={
                              group.isCurrent
                                ? 'text-foreground/90 font-medium'
                                : 'text-muted-foreground/60'
                            }
                          >
                            {totalPeriod}
                          </span>
                          {group.typeJob && (
                            <>
                              <span
                                aria-hidden="true"
                                className="text-muted-foreground/30"
                              >
                                ·
                              </span>
                              <span className="text-muted-foreground/55">
                                {formatJobType(group.typeJob, locale)}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {singleRole.description && (
                        <p className="text-xs sm:text-sm text-muted-foreground/75 leading-relaxed font-normal max-w-2xl text-pretty">
                          {singleRole.description}
                        </p>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </div>
  );
}

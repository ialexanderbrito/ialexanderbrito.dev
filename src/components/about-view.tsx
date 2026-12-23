'use client';

import * as React from 'react';

import { formatJobType } from '@/config/translations';
import { useLanguage } from '@/context/language-context';
import { About } from '@/interfaces/about';
import { Experience } from '@/interfaces/experience';
import dayjs from 'dayjs';

interface AboutViewProps {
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

export function AboutView({ about, experiences = [] }: AboutViewProps) {
  const { locale, t } = useLanguage();
  const isEn = locale === 'en';

  const groupedExperiences = React.useMemo(
    () => groupExperiencesByCompany(experiences),
    [experiences],
  );

  const profileSpecs = [
    {
      label: 'Base',
      value: isEn ? 'Brazil' : 'Brasil',
    },
    {
      label: isEn ? 'Languages' : 'Idiomas',
      value: 'PT / EN',
    },
  ];

  const hasPortrait = Boolean(about?.profilePicture?.url);

  return (
    <div className="space-y-16 md:space-y-20 w-full">
      {/* 1. Header & Editorial Bio (Desktop: Option C · Mobile: Option A) */}
      <section className="space-y-6 md:space-y-10">
        {/* Header: Mobile integrates compact avatar beside title (Option A); Desktop spans clean full width (Option C) */}
        <div className="flex items-center gap-4 md:block">
          {hasPortrait && (
            <div className="w-16 h-16 shrink-0 rounded-2xl overflow-hidden ring-1 ring-border/60 bg-muted/20 md:hidden">
              <img
                src={about!.profilePicture!.url}
                alt="Alexander"
                className="w-full h-full object-cover object-top"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          )}

          <div className="space-y-1 md:space-y-2.5 min-w-0">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-foreground text-balance leading-tight">
              {t.about.greeting}
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-muted-foreground font-normal leading-relaxed text-balance">
              {t.about.subtitle}
            </p>
          </div>
        </div>

        {/* Mobile metadata strip (Option A) — also fallback on desktop when portrait is absent */}
        <div
          aria-label={isEn ? 'Profile summary' : 'Resumo do perfil'}
          className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-muted-foreground/75 pb-4 border-b border-border/35 ${
            hasPortrait ? 'md:hidden' : ''
          }`}
        >
          <span>{isEn ? 'Brazil' : 'Brasil'}</span>
          <span aria-hidden="true" className="text-muted-foreground/35">
            ·
          </span>
          <span>{isEn ? '7+ years' : '7+ anos'}</span>
          <span aria-hidden="true" className="text-muted-foreground/35">
            ·
          </span>
          <span>PT / EN</span>
        </div>

        {/* Content: Desktop 2-column grid with left vertical portrait + specs (Option C) */}
        <div
          className={
            hasPortrait
              ? 'grid grid-cols-1 md:grid-cols-[208px_minmax(0,1fr)] lg:grid-cols-[224px_minmax(0,1fr)] gap-8 lg:gap-12 items-start'
              : ''
          }
        >
          {hasPortrait && (
            <aside
              aria-label={isEn ? 'Profile summary' : 'Resumo do perfil'}
              className="hidden md:flex md:flex-col gap-4"
            >
              <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden ring-1 ring-border/60 bg-muted/20">
                <img
                  src={about!.profilePicture!.url}
                  alt="Alexander"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>

              <dl className="grid grid-cols-2 gap-x-5 gap-y-2 pt-3.5 border-t border-border/35">
                {profileSpecs.map((spec) => (
                  <div key={spec.label} className="space-y-0.5">
                    <dt className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground/60">
                      {spec.label}
                    </dt>
                    <dd className="text-xs sm:text-[13px] font-medium text-foreground/85 leading-snug">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}

          {about?.introduction?.html ? (
            <div
              className="text-sm sm:text-[15px] text-muted-foreground/90 leading-relaxed font-normal text-pretty max-w-[62ch] prose prose-neutral dark:prose-invert [&_p]:mb-4 [&_p:last-child]:mb-0 [&_a]:text-foreground [&_a]:font-medium [&_a]:underline [&_a]:decoration-border [&_a]:underline-offset-4 [&_a:hover]:decoration-foreground [&_a]:transition-colors"
              dangerouslySetInnerHTML={{ __html: about.introduction.html }}
            />
          ) : (
            <p className="text-sm sm:text-[15px] text-muted-foreground/90 leading-relaxed font-normal text-pretty max-w-[62ch]">
              {t.about.defaultBio}
            </p>
          )}
        </div>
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

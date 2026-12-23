'use client';

import * as React from 'react';

import { HeartEasterEgg } from '@/components/easter-eggs';
import { useLanguage } from '@/context/language-context';
import Link from 'next/link';

export function Footer() {
  const { t } = useLanguage();

  const socialLinks = [
    {
      href: 'https://github.com/ialexanderbrito',
      label: 'GitHub',
      ariaLabel: t.footer.githubAria,
      external: true,
    },
    {
      href: 'https://linkedin.com/in/ialexanderbrito',
      label: 'LinkedIn',
      ariaLabel: t.footer.linkedinAria,
      external: true,
    },
    {
      href: 'https://x.com/ialexanderbrito',
      label: 'X',
      ariaLabel: t.footer.twitterAria,
      external: true,
    },
    {
      href: 'mailto:eu@ialexanderbrito.dev',
      label: t.footer.emailTitle,
      ariaLabel: t.footer.emailAria,
      external: false,
    },
  ];

  return (
    <footer className="w-full mt-auto select-none">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="border-t border-border/30 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground text-center sm:text-left">
          {/* Left: Easter egg & Copyright */}
          <HeartEasterEgg />

          {/* Right: Discreet Typographic Links */}
          <nav
            aria-label="Links sociais"
            className="flex items-center gap-2 sm:gap-2.5 text-xs text-muted-foreground/80"
          >
            {socialLinks.map((link, idx) => (
              <React.Fragment key={link.href}>
                <Link
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  aria-label={link.ariaLabel}
                  className="py-1 px-0.5 hover:text-foreground transition-colors duration-150 touch-manipulation focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground rounded-xs"
                >
                  {link.label}
                </Link>
                {idx < socialLinks.length - 1 && (
                  <span aria-hidden="true" className="text-muted-foreground/30">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

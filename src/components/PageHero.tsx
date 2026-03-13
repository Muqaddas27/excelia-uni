import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

type PageHeroProps = {
  badge: string;
  title: string;
  description: string;
  backgroundImage: string;
  centered?: boolean;
  ctaLabel?: string;
  ctaTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
};

export default function PageHero({
  badge,
  title,
  description,
  backgroundImage,
  centered = false,
  ctaLabel,
  ctaTo,
  secondaryLabel,
  secondaryTo,
}: PageHeroProps) {
  return (
    <section className="relative min-h-[60vh] overflow-hidden bg-slate-200 dark:bg-slate-950 pt-20">
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt={`${title} background`}
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
          loading="eager"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=2200';
          }}
        />
        <div className="absolute inset-0 bg-linear-to-r from-slate-950/62 via-slate-900/42 to-slate-900/24 dark:from-slate-950/90 dark:via-slate-950/82 dark:to-slate-900/70"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.24),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.2),transparent_36%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.3),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.24),transparent_38%)]"></div>
      </div>

      <div className={`relative z-10 mx-auto flex max-w-7xl items-center px-4 py-20 md:py-28 ${centered ? 'justify-center' : ''}`}>
        <div className={`max-w-3xl space-y-7 ${centered ? 'text-center' : ''}`}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`inline-flex items-center gap-3 rounded border border-amber-200/50 bg-slate-900/65 px-4 py-2 dark:bg-slate-950/70 ${centered ? 'mx-auto' : ''}`}
          >
            <span className="h-2 w-2 bg-amber-200"></span>
            <span className="text-[11px] font-black uppercase tracking-[0.24em] text-amber-100 dark:text-amber-50">{badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-6xl"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className={`max-w-2xl text-base font-medium leading-relaxed text-slate-100 dark:text-slate-200 sm:text-lg ${centered ? 'mx-auto' : ''}`}
          >
            {description}
          </motion.p>

          {(ctaLabel && ctaTo) || (secondaryLabel && secondaryTo) ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className={`flex flex-wrap gap-4 ${centered ? 'justify-center' : ''}`}
            >
              {ctaLabel && ctaTo ? (
                <Link
                  to={ctaTo}
                  className="group inline-flex items-center gap-2 rounded bg-amber-300 px-7 py-4 text-sm font-black uppercase tracking-widest text-slate-950 transition-all hover:-translate-y-0.5 hover:bg-amber-200"
                >
                  {ctaLabel}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              ) : null}
              {secondaryLabel && secondaryTo ? (
                <Link
                  to={secondaryTo}
                  className="inline-flex items-center gap-2 rounded border border-white/40 bg-slate-900/55 px-7 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-white/20"
                >
                  {secondaryLabel}
                </Link>
              ) : null}
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

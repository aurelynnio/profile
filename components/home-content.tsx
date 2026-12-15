'use client';

import React, { Suspense, useState, startTransition } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import Section from '@/components/section';
import MarkdownRenderer from '@/components/markdown-renderer';
import { useUiStore, useTranslation } from '@/stores/ui-store';
import type { Project } from '@/lib/content-types';

const Loading3D = () => {
  const t = useTranslation();
  return (
    <div className="h-full w-full flex items-center justify-center relative">
      <div className="text-stone-400 animate-pulse relative z-10">{t('home.loading_3d')}</div>
    </div>
  );
};

const ScholarRock = dynamic(() => import('@/components/scholar-rock'), {
  ssr: false,
  loading: Loading3D,
});

const WorkCard: React.FC<{ work: Project }> = ({ work }) => {
  const language = useUiStore((s) => s.language);

  return (
    <Link
      href={`/works/${work.slug}`}
      className="surface-card group flex flex-col p-4 hover:border-stone-300 dark:hover:border-[#3d3731] dark:hover:bg-[#201d1a]"
    >
      <h4 className="text-sm font-serif font-bold text-ink dark:text-[#f2ece4] group-hover:text-jade transition-colors leading-snug">
        {work.title}
      </h4>
      <p className="text-xs text-stone-600 dark:text-[#b2a89c] font-light mt-1.5 leading-relaxed line-clamp-3">
        {work.subtitle[language]}
      </p>
      {work.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-auto pt-3">
          {work.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded border border-stone-300 dark:border-[#2e2a25] dark:bg-[#141210]/60 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-stone-500 dark:text-[#9c9286]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
};

interface HomeContentProps {
  works: Project[];
  experiments: Project[];
}

export default function HomeContent({ works, experiments }: HomeContentProps) {
  const t = useTranslation();
  const [shouldRender3D, setShouldRender3D] = useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      startTransition(() => setShouldRender3D(true));
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="pt-2">
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-8 pb-8 mb-8 border-b border-stone-200 dark:border-[#26221e]">
          <div className="md:col-span-6 text-left">
            <p className="page-kicker mb-2.5">
              {t('home.role')}
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight leading-[1.2] text-ink dark:text-[#f2ece4]">
              {t('home.greeting')}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link href="/works" className="button-primary group">
                {t('home.works_btn')}{' '}
                <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/writing" className="button-outline">
                {t('nav.writing')}
              </Link>
            </div>
          </div>

          <div className="md:col-span-6 w-full relative z-10 h-[280px] sm:h-[310px]">
            {shouldRender3D ? (
              <Suspense fallback={<div className="h-full w-full flex items-center justify-center text-stone-400 animate-pulse">{t('home.loading_3d')}</div>}>
                <ScholarRock />
              </Suspense>
            ) : (
              <div className="h-full w-full flex items-center justify-center">
                <div className="text-stone-400 animate-pulse">{t('home.loading_3d')}</div>
              </div>
            )}
          </div>
        </div>
      </Section>

      <Section delay={0.3}>
        <h3 className="text-lg md:text-xl font-serif font-bold underline decoration-2 decoration-cinnabar/30 dark:decoration-[#b85246]/45 underline-offset-8 mb-4 text-ink dark:text-[#f2ece4]">
          {t('home.works_title')}
        </h3>
        <div className="text-stone-700 dark:text-stone-300 leading-relaxed text-sm mb-6 font-sans text-justify">
          <MarkdownRenderer content={t('home.works_desc')} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-7">
          {works.map((work) => (
            <WorkCard key={work.slug} work={work} />
          ))}
        </div>
        <div className="flex justify-center mb-4">
          <Link href="/works" className="button-primary group">
            {t('home.works_btn')}{' '}
            <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </Section>

      <Section delay={0.35}>
        <h3 className="text-lg md:text-xl font-serif font-bold underline decoration-2 decoration-cinnabar/30 dark:decoration-[#b85246]/45 underline-offset-8 mb-3 text-ink dark:text-[#f2ece4]">
          {t('home.experiments_title')}
        </h3>
        <p className="text-stone-700 dark:text-[#c4bbb0] leading-relaxed text-sm font-sans mb-5">
          {t('home.experiments_desc')}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-6">
          {experiments.map((experiment) => (
            <Link key={experiment.slug} href={`/experiments/${experiment.slug}`} className="group">
              <div className="relative aspect-video rounded-xl border border-stone-200 dark:border-[#2c2824] overflow-hidden">
                <Image
                  src={experiment.cover}
                  alt={experiment.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 220px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-2 text-xs font-medium text-stone-600 dark:text-stone-300 group-hover:text-jade transition-colors truncate">
                {experiment.title}
              </p>
              {experiment.experiment && (
                <p className="text-[10px] font-mono text-stone-400 dark:text-stone-400 truncate">
                  {experiment.experiment.name}
                </p>
              )}
            </Link>
          ))}
        </div>
        <div className="flex justify-center my-8">
          <Link href="/experiments" className="button-outline group">
            {t('home.experiments_btn')}{' '}
            <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </Section>

      <Section delay={0.4}>
        <h3 className="text-lg md:text-xl font-serif font-bold underline decoration-2 decoration-cinnabar/30 dark:decoration-[#b85246]/45 underline-offset-8 mb-4 text-ink dark:text-[#f2ece4]">
          {t('home.bio_title')}
        </h3>
        <div className="space-y-3">
          {[
            { year: '2004', key: 'home.born' as const },
            { year: '2022', key: 'home.study' as const },
            { year: '2023', key: 'home.first_web' as const },
            { year: '2025', key: 'home.web_products' as const },
          ].map((row) => (
            <div key={row.year} className="flex gap-3 group hover:bg-white/50 dark:hover:bg-[#1b1917] p-1.5 rounded-lg transition-colors -mx-1.5">
              <span className="font-bold text-ink dark:text-[#e6dfd5] font-serif text-xs pt-0.5 min-w-11">
                {row.year}
              </span>
              <span className="text-stone-700 dark:text-[#c4bbb0] text-sm font-sans">
                {t(row.key)}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section delay={0.5}>
        <h3 className="text-lg md:text-xl font-serif font-bold underline decoration-2 decoration-cinnabar/30 dark:decoration-[#b85246]/45 underline-offset-8 mb-4 text-ink dark:text-[#f2ece4]">
          {t('home.love_title')}
        </h3>
        <div className="text-stone-700 dark:text-stone-300 leading-relaxed text-sm font-sans">
          <MarkdownRenderer content={t('home.love_desc')} />
        </div>
      </Section>
    </div>
  );
}

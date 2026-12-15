'use client';

import React from 'react';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<
  MarkdownRendererProps
> = ({ content }) => {
  return (
    <div className="prose prose-stone dark:prose-invert max-w-none">
      <ReactMarkdown
        components={{
          img: ({ node, ...props }) => {
            const src =
              typeof props.src === 'string' ? props.src : '';
            const alt =
              typeof props.alt === 'string' ? props.alt : '';
            if (!src) return null;
            return (
              <span className="block relative w-full h-[400px] my-6 overflow-hidden rounded-lg shadow-md">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain"
                />
              </span>
            );
          },
          h1: ({ node, ...props }) => (
            <h1
              {...props}
              className="text-xl md:text-2xl font-serif font-bold mt-7 mb-3 text-ink dark:text-stone-100"
            />
          ),
          h2: ({ node, ...props }) => (
            <h2
              {...props}
              className="text-lg md:text-xl font-serif font-bold mt-7 mb-3 text-ink dark:text-stone-100"
            />
          ),
          h3: ({ node, ...props }) => (
            <h3
              {...props}
              className="text-base font-serif font-bold mt-5 mb-2 text-ink dark:text-stone-100"
            />
          ),
          strong: ({ node, ...props }) => (
            <strong
              {...props}
              className="font-bold text-cinnabar dark:text-[#e07a6e] bg-cinnabar/5 dark:bg-[#a64136]/15 px-1 rounded-sm"
            />
          ),
          code: ({ node, ...props }) => {
            const isInline =
              !node || !props.className;
            if (isInline) {
              return (
                <code
                  {...props}
                  className="bg-stone-100 dark:bg-[#1e1b18] text-cinnabar dark:text-[#e07a6e] px-1.5 py-0.5 rounded font-mono text-[0.9em] border border-stone-200 dark:border-[#2e2924]"
                />
              );
            }
            return (
              <code
                {...props}
                className="block font-mono text-xs leading-relaxed text-stone-700 dark:text-[#dcd5cb]"
              />
            );
          },
          pre: ({ node, ...props }) => (
            <pre
              {...props}
              className="my-6 overflow-x-auto rounded-xl border border-stone-200 dark:border-[#2c2824] bg-stone-100 dark:bg-[#171513] p-4"
            />
          ),
          p: ({ node, ...props }) => (
            <p
              {...props}
              className="mb-3.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300"
            />
          ),
          ul: ({ node, ...props }) => (
            <ul
              {...props}
              className="list-disc list-inside mb-3.5 space-y-1 text-sm text-stone-700 dark:text-stone-300"
            />
          ),
          ol: ({ node, ...props }) => (
            <ol
              {...props}
              className="list-decimal list-inside mb-3.5 space-y-1 text-sm text-stone-700 dark:text-stone-300"
            />
          ),
          blockquote: ({ node, ...props }) => (
            <blockquote
              {...props}
              className="border-l-4 border-jade pl-4 italic my-4 text-sm text-stone-600 dark:text-stone-300"
            />
          ),
          a: ({ node, ...props }) => {
            const href = props.href || '';
            const children = props.children;

            // Link Hooks for Styling
            if (href === '#green') {
              return (
                <span className="bg-jade/20 text-jade dark:bg-emerald-950/50 dark:text-[#6ecba5] dark:border dark:border-emerald-800/30 font-medium rounded px-1">
                  {children}
                </span>
              );
            }
            if (href === '#purple') {
              return (
                <span className="bg-purple-100 dark:bg-[#231e29] text-purple-700 dark:text-[#cbb8e8] dark:border dark:border-purple-400/15 font-medium rounded px-1">
                  {children}
                </span>
              );
            }
            if (href === '#yellow') {
              return (
                <span className="bg-yellow-200 dark:bg-amber-950/45 text-yellow-800 dark:text-[#e6c88a] dark:border dark:border-amber-700/25 font-medium rounded px-1">
                  {children}
                </span>
              );
            }
            if (href === '#underline') {
              return (
                <span className="underline decoration-jade decoration-2 underline-offset-2">
                  {children}
                </span>
              );
            }
            if (href === '#highlight') {
              return (
                <mark className="bg-yellow-200 dark:bg-amber-950/45 text-stone-900 dark:text-[#efe3ca] px-1 rounded-sm">
                  {children}
                </mark>
              );
            }

            // Standard Link
            return (
              <a
                {...props}
                className="text-jade hover:underline transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;

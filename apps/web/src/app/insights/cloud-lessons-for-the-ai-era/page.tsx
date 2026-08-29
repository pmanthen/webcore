import type { Metadata } from "next";

import { CloudLessonsArticle } from "@/components/insights/CloudLessonsArticle";
import {
  cloudLessonsMeta,
  cloudLessonsPlainText,
} from "@/content/insights/cloud-lessons";
import { readingMinutesFromText } from "@/lib/reading-time";

const minutes = readingMinutesFromText(cloudLessonsPlainText());

export const metadata: Metadata = {
  title: `${cloudLessonsMeta.title} — Insights`,
  description: cloudLessonsMeta.dek,
  authors: [{ name: cloudLessonsMeta.author }],
  openGraph: {
    type: "article",
    title: cloudLessonsMeta.title,
    description: cloudLessonsMeta.dek,
    publishedTime: cloudLessonsMeta.publishedAt,
    authors: [cloudLessonsMeta.author],
    section: cloudLessonsMeta.category,
  },
  twitter: {
    card: "summary_large_image",
    title: cloudLessonsMeta.title,
    description: cloudLessonsMeta.dek,
  },
};

export default function CloudLessonsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cloudLessonsMeta.title,
    description: cloudLessonsMeta.dek,
    articleSection: cloudLessonsMeta.category,
    datePublished: cloudLessonsMeta.publishedAt,
    dateModified: cloudLessonsMeta.publishedAt,
    author: {
      "@type": "Person",
      name: cloudLessonsMeta.author,
      jobTitle: cloudLessonsMeta.role,
    },
  };

  return (
    <main className="min-h-screen bg-[color:var(--insight-paper)] text-[color:var(--insight-ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="border-b border-[color:var(--insight-line)]">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
          <p className="insight-kicker text-[11px] uppercase tracking-[0.16em] text-[color:var(--insight-muted)]">
            Insights
          </p>
          <p className="font-[family-name:var(--font-display)] text-xl font-medium tracking-tight">
            UX Eval
          </p>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <p className="insight-kicker text-[11px] uppercase tracking-[0.2em] text-[color:var(--insight-accent)]">
          {cloudLessonsMeta.category}
        </p>
        <h1 className="mt-6 text-balance font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
          {cloudLessonsMeta.title}
        </h1>
        <p className="mt-6 text-balance text-xl leading-relaxed text-[color:var(--insight-ink)]/70">
          {cloudLessonsMeta.dek}
        </p>

        <div className="insight-kicker mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[color:var(--insight-line)] py-5 text-[11px] uppercase tracking-[0.16em] text-[color:var(--insight-muted)]">
          <span className="text-[color:var(--insight-ink)]">
            {cloudLessonsMeta.author}
          </span>
          <span>{cloudLessonsMeta.role}</span>
          <span
            aria-hidden="true"
            className="hidden h-3 w-px bg-[color:var(--insight-line)] sm:block"
          />
          <time dateTime={cloudLessonsMeta.publishedAt}>
            {cloudLessonsMeta.displayDate}
          </time>
          <span>{minutes} min read</span>
        </div>

        <div className="mt-12">
          <CloudLessonsArticle />
        </div>
      </article>
    </main>
  );
}

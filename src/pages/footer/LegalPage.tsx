// pages/LegalPage.tsx

import { Navigate, useParams } from "react-router-dom";
import { legalContent } from "../../../data/legalContent";

export function LegalPage() {
  const { slug } = useParams<{ slug: string }>();

  const pageData = slug
    ? legalContent[slug as keyof typeof legalContent]
    : null;

  if (!pageData) {
      return <Navigate to="/404" replace />;
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-25">

      {/* Hero */}
      <div className="mb-16 text-center">
        <span className="rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          {pageData.pageTitle}
        </span>

        <h1 className="mt-6 text-5xl font-display font-medium tracking-tight md:text-6xl">
          
          {pageData.prefix}{" "}
          <span className="italic text-accent-deep">{pageData.highlight}</span>{" "}
          {pageData.suffix}
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
          {pageData.intro}
        </p>

        <p className="mt-6 text-sm text-muted-foreground">
          Last updated • {pageData.lastUpdated}
        </p>
      </div>

      {/* Table of Contents */}
      <section className="mb-20 rounded-3xl border border-border bg-white p-8 shadow-sm">
        <h2 className="mb-6 text-2xl font-semibold">
          Table of Contents
        </h2>

        <ul className="space-y-3">
          {pageData.tableOfContents.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="text-muted-foreground transition hover:text-black"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Sections */}
      <div className="space-y-20">
        {pageData.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-28"
          >
            <h2 className="mb-6 text-3xl font-semibold">
              {section.title}
            </h2>

            {/* Highlight Box */}
            <div className="rounded-2xl border border-accent-deep/50 p-6">
              <p className="font-medium leading-7 italic text-accent-deep">
                {section.highlight}
              </p>
            </div>

            {/* Content */}
            <div className="space-y-5 whitespace-pre-line leading-8 text-muted-foreground">
              {section.content}
            </div>
          </section>
        ))}
      </div>

    </main>
  );
}
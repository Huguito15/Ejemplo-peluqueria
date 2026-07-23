export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="py-16 sm:py-20">
      <div className="container-app max-w-3xl">
        <h1 className="font-display text-3xl text-plum-600 dark:text-ivory-100 sm:text-4xl">{title}</h1>
        <div className="mt-8 space-y-5 text-sm leading-relaxed text-ink/75 dark:text-ivory-100/75 [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-plum-600 [&_h2]:dark:text-ivory-100 [&_strong]:font-semibold [&_strong]:text-ink [&_strong]:dark:text-ivory-100">
          {children}
        </div>
      </div>
    </article>
  );
}

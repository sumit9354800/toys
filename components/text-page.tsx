export function TextPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="wrap pt-6 pb-16 md:pt-12 md:pb-24">
      <h1 className="section-title">{title}</h1>
      <p className="mt-4 inline-block rounded-[14px] bg-highlight px-4 py-2 text-[15px] font-semibold">
        Draft text, waiting for the shop&apos;s approval
      </p>
      <div className="mt-6 max-w-[65ch] space-y-3 [&_a]:font-semibold [&_a]:text-teal [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-4 [&_h2]:text-[22px] [&_h2]:leading-tight">
        {children}
      </div>
    </article>
  );
}

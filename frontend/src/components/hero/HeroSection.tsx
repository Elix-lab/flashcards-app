export function HeroSection() {
  return (
    <section className="pt-8 pb-6 flex flex-col gap-3">
      <span className="text-sm font-medium text-text-accent">
        ✨A little practice, every day
      </span>

      <h1 className="font-heading text-6xl font-black tracking-tighter text-primary md:text-7xl">
        Make
        <br />
        knowledge{" "}
        <span className="relative inline-block">
          stick
          <span className="absolute h-2 left-0 bottom-0 w-full bg-bg-orange rounded-full -rotate-2" />
        </span>
        .
      </h1>

      <p className="text-base text-text-muted">
        Your tiny, colorful corner for learning new things and remembering what
        matters.
      </p>
    </section>
  );
}

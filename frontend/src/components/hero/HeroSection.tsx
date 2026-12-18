/*
 * Bloque de bienvenida del dashboard (título grande "Make knowledge stick.").
 * Es solo visual: no tiene estado ni props.
 */
export function HeroSection() {
  return (
    <section className="pt-8 pb-6 flex flex-col gap-3">
      <span className="text-sm font-medium text-text-accent">
        ✨A little practice, every day
      </span>

      <h1 className="text-5xl font-black sm:text-7xl duration-200">
        Make
        <br />
        knowledge{" "}
        <span className="relative inline-block">
          stick.
          {/* Subrayado naranja inclinado debajo de "stick." */}
          <span className="absolute h-2 left-0 bottom-0 w-full bg-bg-orange rounded-full -rotate-2" />
        </span>
      </h1>

      <p className="text-base text-text-muted">
        Your tiny, colorful corner for learning new things and remembering what
        matters.
      </p>
    </section>
  );
}

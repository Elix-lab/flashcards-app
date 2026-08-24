export function HeroSection() {
  return (
    <section className="pt-8 pb-6">
      <div className="mb-2 flex items-center gap-2">
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 1L11.5 6.5L17 7.5L13 11.5L14 17L9 14.5L4 17L5 11.5L1 7.5L6.5 6.5L9 1Z"
            className="fill-tagline"
          />
        </svg>
        <span className="text-sm font-medium text-tagline">
          A little practice, every day
        </span>
      </div>

      <h1 className="mb-4 font-heading text-6xl font-black leading-tight text-primary md:text-7xl">
        Make
        <br />
        knowledge{" "}
        <span className="relative inline-block">
          stick.
          <span className="absolute bottom-1 left-0 h-[3px] w-full bg-orange" />
        </span>
      </h1>

      <div className="flex items-end justify-between">
        <p className="max-w-md text-base text-secondary">
          Your tiny, colorful corner for learning new things and remembering
          what matters.
        </p>

        <button className="flex items-center gap-2 rounded-xl border-b-[3px] border-b-orange bg-dark px-5 py-3 text-sm font-semibold text-on-dark">
          <span className="text-lg leading-none">+</span>
          New deck
        </button>
      </div>
    </section>
  );
}

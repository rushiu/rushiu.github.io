export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <div className="section-wrap relative w-full py-24 sm:py-32">
        <p className="eyebrow mb-7">Software engineer · New York</p>
        <h1 className="display max-w-4xl text-6xl font-semibold leading-[1.03] tracking-[-0.045em] text-[#151719] sm:text-7xl md:text-8xl">
          Aarushi Upadhyaya
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#4c5359] sm:text-xl">
          Software engineer with experience in machine learning, backend infrastructure, and data systems.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="/AarushiUpadhyaya_Resume_Online.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Resume PDF in a new tab"
            className="button-primary"
          >
            Resume
          </a>
          <a
            href="mailto:aarushi.e.upadhyaya@gmail.com"
            className="button-secondary"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}

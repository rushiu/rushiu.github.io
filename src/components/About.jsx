export default function About() {
  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="section-wrap grid gap-10 md:grid-cols-[1fr_2fr]">
        <p className="section-label">About</p>
        <div>
          <h2 className="display max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">Engineering thoughtful systems for complex problems.</h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#4c5359]">
            I’m excited to bring my varied experience involving system design, data infrastructure, machine learning, and cross-functional collaboration to teams tackling complex engineering problems.
          </p>
          <p className="mt-10 border-l-2 border-[#4b5fd1] pl-4 text-sm leading-6 text-[#52606b]"><span className="font-semibold text-[#20252a]">Focus:</span> distributed systems, data infrastructure, machine learning, and product engineering.</p>
        </div>
      </div>
    </section>
  );
}

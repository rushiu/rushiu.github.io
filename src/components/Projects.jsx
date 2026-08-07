function ProjectCard({ title, description }) {
  return (
    <div className="group rounded-2xl border border-[#d9dcd7] bg-[#fafaf8] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#9ba6e6] hover:shadow-[0_16px_40px_-24px_rgba(39,59,168,0.45)]">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#63707b]">Selected work</p>
      <h3 className="mt-6 text-xl font-semibold text-[#151719]">{title}</h3>
      <p className="mt-3 leading-7 text-[#4c5359]">{description}</p>
    </div>
  );
}

export default function Projects() {
  const projectList = [
    // {
    //   title: "Test",
    //   description: "Test",
    // },
  ];
  
  return (
    <section id="projects" className="bg-white py-24 sm:py-32">
      <h2 className="sr-only">Projects</h2>
      <div className="section-wrap">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-12">
          <p className="section-label">Projects</p>
          <div>
            <p className="max-w-xl text-lg leading-8 text-[#4c5359]">This Section is under construction! Take a look at my Resume and GitHub in the meantime!</p>
            <div className="mt-8 flex gap-5 text-sm font-semibold text-[#273ba8]">
              <a href="/AarushiUpadhyaya_Resume_Online.pdf" target="_blank" rel="noopener noreferrer" aria-label="View Resume PDF in a new tab" className="hover:underline">View Resume</a>
              <a href="https://github.com/rushiu/" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile, opens in a new tab" className="hover:underline">GitHub</a>
            </div>
          </div>
        </div>
        {projectList.length > 0 && <div className="mt-12 grid gap-5 md:grid-cols-2">
        {projectList.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
          />
        ))}</div>}
      </div>
    </section>
  );
}

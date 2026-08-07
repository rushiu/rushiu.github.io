import { FiMail, FiLinkedin, FiGithub } from "react-icons/fi";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#202a58] py-24 text-white sm:py-32">
      <div className="section-wrap text-center">
      <p className="eyebrow text-[#c7d0ff]">Contact</p>
      <h2 className="display mx-auto mt-5 max-w-2xl text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Get in Touch</h2>
      <p className="mx-auto mt-6 max-w-lg text-lg leading-8 text-[#d9dfff]">Open to collabs and projects.</p>
      <div className="mt-10 flex items-center justify-center gap-7">
        <a
        href="mailto:aarushi.e.upadhyaya@gmail.com"
        aria-label="Email Aarushi"
        className="inline-flex h-11 w-11 items-center justify-center text-[#dce2ff] transition hover:text-white"
        >
          <FiMail size={40} />
        </a>

        <a
        href="https://www.linkedin.com/in/aarushi-upadhyaya/"
        target="_blank" 
        rel="noopener noreferrer" 
        aria-label="Aarushi on LinkedIn, opens in a new tab"
        className="inline-flex h-11 w-11 items-center justify-center text-[#dce2ff] transition hover:text-white"
        >
          <FiLinkedin size={40} />
        </a>

        <a
        href="https://github.com/rushiu/"
        target="_blank" 
        rel="noopener noreferrer" 
        aria-label="Aarushi on GitHub, opens in a new tab"
        className="inline-flex h-11 w-11 items-center justify-center text-[#dce2ff] transition hover:text-white"
        >
          <FiGithub size={40} />
        </a>
      </div></div>
    </section>
  );
}

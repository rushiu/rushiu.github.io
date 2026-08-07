export default function Navbar() {
  return (
    <nav aria-label="Primary navigation" className="fixed top-0 z-50 w-full border-b border-[#d9dcd7]/80 bg-[#f7f7f4]/90 backdrop-blur-md">
      <div className="section-wrap flex h-16 items-center justify-between">
        <a href="#home" className="font-semibold tracking-tight text-[#151719]">Aarushi Upadhyaya<span className="text-[#4b5fd1]">.</span></a>
        <div className="hidden items-center gap-6 md:flex">
          <a href="#about" className="nav-link">About</a>
          <a href="#experience" className="nav-link">Experience</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
        <a href="#contact" className="text-sm font-semibold text-[#273ba8] md:hidden">Say hello ↗</a>
      </div>
    </nav>
  );
}

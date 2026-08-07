import { useId, useState } from 'react'

function ExperienceCard ({title, company, date, summary, details}) {
    const [open, setOpen] = useState(false);
    const detailsId = useId();

    return (
        <li className="relative ml-5 pb-2">
            <div className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-[#4b5fd1]"></div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#63707b]">{date}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#151719]">{title}</h3>
            <p className="mt-1 font-medium text-[#273ba8]">{company}</p>
            {summary && <p className="mt-3 max-w-2xl leading-7 text-[#4c5359]">{summary}</p>}
            <button
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls={detailsId}
                className="mt-3 text-sm font-semibold text-[#273ba8] hover:underline"
            >
                {open ? 'Hide details ▲' : 'Show details ▼'}
            </button>
            {open && (
                <ul id={detailsId} className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[#4c5359]">
                {details.map((point, i) => (
                    <li key={i}>{point}</li>
                ))}
                </ul>
            )}
        </li>
    );
}

export default function Experience() {
    return (
      <section id="experience" className="py-24 sm:py-32">
        <h2 className="sr-only">Experience</h2>
        <div className="section-wrap grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="section-label">Experience</p>
          </div>
          <ol className="relative border-l border-[#cbd0cb] space-y-10">
            <ExperienceCard
              title="Software Engineer"
              company="ZipRecruiter Inc."
              date="Aug 2023 — Present"
              summary="Led multiple backend initiatives around messaging scale, experimentation, and SMS infrastructure."
              details={[
                'Promoted from Software Engineer 2 to Software Engineer 3 in September 2024',
                'Built high-scale backend systems that process 15–20 million daily outbound email and SMS messages, using Flink, Spark, Kafka, ProtoBuf, Spring Boot, gRPC, REST APIs',
                'Led design and delivery of key features in a centralized messaging platform, like message detail hydration and cross-team integrations, improving scalability, reducing latency, and enhancing user experience',
                'Optimized infrastructure in Go, streamlining eligibility processing and ensuring compliance with legal requirements, resulting in a 7× increase in SMS audience and significant growth in user engagement',
                'Spearheaded A/B testing infrastructure to automate experimentation, reducing development time from 1 week to 1 hour; Implemented experiments in Scala, Java, and Python',
                'Dedicated 20% time to ZipRecruiter’s Data Guild, contributing infrastructure for company-wide data governance',
                'Mentored engineers, led knowledge-sharing sessions, and improved documentation to foster collaboration and streamline workflows; Participated in on-call rotations',
              ]}
            />

            <ExperienceCard
              title="Software Engineer Intern"
              company="Meta"
              date="May 2022 — Aug 2022"
              summary="Developed an automated ML model monitoring system and optimized ML model performance."
              details={[
                'Facebook App Notifications ML Team',
                'Implemented an automated ML model performance monitoring system using recurring data pipelines in Python, also tracking track model-feature lineage and feature statistics',
                'Trained ML models to optimize infrastructure performance while maintaining existing ML prediction metrics',
              ]}
            />

            <ExperienceCard
              title="Summer Analyst"
              company="Accenture Consulting"
              date="Jun 2021 — Aug 2021"
              summary=""
              details={[
                'Integrated Adobe’s Real-Time Customer Data Platform into Client’s existing Adobe suite systems to improve customer personalization - conducted Product Requirements-gathering & Design phase, identified AWS data sources & data movement techniques, created architecture diagrams',
                'Analyzed, curated Client’s revenue data and built 15+ Tableau Dashboards to highlight trends and insights',
              ]}
            />

            <ExperienceCard
              title="Data Science/Full Stack Development Intern"
              company="Entefy Inc."
              date="May 2020 — Aug 2020"
              summary=""
              details={[
                'Entefy is an advanced AI and process automation company. Organizations use Entefy’s multisensory AI platform to accelerate their digital transformation to dramatically improve everything from knowledge management to process automation, cybersecurity, data privacy, customer analytics, forecasting, and more.',
              ]}
            />

            <ExperienceCard
              title="Software Intern"
              company="Hexaware Technologies"
              date="Jul 2017 — Aug 2017"
              summary=""
              details={[
                'Coded an employee survey website using Django, Python, HTML, and SQLite',
              ]}
            />
          </ol>
        </div>
      </section>
    );
  }

import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  ArrowRight,
  Award,
  CheckCircle2,
  FileText,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useEffect, useState } from "react";
import profileImage from "@/assets/Side_icon.jpg";
import pumpProjectImage from "@/assets/AMT Oil Pump & Vacuum Pump Components.png";
import valveProjectImage from "@/assets/Solenoid Valve Components.png";
import brakeProjectImage from "@/assets/Brake Pedal & Holder Parts (HPDC & GDC).png";
import galleryImage01 from "@/assets/Imge-01.png";
import galleryImage02 from "@/assets/Imge-02.png";
import galleryImage03 from "@/assets/Imge-03.png";
import galleryImage04 from "@/assets/Imge-04.png";
import galleryImage05 from "@/assets/Imge-05.png";
import galleryImage06 from "@/assets/Imge-06.png";
import galleryImage07 from "@/assets/Imge-07.png";
import galleryImage08 from "@/assets/Imge-08.png";
import galleryImage09 from "@/assets/Imge-09.png";
import galleryImage10 from "@/assets/Imge-10.png";
import carFactoryVideo from "@/assets/How Cars Are Made In Factories_ (Mega Factories Video).mp4";
import { portfolio } from "@/data/portfolio";

export const Route = createFileRoute("/")({ component: Index });

type Project = (typeof portfolio.projects)[number];

const projectImages: Record<Project["title"], { src: string; alt: string }> = {
  "AMT Oil Pump & Vacuum Pump Components": {
    src: pumpProjectImage,
    alt: "Silver machined pump assembly on a white background",
  },
  "Solenoid Valve Components": {
    src: valveProjectImage,
    alt: "Silver machined pump assembly on a white background",
  },
  "Brake Pedal & Holder Parts (HPDC & GDC)": {
    src: brakeProjectImage,
    alt: "Silver machined pump assembly on a white background",
  },
};

const galleryImages = [
  {
    src: galleryImage01,
    width: 768,
    height: 1344,
    alt: "CNC machines, workbenches, and inspection equipment inside a bright workshop",
  },
  {
    src: galleryImage02,
    width: 1344,
    height: 768,
    alt: "Man wearing a navy suit with a layered landscape and decorative design over the image",
  },
  {
    src: galleryImage03,
    width: 864,
    height: 1184,
    alt: "Man wearing a black polo shirt and holding a camera outdoors",
  },
  {
    src: galleryImage04,
    width: 864,
    height: 1184,
    alt: "Man wearing a green shirt standing by a red railing in a garden",
  },
  {
    src: galleryImage05,
    width: 864,
    height: 1184,
    alt: "Man wearing a backpack standing on stone steps beside the sea",
  },
  {
    src: galleryImage06,
    width: 1248,
    height: 832,
    alt: "A worker using a handheld scanner on an automotive component in a measurement lab",
  },
  {
    src: galleryImage07,
    width: 1248,
    height: 832,
    alt: "A worker operating a CNC machine beside rows of machined metal parts",
  },
  {
    src: galleryImage08,
    width: 1248,
    height: 832,
    alt: "Workers checking machined metal components with measuring tools in a lab",
  },
  {
    src: galleryImage09,
    width: 1152,
    height: 864,
    alt: "Hindi infographic identifying the main parts and operation of an AMT hydraulic gear pump",
  },
  {
    src: galleryImage10,
    width: 1152,
    height: 864,
    alt: "Hindi infographic identifying the main parts and operation of an AMT hydraulic gear pump",
  },
];

function Index() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = ["top", ...portfolio.navigation.map(({ id }) => id)]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
        setActiveSection(visible?.target.id ?? "");
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative overflow-hidden bg-frost text-ink antialiased">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-40 size-[540px] rounded-full bg-sky/45 blur-[120px]" />
        <div className="absolute right-[-10rem] top-[28%] size-[560px] rounded-full bg-azure/20 blur-[130px]" />
      </div>

      <header className="relative z-20 mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex w-full items-center justify-between gap-4 md:w-auto">
          <a
            href="#top"
            className="flex min-w-0 items-center gap-3"
            aria-label={`${portfolio.profile.name} home`}
          >
            <img
              src={profileImage}
              alt={`Portrait of ${portfolio.profile.name}`}
              className="brand-mark size-10 shrink-0 rounded-xl object-cover"
              width={40}
              height={40}
              fetchPriority="high"
            />
            <span className="min-w-0 leading-tight">
              <strong className="block truncate text-sm">{portfolio.profile.name}</strong>
              <span className="font-mono text-xs text-mist">{portfolio.profile.title}</span>
            </span>
          </a>
          <a
            href={`mailto:${portfolio.profile.email}`}
            className="glass-panel inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-bold sm:px-4"
          >
            <Mail size={15} aria-hidden="true" /> Contact
          </a>
        </div>
        <nav
          className="flex w-full gap-5 overflow-x-auto pb-1 text-xs font-semibold text-mist md:w-auto md:gap-4 md:overflow-visible lg:gap-6"
          aria-label="Main navigation"
        >
          {portfolio.navigation.map((link) => (
            <a
              key={link.id}
              className={`nav-link shrink-0 transition-colors hover:text-ink ${activeSection === link.id ? "nav-link-active text-ink" : ""}`}
              href={`#${link.id}`}
              aria-current={activeSection === link.id ? "location" : undefined}
              onClick={() => setActiveSection(link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <section
        id="top"
        className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-8 sm:px-6 sm:pb-20 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:pb-28 lg:pt-14"
      >
        <div className="rise delay-1">
          <div className="glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-xs text-mist">
            <span className="size-2 rounded-full bg-azure" /> {portfolio.profile.title} ·{" "}
            {portfolio.profile.specialties}
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-[4.25rem]">
            Improving <span className="text-azure">process quality</span> and production
            reliability.
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-mist sm:text-base">
            {portfolio.profile.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-primary-foreground shadow-lg"
            >
              View selected work <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href={portfolio.resumeFile}
              download
              className="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold"
            >
              <ArrowDownToLine size={16} aria-hidden="true" /> Download Resume
            </a>
          </div>
          <div className="mt-8 flex items-center gap-2 text-sm text-mist">
            <MapPin size={16} aria-hidden="true" /> {portfolio.profile.location}
          </div>
        </div>

        <div className="rise delay-3 relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-card/35 blur-2xl" />
          <div className="glass-panel hero-card relative rounded-2xl p-5 sm:p-7">
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
              <div className="flex min-w-0 flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
                <img
                  src={profileImage}
                  alt={`Portrait of ${portfolio.profile.name}`}
                  className="size-20 shrink-0 rounded-full object-cover object-center ring-2 ring-azure/25 sm:size-24"
                  width={96}
                  height={96}
                  fetchPriority="high"
                />
                <div className="min-w-0">
                  <strong className="block text-base font-bold">{portfolio.profile.name}</strong>
                  <span className="font-mono text-xs text-mist">QA & Process Control</span>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold text-azure">
                QUALITY
              </span>
            </div>
            <div className="mt-5 overflow-hidden rounded-xl border border-card/80 bg-card/60 p-4 font-mono text-xs leading-6 text-mist">
              <span className="text-azure">quality_focus</span> = [<br />
              <span className="pl-4">&quot;Die Casting&quot;, &quot;Machining&quot;,</span>
              <br />
              <span className="pl-4">&quot;Sheet Metal&quot;, &quot;OEM Quality&quot;</span>
              <br />]
              <br />
              <span className="text-azure">improvement</span> = &quot;6.9% → 3.5% rejection&quot;
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <HeroStat value="5+" label="Years Experience" />
              <HeroStat value="3" label="Projects" />
              <HeroStat value="6.9% → 3.5%" label="Rejection" />
              <HeroStat value="1" label="Kaizen Award" />
            </div>
            <p className="mt-3 text-right font-mono text-xs text-mist">7 QC Tools · SPC · MSA</p>
          </div>
        </div>
      </section>

      <section
        id="work"
        className="section-anchor relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      >
        <SectionTitle
          index="01"
          label="Projects"
          title="Quality-focused manufacturing experience"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section
        id="experience"
        className="section-anchor relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      >
        <SectionTitle index="02" label="Experience" title="Quality engineering & process control" />
        <ol className="timeline-list">
          {portfolio.experience.map((item) => (
            <li key={`${item.company}-${item.date}`} className="timeline-item">
              <article className="glass-panel timeline-card rounded-xl p-5 sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold">{item.role}</h3>
                    <p className="mt-1 text-sm font-semibold text-azure">{item.company}</p>
                  </div>
                  <span className="font-mono text-xs text-mist">{item.date}</span>
                </div>
                <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-mist">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 shrink-0 text-azure"
                        size={16}
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="achievements"
        className="section-anchor relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      >
        <SectionTitle index="03" label="Achievements" title="Improvements with measurable impact" />
        <div className="grid gap-4 md:grid-cols-3">
          {portfolio.achievements.map((achievement) => (
            <article
              key={achievement.title}
              className={`glass-panel rounded-xl p-5 sm:p-6 ${achievement.kind === "rejection" ? "achievement-featured" : ""}`}
            >
              {achievement.kind === "rejection" ? (
                <div className="achievement-number flex flex-wrap items-center gap-2 font-mono text-2xl font-bold text-azure sm:text-3xl">
                  <span>6.9%</span>
                  <ArrowRight size={20} aria-hidden="true" />
                  <span>3.5%</span>
                </div>
              ) : achievement.kind === "award" ? (
                <Award className="text-azure" size={26} aria-hidden="true" />
              ) : (
                <CheckCircle2 className="text-azure" size={26} aria-hidden="true" />
              )}
              <h3 className="mt-4 text-base font-bold">{achievement.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{achievement.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="skills"
        className="section-anchor relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      >
        <SectionTitle
          index="04"
          label="Skills"
          title="Quality, manufacturing & technical strengths"
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {portfolio.skillGroups.map((group) => (
            <article
              key={group.title}
              className={`glass-panel rounded-xl p-5 sm:p-6 ${group.title === "Core Strengths" ? "lg:col-span-2" : ""}`}
            >
              <h3 className="text-base font-bold">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="skill-chip break-words rounded-lg bg-card/75 px-3 py-2 text-xs font-semibold"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div id="education" className="section-anchor mt-10">
          <SectionTitle index="05" label="Education" title="Education" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.education.map((item) => (
              <article key={item.qualification} className="glass-panel rounded-xl p-5">
                <span className="font-mono text-xs font-semibold text-azure">{item.year}</span>
                <h3 className="mt-2 text-base font-bold">{item.qualification}</h3>
                <p className="mt-1 text-sm text-mist">{item.institution}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="certifications"
        className="section-anchor relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      >
        <SectionTitle index="06" label="Certifications" title="Professional learning" />
        <div className="grid gap-4 md:grid-cols-2">
          {portfolio.certifications.map((document) => (
            <article
              key={document.name}
              className={`glass-panel flex flex-col rounded-xl p-5 sm:p-6 ${document.kind === "Summary" ? "md:col-span-2" : ""}`}
            >
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-azure">
                  {document.kind === "Certificate" ? (
                    <Award size={21} aria-hidden="true" />
                  ) : (
                    <FileText size={21} aria-hidden="true" />
                  )}
                </span>
                <div>
                  <span className="font-mono text-xs uppercase text-azure">{document.kind}</span>
                  <h3 className="mt-1 text-base font-bold">{document.name}</h3>
                  <p className="mt-1 text-sm text-mist">{document.issuer}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-mist">{document.description}</p>
              <dl className="mt-5 grid grid-cols-1 gap-x-4 gap-y-3 text-sm sm:grid-cols-2">
                {document.details.map((detail) => (
                  <Detail key={detail.label} label={detail.label} value={detail.value} />
                ))}
              </dl>
              <a
                href={document.file}
                target={document.download ? undefined : "_blank"}
                rel={document.download ? undefined : "noreferrer"}
                download={document.download || undefined}
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-primary-foreground"
              >
                {document.action} <ArrowRight size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section
        id="gallery"
        className="section-anchor relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      >
        <SectionTitle index="07" label="Gallery" title="Photos & Workshop" />
        <div className="columns-1 gap-4 sm:columns-2 xl:columns-3">
          {galleryImages.map((image, index) => (
            <figure
              key={image.src}
              className="glass-panel mb-4 break-inside-avoid overflow-hidden rounded-xl p-2.5 sm:p-3"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="block h-auto w-full rounded-lg object-contain"
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
              />
            </figure>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="section-anchor relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="glass-panel relative overflow-hidden rounded-2xl p-6 text-center sm:p-10 lg:p-14">
          <div
            className="absolute left-1/2 top-[-8rem] size-64 -translate-x-1/2 rounded-full bg-sky/35 blur-[80px]"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="font-mono text-xs uppercase text-azure">Contact</span>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold sm:text-4xl">
              Let&apos;s improve quality together.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-mist">
              {portfolio.profile.name} · {portfolio.profile.location}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                className="contact-link contact-link-primary"
                href={`mailto:${portfolio.profile.email}`}
              >
                <Mail size={17} aria-hidden="true" /> Email me
              </a>
              <a
                className="contact-link glass-panel"
                href={portfolio.profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="Message Rohit Mishra on WhatsApp"
              >
                <WhatsAppIcon /> WhatsApp
              </a>
              <a
                className="contact-link glass-panel"
                href={portfolio.profile.linkedIn}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Rohit Mishra's LinkedIn profile"
              >
                <Linkedin size={17} aria-hidden="true" /> LinkedIn
              </a>
              {portfolio.profile.phones.map((phone) => (
                <a
                  className="contact-link glass-panel"
                  key={phone}
                  href={`tel:${phone.replace(/\D/g, "")}`}
                >
                  <Phone size={16} aria-hidden="true" /> {phone}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="audio"
        className="section-anchor relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      >
        <SectionTitle
          index="08"
          label="Video"
          title="How Cars Are Made In Factories (Mega Factories Video)"
        />
        <div className="glass-panel rounded-xl p-4 sm:p-6">
          <video
            className="block max-h-[70vh] w-full rounded-lg bg-black"
            controls
            preload="metadata"
            playsInline
            aria-label="How Cars Are Made In Factories (Mega Factories Video)"
          >
            <source src={carFactoryVideo} type="video/mp4" />
            Your browser does not support the video element.
          </video>
        </div>
      </section>

      <footer className="relative z-10 mx-auto flex max-w-7xl flex-col gap-2 border-t border-card/70 px-4 py-6 text-xs text-mist sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <span>© 2026 {portfolio.profile.name}</span>
        <span>{portfolio.profile.title} · Die Casting · Machining · Sheet Metal</span>
      </footer>
    </main>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="grid min-h-20 min-w-0 place-content-center rounded-lg bg-card/60 px-2 py-3 text-center">
      <b className="block whitespace-nowrap text-[clamp(0.75rem,3vw,1rem)] leading-tight sm:text-base">
        {value}
      </b>
      <span className="mt-1 block text-xs leading-tight text-mist">{label}</span>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const image = projectImages[project.title];

  return (
    <article className="glass-panel project-card group overflow-hidden rounded-xl">
      <img
        src={image.src}
        alt={image.alt}
        className="project-visual project-photo w-full object-cover"
        width={538}
        height={538}
        loading="lazy"
        decoding="async"
      />
      <div className="p-5">
        <div className="font-mono text-xs uppercase text-azure">{project.category}</div>
        <h3 className="mt-2 text-lg font-bold">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-mist">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full bg-card/70 px-2.5 py-1.5 font-mono text-xs text-mist"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function SectionTitle({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <div className="mb-7">
      <div className="font-mono text-xs uppercase text-mist">
        {index} — {label}
      </div>
      <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">{title}</h2>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-mist">{label}</dt>
      <dd className="mt-1 break-words font-medium">{value}</dd>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" aria-hidden="true">
      <path
        d="M20.4 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.3l1.2-4.8A8.4 8.4 0 1 1 20.4 11.7Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M8.2 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .3-.1 1-.6 1.4-.5.5-1.1.7-1.7.6-1-.1-2.4-.7-3.9-2-1.3-1.2-2.1-2.7-2.3-3.7-.2-.9.2-1.7.8-2.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

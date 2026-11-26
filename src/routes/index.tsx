import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { MessageSquare, Users, Lightbulb, Puzzle, Sparkles, FileSpreadsheet, GraduationCap, Presentation, BookOpen, Bot, Mail, Linkedin, Instagram, Github, ArrowRight, User, Menu, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samdish Malhotra — Portfolio" },
      { name: "description", content: "Portfolio of Samdish Malhotra: Aspiring Professional, Creative Thinker, Lifelong Learner." },
      { property: "og:title", content: "Samdish Malhotra — Portfolio" },
      { property: "og:description", content: "Aspiring Professional | Creative Thinker | Lifelong Learner" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = ["Home", "About", "Skills", "Projects", "Education", "Contact"];
const skills = [
  { icon: MessageSquare, name: "Communication", text: "Clear, confident speaking and writing." },
  { icon: Users, name: "Teamwork", text: "Collaborating to reach shared goals." },
  { icon: Lightbulb, name: "Creativity", text: "Fresh ideas and original thinking." },
  { icon: Puzzle, name: "Problem-Solving", text: "Breaking challenges into solutions." },
  { icon: Sparkles, name: "Generative AI Tools", text: "ChatGPT, image and content AI tools." },
  { icon: FileSpreadsheet, name: "Microsoft Office", text: "Word, Excel and PowerPoint." },
];
const projects = [
  { icon: BookOpen, tag: "Academic Project", title: "Market Research Study", text: "Researched consumer trends and presented insights with data-driven recommendations." },
  { icon: Presentation, tag: "Presentation", title: "Future of Digital Business", text: "A visual presentation on how technology is reshaping modern businesses." },
  { icon: FileSpreadsheet, tag: "Assignment", title: "Business Data Analysis", text: "Organised and analysed data in Excel with charts and clear summaries." },
  { icon: Bot, tag: "AI Work", title: "AI Content Creation", text: "Explored generative AI tools to create written and visual content efficiently." },
];
const education = [
  { years: "2024 — Present", title: "Undergraduate Degree", place: "College / University Name", text: "Currently pursuing my degree with focus on business and technology." },
  { years: "2022 — 2024", title: "Senior Secondary (Class XII)", place: "School Name", text: "Completed higher secondary education." },
  { years: "2020 — 2022", title: "Secondary (Class X)", place: "School Name", text: "Completed secondary education." },
];
const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Mail, label: "Email", href: "mailto:samdish@example.com" },
];

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please enter a message").max(1000),
});

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-12 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">{kicker}</p>
      <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-primary" />
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = schema.safeParse(data);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#home" className="font-display text-xl font-bold">Samdish<span className="text-primary">.</span></a>
          <nav className="hidden gap-7 md:flex">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="text-sm font-medium text-muted-foreground transition hover:text-primary">{n}</a>)}
          </nav>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav className="flex flex-col gap-1 border-t border-border px-5 py-3 md:hidden">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="py-2 font-medium">{n}</a>)}
          </nav>
        )}
      </header>

      <section id="home" className="hero-bg flex min-h-screen items-center pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.3fr_1fr]">
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
            <p className="inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground">👋 Welcome to my portfolio</p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-tight md:text-6xl">Hi, I'm <span className="text-primary">Samdish Malhotra</span></h1>
            <p className="mt-4 text-lg font-medium text-muted-foreground">Aspiring Professional | Creative Thinker | Lifelong Learner</p>
            <p className="mt-4 max-w-lg text-muted-foreground">A college student passionate about technology, creativity and business — always eager to learn and grow.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">View My Work <ArrowRight className="h-4 w-4" /></a>
              <a href="#contact" className="btn-outline">Contact Me</a>
            </div>
          </div>
          <div className="flex justify-center animate-in fade-in zoom-in-95 duration-1000">
            <div className="float relative">
              <div className="absolute -inset-4 rounded-full bg-primary/15 blur-2xl" />
              <div className="relative flex h-64 w-64 items-center justify-center rounded-full border-8 border-background bg-gradient-to-br from-primary to-primary-glow shadow-elegant md:h-80 md:w-80">
                <User className="h-32 w-32 text-primary-foreground/90" strokeWidth={1.2} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-24">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <Heading kicker="Get to know me" title="About Me" />
          <p className="text-lg leading-relaxed text-muted-foreground">
            I'm Samdish, a college student with a deep curiosity for <strong className="text-foreground">technology</strong>, <strong className="text-foreground">creativity</strong> and <strong className="text-foreground">business</strong>. I love learning new skills, exploring how AI is changing the world, and turning ideas into meaningful work. I'm building a strong foundation for a professional career through academics, projects and teamwork.
          </p>
        </div>
      </section>

      <section id="skills" className="bg-secondary py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Heading kicker="What I bring" title="My Skills" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map(({ icon: I, name, text }) => (
              <div key={name} className="card-lift rounded-2xl bg-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary"><I className="h-6 w-6" /></div>
                <h3 className="mt-4 font-display text-lg font-semibold">{name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Heading kicker="My work" title="My Projects" />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map(({ icon: I, tag, title, text }) => (
              <div key={title} className="card-lift group overflow-hidden rounded-2xl bg-card">
                <div className="flex h-36 items-center justify-center bg-gradient-to-br from-primary to-primary-glow">
                  <I className="h-14 w-14 text-primary-foreground transition group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{tag}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="bg-secondary py-24">
        <div className="mx-auto max-w-3xl px-5">
          <Heading kicker="My journey" title="Education" />
          <div className="space-y-6 border-l-2 border-primary/30 pl-8">
            {education.map((e) => (
              <div key={e.title} className="card-lift relative rounded-2xl bg-card p-6">
                <span className="absolute -left-[46px] top-6 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground"><GraduationCap className="h-4 w-4" /></span>
                <p className="text-sm font-semibold text-primary">{e.years}</p>
                <h3 className="mt-1 font-display text-lg font-semibold">{e.title}</h3>
                <p className="text-sm font-medium">{e.place}</p>
                <p className="mt-2 text-sm text-muted-foreground">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24">
        <div className="mx-auto max-w-5xl px-5">
          <Heading kicker="Let's connect" title="Contact Me" />
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="text-muted-foreground">Have a question, opportunity or just want to say hello? I'd love to hear from you.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {socials.map(({ icon: I, label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary transition hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground"><I className="h-5 w-5" /></a>
                ))}
              </div>
            </div>
            <form onSubmit={submit} className="card-lift space-y-4 rounded-2xl bg-card p-6" noValidate>
              {(["name", "email", "message"] as const).map((f) => (
                <div key={f}>
                  <label className="mb-1 block text-sm font-medium capitalize" htmlFor={f}>{f}</label>
                  {f === "message"
                    ? <textarea id={f} name={f} rows={5} maxLength={1000} className="field" />
                    : <input id={f} name={f} type={f === "email" ? "email" : "text"} maxLength={f === "email" ? 255 : 100} className="field" />}
                  {errors[f] && <p className="mt-1 text-xs text-destructive">{errors[f]}</p>}
                </div>
              ))}
              <button type="submit" className="btn-primary w-full justify-center">Send Message <ArrowRight className="h-4 w-4" /></button>
              {sent && <p className="text-center text-sm font-medium text-primary">Thanks! Your message has been sent.</p>}
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">© 2026 Samdish Malhotra. All rights reserved.</footer>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from '@tanstack/react-start';
import { Button } from '@/components/ui/button';
import { PortfolioChat } from '@/components/portfolio-chat';
import { contactSchema } from '@/lib/contact-schema';
import { submitContact } from '@/lib/contact.functions';
import { MessageSquare, Users, Lightbulb, Puzzle, Sparkles, FileSpreadsheet, GraduationCap, Presentation, BookOpen, Bot, ArrowRight, Menu, X } from "lucide-react";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { name: "google-site-verification", content: "edqiOL_kS4Sd1e-AKda0DPDGKfF6899Z_Zw_wG076TE" },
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
  { years: "2026 — Present", title: "BBA New Age Digital Marketing", place: "JECRC University", text: "Currently pursuing a Bachelor of Business Administration in New Age Digital Marketing." },
  { years: "2025— 2026", title: "Senior Secondary (Class XII)", place: "MODERN SCHOOL", text: "Completed higher secondary education." },
  { years: "2023 — 2024", title: "Secondary (Class X)", place: "MODERN SCHOOL", text: "Completed secondary education." },
];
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
  const [sending, setSending] = useState(false);
  const [active, setActive] = useState('home');
  const sendContact = useServerFn(submitContact);

  useEffect(() => {
    const update = () => {
      const current = nav.map(n => document.getElementById(n.toLowerCase()))
        .filter((section): section is HTMLElement => section !== null)
        .filter(section => section.getBoundingClientRect().top <= 160).at(-1);
      if (current) setActive(current.id);
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) setActive('contact');
    };
    const observer = new IntersectionObserver(update, { rootMargin: '-80px 0px -50% 0px', threshold: [0, 1] });
    nav.forEach(n => { const section = document.getElementById(n.toLowerCase()); if (section) observer.observe(section); });
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => { observer.disconnect(); window.removeEventListener('scroll', update); };
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    setSent(false);
    const data = Object.fromEntries(new FormData(form));
    const r = contactSchema.safeParse(data);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSending(true);
    try {
      await sendContact({ data: r.data });
      setSent(true);
      form.reset();
    } catch {
      setErrors({ form: 'Your message could not be saved. Please try again.' });
    } finally { setSending(false); }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#home" className="font-display text-xl font-bold">Samdish<span className="text-primary">.</span></a>
          <nav className="hidden gap-7 md:flex">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} aria-current={active === n.toLowerCase() ? 'location' : undefined} className={`border-b-2 py-2 text-sm font-medium transition hover:text-primary ${active === n.toLowerCase() ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}>{n}</a>)}
          </nav>
          <Button variant="ghost" size="icon" className="h-11 w-11 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} aria-controls="mobile-navigation">{open ? <X /> : <Menu />}</Button>
        </div>
        {open && (
          <nav id="mobile-navigation" className="flex flex-col gap-1 border-t border-border px-5 py-3 md:hidden">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} aria-current={active === n.toLowerCase() ? 'location' : undefined} className={`min-h-11 rounded-md px-3 py-3 font-medium ${active === n.toLowerCase() ? 'bg-accent text-primary' : 'text-foreground'}`}>{n}</a>)}
          </nav>
        )}
      </header>

      <section id="home" className="border-b border-border pt-32 pb-14 md:pt-40 md:pb-20">
        <div className="mx-auto w-full max-w-6xl px-5">
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
            <p className="text-sm font-semibold text-primary">JECRC University · BBA New Age Digital Marketing</p>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight md:text-6xl">Samdish Malhotra</h1>
            <p className="mt-4 text-lg font-medium text-muted-foreground">Aspiring Professional | Creative Thinker | Lifelong Learner</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">I'm a BBA New Age Digital Marketing student at JECRC University, interested in technology, creativity and business. I'm seeking work-from-home opportunities.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12"><a href="#projects">View My Work <ArrowRight /></a></Button>
              <Button asChild variant="outline" size="lg" className="h-12"><a href="#contact">Contact Me</a></Button>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-24">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <Heading kicker="Get to know me" title="About Me" />
          <p className="text-lg leading-relaxed text-muted-foreground">
            I'm Samdish Malhotra, studying <strong className="text-foreground">BBA New Age Digital Marketing</strong> at <strong className="text-foreground">JECRC University</strong>. My interests include technology, creativity and business. I'm looking for work-from-home opportunities where I can continue learning and apply what I study.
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
            </div>
            <form onSubmit={submit} className="card-lift space-y-4 rounded-2xl bg-card p-6" noValidate>
              <div hidden aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
              {(["name", "email", "message"] as const).map((f) => (
                <div key={f}>
                  <label className="mb-1 block text-sm font-medium capitalize" htmlFor={f}>{f}</label>
                  {f === "message"
                    ? <textarea id={f} name={f} rows={5} maxLength={1000} className="field" />
                    : <input id={f} name={f} type={f === "email" ? "email" : "text"} maxLength={f === "email" ? 255 : 100} className="field" />}
                  {errors[f] && <p className="mt-1 text-xs text-destructive">{errors[f]}</p>}
                </div>
              ))}
              <Button type="submit" disabled={sending} className="h-12 w-full">{sending ? 'Saving…' : 'Send Message'} <ArrowRight /></Button>
              {errors['form'] && <p role="alert" className="text-sm text-destructive">{errors['form']}</p>}
              {sent && <p role="status" className="text-center text-sm font-medium text-primary">Thank you! Your message has been saved for Samdish.</p>}
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">© 2026 Samdish Malhotra. All rights reserved.</footer>
      <PortfolioChat />
    </div>
  );
}

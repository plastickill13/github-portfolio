import { useState, type FormEvent, type ReactNode } from "react"
import {
  ArrowRight,
  Briefcase,
  Download,
  ExternalLink,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons"
import { ExperienceTimeline } from "@/components/experience-timeline"
import { ParallaxImage, Reveal, ScrollProgress } from "@/components/scroll-effects"
import { SiteHeader } from "@/components/site-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { education, interests, profile, projects, skills } from "@/data/profile"
import { toolLogos } from "@/data/tool-logos"
import { cn } from "@/lib/utils"

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

function SocialLinks() {
  const links = [
    { href: profile.socials.github, label: "GitHub", icon: <GitHubIcon className="size-4" /> },
    {
      href: profile.socials.linkedin,
      label: "LinkedIn",
      icon: <LinkedInIcon className="size-4" />,
    },
    { href: `mailto:${profile.email}`, label: "Email", icon: <Mail /> },
  ]
  return (
    <div className="flex items-center gap-2">
      {links.map((l) => (
        <Tooltip key={l.label}>
          <TooltipTrigger asChild>
            <Button variant="outline" size="icon-lg" asChild>
              <a
                href={l.href}
                aria-label={l.label}
                {...(l.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {l.icon}
              </a>
            </Button>
          </TooltipTrigger>
          <TooltipContent>{l.label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_20%_0%,color-mix(in_oklch,var(--foreground)_7%,transparent),transparent)]"
      />
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-[1.3fr_1fr]">
        <div>
          <Badge variant="outline" className="gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            {profile.currentRole}
          </Badge>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Hi, I&apos;m {profile.name}.
          </h1>
          <p className="mt-3 text-xl text-muted-foreground sm:text-2xl">{profile.title}</p>
          <p className="mt-6 max-w-xl leading-relaxed text-pretty text-muted-foreground">
            I build database-driven web applications and scalable web scraping and data extraction
            pipelines, and I lead the web scraping team at Metawatt.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" className="h-10 px-4" asChild>
              <a href="#contact">
                Get in touch <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="h-10 px-4" asChild>
              <a href={profile.cvUrl} download="Joerock_Valleser_CV.pdf">
                <Download data-icon="inline-start" /> Download CV
              </a>
            </Button>
          </div>
          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>
        <div className="mx-auto w-full max-w-xs md:max-w-none">
          <ParallaxImage
            src="/images/joerock-portrait.jpg"
            alt={`Portrait of ${profile.name}`}
            className="aspect-[4/5] w-full object-cover object-[50%_25%] grayscale"
          />
        </div>
      </div>
    </section>
  )
}

function About() {
  const facts = [
    { icon: <Mail />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: <Phone />, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: <MapPin />, label: "Location", value: profile.location },
    { icon: <Languages />, label: "Languages", value: profile.languages.join(", ") },
  ]
  return (
    <Section id="about" eyebrow="About" title="Objective">
      <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-pretty">{profile.summary}</p>
        </Reveal>
        <Reveal index={1}>
          <Card>
            <CardContent>
              <dl className="grid gap-4">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 text-muted-foreground [&_svg]:size-4"
                      aria-hidden="true"
                    >
                      {f.icon}
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs text-muted-foreground">{f.label}</dt>
                      <dd className="truncate font-medium">
                        {f.href ? (
                          <a href={f.href} className="underline-offset-4 hover:underline">
                            {f.value}
                          </a>
                        ) : (
                          f.value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}

function ExperienceSection() {
  return (
    <Section id="experience" eyebrow="Work experience" title="Where I've worked">
      <ExperienceTimeline />
    </Section>
  )
}

function ToolLogo({ name }: { name: string }) {
  const logo = toolLogos[name]
  if (!logo) return null
  return (
    <img
      src={logo.src}
      alt=""
      aria-hidden="true"
      width={logo.width}
      height={14}
      className={cn(
        "h-3.5 w-auto shrink-0",
        logo.mono === "black" && "dark:invert",
        logo.mono === "white" && "invert dark:invert-0"
      )}
    />
  )
}

function SkillsSection() {
  return (
    <Section id="skills" eyebrow="Technical skills" title="Tools I work with">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.category} index={i % 3}>
            <Card size="sm" className="h-full">
              <CardHeader>
                <CardTitle className="text-sm">{group.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-wrap gap-1.5" aria-label={group.category}>
                  {group.items.map((s) => (
                    <li key={s}>
                      <Badge
                        variant="secondary"
                        className={group.logos ? "h-6 gap-1.5" : undefined}
                      >
                        {group.logos && <ToolLogo name={s} />}
                        {s}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function ProjectsSection() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work">
      {/* Two wide cards, then rows of three. */}
      <div className="grid gap-4 md:grid-cols-6">
        {projects.map((p, i) => (
          <Reveal
            key={p.name}
            index={i < 2 ? i : (i - 2) % 3}
            className={i < 2 ? "md:col-span-3" : "md:col-span-2"}
          >
            <Card className="h-full">
              <CardHeader>
                <Badge variant="outline">{p.tag}</Badge>
                <CardTitle className="mt-2 text-lg">{p.name}</CardTitle>
                <CardDescription className="leading-relaxed">{p.description}</CardDescription>
              </CardHeader>
              {p.stack && (
                <CardContent className="mt-auto">
                  <ul className="flex flex-wrap gap-1.5" aria-label={`${p.name} tech stack`}>
                    {p.stack.map((s) => (
                      <li key={s}>
                        <Badge variant="secondary">{s}</Badge>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              )}
              {p.link && (
                <CardFooter>
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${p.name} (opens in a new tab)`}
                    >
                      Visit website <ExternalLink data-icon="inline-end" />
                    </a>
                  </Button>
                </CardFooter>
              )}
              {p.download && (
                <CardFooter>
                  <Button variant="outline" size="sm" asChild>
                    <a href={p.download} download>
                      <Download data-icon="inline-start" /> Download source
                    </a>
                  </Button>
                </CardFooter>
              )}
            </Card>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        More on{" "}
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground underline underline-offset-4"
        >
          GitHub
        </a>
        .
      </p>
    </Section>
  )
}

function EducationSection() {
  return (
    <Section id="education" eyebrow="Education & interests" title="Background">
      <div className="grid gap-4 md:grid-cols-2">
        <Reveal>
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2 text-muted-foreground">
                <GraduationCap className="size-4" aria-hidden="true" />
                <span className="text-sm">{education.period}</span>
              </div>
              <CardTitle className="text-lg">{education.degree}</CardTitle>
              <CardDescription>{education.school}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium">Relevant coursework</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {education.coursework.map((c) => (
                  <li key={c}>
                    <Badge variant="secondary">{c}</Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Reveal>
        <Reveal index={1}>
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Sparkles className="size-4" aria-hidden="true" />
                <span className="text-sm">Interests</span>
              </div>
              <CardTitle className="text-lg">What I&apos;m exploring</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-wrap gap-1.5">
                {interests.map((i) => (
                  <li key={i}>
                    <Badge variant="outline">{i}</Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}

function ContactSection() {
  const [message, setMessage] = useState("")

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const text = message.trim()
    if (!text) return
    const encoded = encodeURIComponent(`Hello Joerock, ${text}`)
    window.open(
      `https://api.whatsapp.com/send?phone=${profile.whatsappNumber}&text=${encoded}`,
      "_blank",
      "noopener"
    )
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Let's work together">
      <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="size-4" aria-hidden="true" /> Send a message
              </CardTitle>
              <CardDescription>Opens WhatsApp with your message ready to send.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSubmit} className="grid gap-3">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={6}
                  required
                  placeholder="Tell me about your project…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <Button type="submit" className="h-10 w-full sm:w-fit sm:px-4">
                  Send via WhatsApp <ArrowRight data-icon="inline-end" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </Reveal>
        <Reveal index={1}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="size-4" aria-hidden="true" /> Contact details
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 hover:underline"
              >
                <Mail className="size-4 text-muted-foreground" aria-hidden="true" /> {profile.email}
              </a>
              <a href={profile.phoneHref} className="flex items-center gap-2 hover:underline">
                <Phone className="size-4 text-muted-foreground" aria-hidden="true" />{" "}
                {profile.phone}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="size-4 text-muted-foreground" aria-hidden="true" />{" "}
                {profile.location}
              </p>
            </CardContent>
            <CardFooter>
              <SocialLinks />
            </CardFooter>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-background px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:ring-3 focus:ring-ring/50"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Separator />
        <ExperienceSection />
        <Separator />
        <SkillsSection />
        <Separator />
        <ProjectsSection />
        <Separator />
        <EducationSection />
        <Separator />
        <ContactSection />
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <a href="#top" className="hover:text-foreground">
            Back to top
          </a>
        </div>
      </footer>
    </>
  )
}

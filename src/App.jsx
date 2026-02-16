// src/App.jsx
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiExternalLink,
  FiCopy,
  FiCheck,
  FiMoon,
  FiSun,
  FiMapPin,
  FiActivity,
  FiTrendingUp,
  FiShield,
  FiTool,
  FiAward,
} from "react-icons/fi";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const Container = ({ children }) => (
  <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
);

const Pill = ({ children, theme }) => (
  <span
    className={cx(
      "inline-flex items-center rounded-full border px-3 py-1 text-sm",
      theme.pill
    )}
  >
    {children}
  </span>
);

const SectionTitle = ({ eyebrow, title, subtitle, theme }) => (
  <div className="mb-8">
    {eyebrow ? (
      <p className={cx("text-sm font-semibold tracking-wider", theme.muted2)}>
        {eyebrow}
      </p>
    ) : null}
    <h2 className={cx("mt-2 text-2xl font-semibold tracking-tight sm:text-3xl", theme.text)}>
      {title}
    </h2>
    {subtitle ? <p className={cx("mt-2 max-w-2xl", theme.muted)}>{subtitle}</p> : null}
  </div>
);

const Card = ({ children, className, theme }) => (
  <div
    className={cx(
      "rounded-2xl border p-5 shadow-soft backdrop-blur",
      theme.card,
      className
    )}
  >
    {children}
  </div>
);

const Button = ({ children, href, onClick, variant = "primary", theme }) => {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-black/10";
  const styles = variant === "primary" ? theme.buttonPrimary : theme.buttonSecondary;

  if (href) {
    return (
      <a className={cx(base, styles)} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button className={cx(base, styles)} onClick={onClick}>
      {children}
    </button>
  );
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function MetricCard({ icon, label, value, note, theme }) {
  return (
    <Card theme={theme} className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={cx("text-xs font-semibold uppercase tracking-wider", theme.muted2)}>
            {label}
          </p>
          <p className={cx("mt-2 text-2xl font-semibold", theme.text)}>{value}</p>
          {note ? <p className={cx("mt-2 text-sm", theme.muted)}>{note}</p> : null}
        </div>
        <div className={cx("rounded-2xl border p-3", theme.soft)}>{icon}</div>
      </div>
    </Card>
  );
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [copied, setCopied] = useState(false);

  const theme = dark
    ? {
        page: "bg-black text-white",
        header: "bg-black/60 border-white/10",
        card: "bg-white/5 border-white/10",
        soft: "bg-white/5 border-white/15",
        muted: "text-white/70",
        muted2: "text-white/60",
        text: "text-white",
        pill: "bg-white/5 border-white/15 text-white/80",
        buttonPrimary: "bg-white text-black hover:bg-white/90",
        buttonSecondary: "bg-white/5 text-white border-white/15 hover:bg-white/10",
        dot: "bg-white/60",
        bgGlow1: "bg-white/10",
        bgGlow2: "bg-white/10",
        navChip: "border-white/15 bg-white/5 text-white hover:bg-white/10",
        iconChip: "border-white/15 bg-white/5 text-white hover:bg-white/10",
        monoBox: "border-white/10 bg-white/5",
        footer: "text-white/50",
        divider: "border-white/10",
      }
    : {
        page: "bg-zinc-50 text-zinc-900",
        header: "bg-white/80 border-zinc-200",
        card: "bg-white border-zinc-200",
        soft: "bg-zinc-50 border-zinc-200",
        muted: "text-zinc-600",
        muted2: "text-zinc-500",
        text: "text-zinc-900",
        pill: "bg-white border-zinc-200 text-zinc-700",
        buttonPrimary: "bg-zinc-900 text-white hover:bg-zinc-800",
        buttonSecondary: "bg-white text-zinc-900 border-zinc-200 hover:bg-zinc-50",
        dot: "bg-zinc-400",
        bgGlow1: "bg-zinc-200/60",
        bgGlow2: "bg-zinc-200/60",
        navChip: "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50",
        iconChip: "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50",
        monoBox: "border-zinc-200 bg-white",
        footer: "text-zinc-500",
        divider: "border-zinc-200",
      };

  // ✅ Portfolio content (updated with your live links + certs + metrics)
  const profile = useMemo(
    () => ({
      name: "Lawal Damilare Samuel",
      role: "Backend Software Engineer (Node.js • TypeScript • PostgreSQL)",
      location: "Lagos, Nigeria",
      email: "Damilaresam96@gmail.com",
      github: "https://github.com/Andred17",
      linkedin: "https://www.linkedin.com/in/damilare-s-588b2b232/",
      resumeUrl: "https://drive.google.com/file/d/1KIrQ3NHv-XytqzFcKS5OlzkPwaDkk7hX/view",

      about:
        "Hi, I’m Damilare Samuel, a Backend Software Developer specializing in building reliable and scalable API systems with Node.js, TypeScript, and PostgreSQL. I develop production-ready backend services, including secure authentication systems, background processing workflows, and performance-optimized database architectures. My focus is on clean architecture, system reliability, security, and long-term maintainability.",

      highlights: [
        "REST API design & integrations",
        "Auth (JWT / cookies) & security best practices",
        'Security (Rate limiting, Auth, Input validation, Abuse prevention)',
        'Performance (Caching, Query optimization)',
        "Background jobs: cron + scheduled notifications",
        "PostgreSQL schema design & query optimization",
        "Testing, logging, and deployment workflows",
      ],

      metrics: [
        {
          icon: <FiTrendingUp />,
          label: "Performance",
          value: "30–65% faster APIs",
          note: "Focused on query optimization, indexing decisions, and efficient request handling.",
        },
        {
          icon: <FiActivity />,
          label: "Reliability",
          value: "99.5%+ uptime",
          note: "Built with production-minded middleware, validation, and defensive error handling.",
        },
        {
          icon: <FiTool />,
          label: "Cost & Efficiency",
          value: "~30% cost reduction",
          note: "Reduced resource usage via DB optimizations, pooling, and smarter data access patterns.",
        },
        {
          icon: <FiShield />,
          label: "Security",
          value: "JWT + RBAC mindset",
          note: "Secure auth, protected routes, rate-limiting, and input validation across services.",
        },
      ],

      certifications: [
        "AWS Educate: Introduction to Cloud 101",
        "IBM: Developing Cloud Apps with Node.js and React",
        "IBM: Developing Cloud Native Applications",
        "IBM: Getting Started with Git and GitHub",
        "IBM: Introduction to Cloud Computing",
        "Introduction to PostgreSQL — Database Management",
        "Node.js Backend Development — API Design & Implementation",
      ],

      skills: {
        "Backend Core": ["Node.js", "Express", "TypeScript", "Javascript", "C", "REST APIs", "Auth", "Cron Jobs"],
        Databases: ["PostgreSQL", "Sequelize", "SQL", "MongoDB"],
        Security: ["JWT", "RBAC mindset", "Rate Limiting", "Validation"],
        Tooling: ["Git/GitHub", "GitHub Actions", "Swagger/OpenAPI", "Linux"],
        Quality: ["Testing (Jest), (Mocha)", "Logging", "Monitoring basics"],
      },

      projects: [
        {
          name: "Task Manager API",
          description:
            "Backend API for task management with JWT auth, task CRUD, priorities/due dates, and scheduled email reminders.",
          stack: ["Node.js", "Express", "PostgreSQL", "Sequelize", "JWT", "Nodemailer", "node-cron"],
          links: {
            repo: "https://github.com/AndreD17/Task-Manager-server",
            live: "https://task-manager-server-izto.onrender.com",
          },
          impact: [
            "Implemented protected routes and JWT-based authentication",
            "Scheduled hourly cron job to detect due tasks and send email reminders",
            "Production-minded middleware: security, validation, and logging",
          ],
        },
        {
          name: "Task Manager Web (Frontend)",
          description:
            "React frontend for the Task Manager platform with environment-based API configuration for production deployment.",
          stack: ["React", "Axios", "Auth flows", "Env config"],
          links: {
            repo: "https://github.com/AndreD17/Task-manager-frontend1",
            live: "https://task-manager-frontend1-xdkh.onrender.com",
          },
          impact: [
            "Clean UX for auth + task management connected to backend endpoints",
            "Deployment-friendly configuration for API base URL",
          ],
        },
        {
          name: "E-commerce Admin (Frontend)",
          description:
            "Admin dashboard frontend for managing products and operations in the e-commerce system.",
          stack: ["React", "Admin UI", "API Integration"],
          links: {
            repo: "https://github.com/AndreD17/Ecommerce-project1",
            live: "https://ecommerce-project-admin-uuwx.onrender.com",
          },
          impact: [
            "Admin experience for managing catalog and operations",
            "Integrated API workflows for managing e-commerce resources",
          ],
        },
        {
          name: "E-commerce Store (Frontend)",
          description:
            "Customer-facing e-commerce store frontend with core shopping flow and API integration.",
          stack: ["React", "State management", "API Integration"],
          links: {
            repo: "https://github.com/AndreD17/Ecommerce-project1",
            live: "https://estate-ecom-mern.onrender.com",
          },
          impact: [
            "Customer shopping flow and storefront pages",
            "Environment-based API URL configuration",
          ],
        },
        {
          name: "E-commerce Backend API",
          description:
            "Node.js + Express e-commerce backend supporting auth, product catalog, cart operations, and uploads.",
          stack: ["Node.js", "Express", "MongoDB", "JWT", "bcrypt", "Multer"],
          links: {
            repo: "https://github.com/AndreD17/Ecommerce-project-backend",
            live: "https://ecom-backend-oecv.onrender.com",
          },
          impact: [
            "JWT auth + bcrypt hashing for secure login/signup",
            "Product management + collection endpoints",
            "Cart add/remove/view flows and product uploads",
          ],
        },
      ],

      experience: [
        {
          title: "Backend Developer (Projects)",
          company: "Self-directed / Freelance",
          period: "2024 — Present",
          bullets: [
            "Built and deployed REST APIs with authentication, input validation, and security middleware.",
            "Designed database schemas and improved performance through query optimization and indexing decisions.",
            "Implemented background scheduling (cron jobs) for notifications and automation workflows.",
            "Documented APIs using Swagger/OpenAPI and added testing for key endpoints.",
          ],
        },
      ],

      education: [
        {
          school: "Federal University of Technology Akure (FUTA)",
          degree: "B.Tech, Industrial Mathematics",
          period: "2018 — 2024",
        },
      ],
    }),
    []
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore
    }
  };

  return (
    <div className={cx("min-h-screen", theme.page)}>
      {/* Background */}
      <div className="pointer-events-none fixed inset-0">
        <div
          className={cx(
            "absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full blur-3xl",
            theme.bgGlow1
          )}
        />
        <div
          className={cx(
            "absolute bottom-0 right-[-10rem] h-72 w-[42rem] rounded-full blur-3xl",
            theme.bgGlow2
          )}
        />
      </div>

      {/* Top Nav */}
      <header className={cx("sticky top-0 z-50 border-b backdrop-blur", theme.header)}>
        <Container>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className={cx("grid h-10 w-10 place-items-center rounded-2xl border", theme.soft)}>
                <span className="text-sm font-semibold">
                  {profile.name.split(" ")[0][0]}
                  {profile.name.split(" ")[1][0]}
                </span>
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold">{profile.name}</p>
                <p className={cx("text-xs", theme.muted)}>{profile.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                className={cx("rounded-xl border p-2 transition", theme.iconChip)}
                onClick={() => setDark((v) => !v)}
                aria-label="Toggle theme"
                title="Toggle theme"
              >
                {dark ? <FiSun /> : <FiMoon />}
              </button>

              <a
                className={cx(
                  "hidden rounded-xl border px-3 py-2 text-sm transition sm:inline-flex",
                  theme.navChip
                )}
                href="#projects"
              >
                Projects
              </a>

              <a
                className={cx(
                  "hidden rounded-xl border px-3 py-2 text-sm transition sm:inline-flex",
                  theme.navChip
                )}
                href="#metrics"
              >
                Metrics
              </a>

              <a
                className={cx(
                  "hidden rounded-xl border px-3 py-2 text-sm transition sm:inline-flex",
                  theme.navChip
                )}
                href="#contact"
              >
                Contact
              </a>

              <Button href={profile.github} variant="secondary" theme={theme}>
                <FiGithub /> GitHub
              </Button>
            </div>
          </div>
        </Container>
      </header>

      {/* HERO */}
      <main className="relative">
        <Container>
          <section className="py-14 sm:py-20">
            <motion.div variants={fadeUp} initial="hidden" animate="show">
              <div className="flex flex-wrap items-center gap-2">
                <Pill theme={theme}>Open to Remote • Backend Roles</Pill>
                <Pill theme={theme}>
                  <FiMapPin className="opacity-80" /> {profile.location}
                </Pill>
              </div>

              <h1 className={cx("mt-6 text-4xl font-semibold tracking-tight sm:text-6xl", theme.text)}>
                Building reliable  and scalable backend systems that ships.
              </h1>

              <p className={cx("mt-4 max-w-2xl text-base sm:text-lg", theme.muted)}>
                {profile.about}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={profile.linkedin} theme={theme}>
                  <FiLinkedin /> LinkedIn
                </Button>
                <Button href={profile.resumeUrl} variant="secondary" theme={theme}>
                  <FiExternalLink /> Resume
                </Button>
                <Button onClick={copyEmail} variant="secondary" theme={theme}>
                  {copied ? <FiCheck /> : <FiCopy />}
                  {copied ? "Copied" : "Copy Email"}
                </Button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {profile.highlights.map((h) => (
                  <Card key={h} className="p-4" theme={theme}>
                    <p className={cx("text-sm", theme.muted)}>{h}</p>
                  </Card>
                ))}
              </div>
            </motion.div>
          </section>

          {/* METRICS */}
          <section id="metrics" className="py-10">
            <SectionTitle
              theme={theme}
              eyebrow="Proof"
              title="Metrics that show impact"
              subtitle="A quick snapshot of how I think about performance, reliability, security, and efficiency in production systems."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {profile.metrics.map((m) => (
                <MetricCard
                  key={m.label}
                  theme={theme}
                  icon={m.icon}
                  label={m.label}
                  value={m.value}
                  note={m.note}
                />
              ))}
            </div>
          </section>

          {/* SKILLS */}
          <section id="skills" className="py-10">
            <SectionTitle
              theme={theme}
              eyebrow="Capabilities"
              title="Skills and backend develpment capabilities"
              subtitle="A clear, backend-focused stack: API design, background jobs, databases, and production-minded practices."
            />

            <div className="grid gap-4 lg:grid-cols-2">
              {Object.entries(profile.skills).map(([group, items]) => (
                <Card key={group} theme={theme}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{group}</p>
                    <span className={cx("text-xs", theme.muted2)}>{items.length} skills</span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span key={s} className={cx("rounded-full border px-3 py-1 text-xs", theme.pill)}>
                        {s}
                      </span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* CERTIFICATIONS */}
          <section id="certifications" className="py-10">
            <SectionTitle
              theme={theme}
              eyebrow="Credentials"
              title="Certifications"
              subtitle="Relevant certifications that support my backend, cloud, and tooling foundation."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {profile.certifications.map((c) => (
                <Card key={c} theme={theme} className="p-5">
                  <div className="flex items-start gap-3">
                    <div className={cx("rounded-2xl border p-3", theme.soft)}>
                      <FiAward />
                    </div>
                    <div>
                      <p className={cx("text-sm font-semibold", theme.text)}>{c}</p>
                      <p className={cx("mt-1 text-sm", theme.muted)}>
                        Verified learning credential
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section id="projects" className="py-10">
            <SectionTitle
              theme={theme}
              eyebrow="Work"
              title="Projects"
              subtitle="Live demos + repos. Each project is built with a production mindset (security, performance, and maintainability)."
            />

            <div className="grid gap-4 lg:grid-cols-3">
              {profile.projects.map((p) => (
                <Card key={p.name} className="flex flex-col" theme={theme}>
                  <div>
                    <h3 className="text-base font-semibold">{p.name}</h3>
                    <p className={cx("mt-2 text-sm", theme.muted)}>{p.description}</p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <span key={t} className={cx("rounded-full border px-3 py-1 text-xs", theme.pill)}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <ul className={cx("mt-4 space-y-2 text-sm", theme.muted)}>
                    {p.impact.map((i) => (
                      <li key={i} className="flex gap-2">
                        <span className={cx("mt-[6px] h-2 w-2 flex-none rounded-full", theme.dot)} />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.links.repo && p.links.repo !== "#" ? (
                      <Button href={p.links.repo} variant="secondary" theme={theme}>
                        <FiGithub /> Repo
                      </Button>
                    ) : null}

                    {p.links.live && p.links.live !== "#" ? (
                      <Button href={p.links.live} variant="primary" theme={theme}>
                        <FiExternalLink /> Live
                      </Button>
                    ) : null}
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* EXPERIENCE */}
          <section id="experience" className="py-10">
            <SectionTitle
              theme={theme}
              eyebrow="Background"
              title="Experience"
              subtitle="Concrete backend delivery: what I built, what I improved, and how I shipped."
            />

            <div className="grid gap-4 lg:grid-cols-2">
              {profile.experience.map((e) => (
                <Card key={e.title} theme={theme}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{e.title}</p>
                      <p className={cx("text-sm", theme.muted)}>{e.company}</p>
                    </div>
                    <span className={cx("text-xs", theme.muted2)}>{e.period}</span>
                  </div>

                  <ul className={cx("mt-4 space-y-2 text-sm", theme.muted)}>
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className={cx("mt-[6px] h-2 w-2 flex-none rounded-full", theme.dot)} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}

              <Card theme={theme}>
                <p className="text-sm font-semibold">Education</p>
                <div className="mt-4 space-y-3">
                  {profile.education.map((ed) => (
                    <div key={ed.school} className={cx("rounded-xl border p-4", theme.soft)}>
                      <p className="text-sm font-semibold">{ed.school}</p>
                      <p className={cx("text-sm", theme.muted)}>{ed.degree}</p>
                      <p className={cx("mt-1 text-xs", theme.muted2)}>{ed.period}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" className="py-12">
            <SectionTitle
              theme={theme}
              eyebrow="Contact"
              title="Let’s talk"
              subtitle="I’m open to collaboration, backend engineering opportunities, and professional recommendations. Feel free to reach out if you’d like to work together or discuss potential opportunities."
            />

            <div className="grid gap-4 lg:grid-cols-3">
              <Card className="lg:col-span-2" theme={theme}>
                <p className={cx("text-sm", theme.muted)}>
                  Want to discuss a backend role or a project? I respond fast.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Button href={`mailto:${profile.email}`} theme={theme}>
                    <FiMail /> Email Me
                  </Button>
                  <Button href={profile.linkedin} variant="secondary" theme={theme}>
                    <FiLinkedin /> LinkedIn
                  </Button>
                  <Button href={profile.github} variant="secondary" theme={theme}>
                    <FiGithub /> GitHub
                  </Button>
                </div>

                <div className={cx("mt-6 rounded-2xl border p-4", theme.monoBox)}>
                  <p className={cx("text-xs", theme.muted2)}>Direct email</p>
                  <p className="mt-1 font-mono text-sm">{profile.email}</p>
                </div>
              </Card>

              <Card theme={theme}>
                <p className="text-sm font-semibold">Quick Links</p>
                <ul className={cx("mt-3 space-y-2 text-sm", theme.muted)}>
                  <li>• https://github.com/AndreD17/Estate-ecom-MERN</li>
                  <li>• https://github.com/AndreD17/Task-manager-frontend1</li>
                  <li>• https://github.com/AndreD17/Ecommerce-project-admin</li>
                </ul>
                <div className={cx("mt-5 border-t pt-4", theme.divider)}>
                  <p className={cx("text-xs font-semibold uppercase tracking-wider", theme.muted2)}>
                    Fast links
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    <a className={cx("text-sm underline underline-offset-4", theme.muted)} href="#projects">
                      View Projects
                    </a>
                    <a className={cx("text-sm underline underline-offset-4", theme.muted)} href="#certifications">
                      View Certifications
                    </a>
                    <a className={cx("text-sm underline underline-offset-4", theme.muted)} href="#metrics">
                      View Metrics
                    </a>
                  </div>
                </div>
              </Card>
            </div>

            <footer className={cx("py-10 text-center text-xs", theme.footer)}>
              © {new Date().getFullYear()} {profile.name}. Built with React + Tailwind.
            </footer>
          </section>
        </Container>
      </main>
    </div>
  );
}

import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  X,
  BarChart3,
  Lightbulb,
  Layers3,
} from "lucide-react";
import { useState } from "react";
import SectionTitle from "./components/SectionTitle";
import Hero from "./components/Hero";
import { profile, projects, skills } from "./data/portfolio";

const nav = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#expertise" },
  { label: "Contact", href: "#contact" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="site-grain" aria-hidden="true" />
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          vedansh<span>®</span>
        </a>
        <span className="top-note">ENGINEERING IDEAS INTO IMPACT</span>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">
          LET'S TALK <ArrowUpRight size={14} />
        </a>
      </header>

      <main>
        <Hero />

        <section className="ticker" aria-label="Areas of interest">
          <div className="ticker-track">
            <span>TECHNOLOGY</span>
            <i>✳</i>
            <span>BUSINESS</span>
            <i>✳</i>
            <span>DATA & INSIGHTS</span>
            <i>✳</i>
            <span>CREATIVE PROBLEM SOLVING</span>
            <i>✳</i>
            <span>TECHNOLOGY</span>
            <i>✳</i>
            <span>BUSINESS</span>
            <i>✳</i>
            <span>DATA & INSIGHTS</span>
            <i>✳</i>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-topline">
            <span>01 / THE INTRO</span>
            <span>GET TO KNOW ME</span>
          </div>

          <div className="about-grid">
            <SectionTitle
              eyebrow="A LITTLE ABOUT ME"
              title={
                <>
                  Curious mind.
                  <br />
                  <em>Builder's</em> mindset.
                </>
              }
            />

            <div className="about-copy">
              <p className="lead">
                I'm Vedansh Gupta — a Computer Science Engineer, software
                developer and MBA student interested in bringing technology and
                business together.
              </p>

              <p>
                My journey began with a curiosity about technology and how it
                can turn ideas into practical solutions. Studying Computer
                Science and working in software development helped me build a
                strong technical foundation and a problem-solving mindset.
              </p>

              <p>
                I chose to pursue an MBA to understand the business side of
                technology — including management, strategy and decision-making.
                I want to bridge the gap between building solutions and
                understanding the real-world problems they need to solve.
              </p>

              <div className="about-tags">
                <span>01 / BUILD</span>
                <span>02 / UNDERSTAND</span>
                <span>03 / LEAD</span>
              </div>
            </div>
          </div>

          <div className="quick-stats">
            <div>
              <strong>2025</strong>
              <span>B.TECH GRADUATE</span>
            </div>
            <div>
              <strong>2026</strong>
              <span>MBA JOURNEY</span>
            </div>
            <div>
              <strong>3×</strong>
              <span>TECH · BUSINESS · MANAGEMENT</span>
            </div>
            <div>
              <strong>∞</strong>
              <span>ALWAYS LEARNING</span>
            </div>
          </div>
        </section>

        <section className="section journey-section" id="journey">
          <div className="section-topline">
            <span>02 / THE JOURNEY</span>
            <span>STILL IN PROGRESS</span>
          </div>

          <SectionTitle
            eyebrow="THE MAKING OF ME"
            title={
              <>
                A mix of code,
                <br />
                <em>curiosity</em> & business.
              </>
            }
            text="Every chapter has added a new lens — from understanding how software works to exploring how organisations make decisions."
          />

          <div className="timeline">
            {/* MBA */}
            <article className="timeline-item">
              <div className="timeline-date">2026 — PRESENT</div>
              <div className="timeline-icon">
                <GraduationCap />
              </div>
              <div className="timeline-content">
                <span className="tag">01 / EDUCATION</span>
                <h3>Master of Business Administration</h3>
                <p className="timeline-place">
                  Lovely Professional University · Mittal School of Business
                </p>
                <p>
                  Building a stronger foundation in management, business
                  strategy, analytics and leadership while bringing an
                  engineer's perspective into the classroom.
                </p>
              </div>
              <span className="timeline-count">01</span>
            </article>

            {/* B.Tech */}
            <article className="timeline-item">
              <div className="timeline-date">2021 — 2025</div>
              <div className="timeline-icon">
                <GraduationCap />
              </div>
              <div className="timeline-content">
                <span className="tag">02 / EDUCATION</span>
                <h3>B.Tech — Computer Science Engineering</h3>
                <p className="timeline-place">
                  Echelon Institute of Technology · CGPA 7.6
                </p>
                <p>
                  Developed a foundation in programming, computer science and
                  software development, with a practical interest in building
                  for the web.
                </p>
              </div>
              <span className="timeline-count">02</span>
            </article>

            {/* Class XII */}
            <article className="timeline-item">
              <div className="timeline-date">2021</div>
              <div className="timeline-icon">
                <GraduationCap />
              </div>
              <div className="timeline-content">
                <span className="tag">03 / SCHOOLING</span>
                <h3>Senior Secondary — Class XII</h3>
                <p className="timeline-place">Vidya Niketan School</p>
                <p>
                  Completed senior secondary education, building the academic
                  foundation for my journey into computer science and
                  technology.
                </p>
              </div>
              <span className="timeline-count">03</span>
            </article>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-topline">
            <span>03 / PROFESSIONAL EXPERIENCE</span>
            <span>FROM LEARNING TO SHIPPING</span>
          </div>

          <div className="experience-heading">
            <SectionTitle
              eyebrow="WHERE I'VE MADE AN IMPACT"
              title={
                <>
                  Building ideas.
                  <br />
                  <em>Creating impact.</em>
                </>
              }
              text="From developing digital products to building a brand, each experience has shaped how I approach technology, teamwork and business."
            />
          </div>

          <div className="experience-list">
            {/* 01 - THE RUMAL COMPANY */}
            <article className="experience-card">
              <div className="experience-mark experience-brand-mark">
                <img
                  src="/images/the-rumal-company-logo.png"
                  alt="The Rumal Company logo"
                  className="experience-logo"
                />
              </div>

              <div className="experience-main">
                <span className="tag">01 / ENTREPRENEURSHIP</span>
                <h2>
                  Turning ideas into
                  <br />
                  <em>a brand.</em>
                </h2>
                <h3>Founder & Brand Strategist — The Rumal Company</h3>
                <p className="experience-role">
                  Aug 2026 – Oct 2026 · Jalandhar, Punjab
                </p>
                <p>
                  Founded and developed a Gen-Z-focused handkerchief brand,
                  managing its brand identity, positioning and business
                  direction. Designed and developed its e-commerce website using
                  React, Vite and Tailwind CSS while managing product listings,
                  online orders and brand operations.
                </p>
                <div className="chips">
                  <span>Entrepreneurship</span>
                  <span>Brand Strategy</span>
                  <span>React</span>
                  <span>Vite</span>
                  <span>Tailwind CSS</span>
                  <span>Business Operations</span>
                </div>
              </div>

              <div className="experience-side">
                <span>BUSINESS IMPACT</span>
                <strong>₹32,000</strong>
                <span>REVENUE GENERATED</span>
              </div>
            </article>

            {/* 02 - ENS ENTERPRISES - SDE */}
            <article className="experience-card">
              <div className="experience-mark experience-brand-mark">
                <img
                  src="/images/ens-enterprises-logo.webp"
                  alt="ENS Enterprises logo"
                  className="experience-logo"
                />
              </div>

              <div className="experience-main">
                <span className="tag">02 / SOFTWARE DEVELOPMENT</span>
                <h2>
                  Engineering
                  <br />
                  <em>real solutions.</em>
                </h2>
                <h3>Software Development Engineer (Frontend)</h3>
                <p className="experience-role">
                  ENS Enterprises Pvt. Ltd. · Aug 2025 – Jul 2026 · Noida, UP
                </p>
                <p>
                  Developed and deployed a fully functional Shopify Wishlist App
                  using Shopify Remix, Polaris, React and MongoDB. Implemented
                  admin features including plan configuration, feature toggles
                  and video-based onboarding UI. Collaborated with the backend
                  team on API integrations and dynamic application
                  configurations.
                </p>
                <div className="chips">
                  <span>Shopify Remix</span>
                  <span>React</span>
                  <span>Polaris</span>
                  <span>MongoDB</span>
                  <span>API Integration</span>
                </div>
              </div>

              <div className="experience-side">
                <span>ROLE</span>
                <strong>
                  Frontend
                  <br />
                  Engineering
                </strong>
                <span>PRODUCT DEVELOPMENT</span>
              </div>
            </article>

            {/* 03 - ENS ENTERPRISES - INTERN */}
            <article className="experience-card">
              <div className="experience-mark experience-brand-mark">
                <img
                  src="/images/ens-enterprises-logo.webp"
                  alt="ENS Enterprises logo"
                  className="experience-logo"
                />
              </div>

              <div className="experience-main">
                <span className="tag">03 / INTERNSHIP</span>
                <h2>
                  Learning by
                  <br />
                  <em>building.</em>
                </h2>
                <h3>Frontend Developer Intern</h3>
                <p className="experience-role">
                  ENS Enterprises Pvt. Ltd. · May 2025 – Jul 2025 · Noida, UP
                </p>
                <p>
                  Gained hands-on experience with Shopify Remix, Polaris and
                  React. Built internal UI components and assisted in developing
                  the early versions of a Shopify Wishlist App. Worked alongside
                  senior developers to understand Shopify architecture,
                  REST/GraphQL APIs and admin dashboard design.
                </p>
                <div className="chips">
                  <span>React</span>
                  <span>Shopify Remix</span>
                  <span>Polaris</span>
                  <span>REST APIs</span>
                  <span>GraphQL</span>
                </div>
              </div>

              <div className="experience-side">
                <span>FOCUS</span>
                <strong>
                  Learn.
                  <br />
                  Collaborate.
                  <br />
                  Develop.
                </strong>
              </div>
            </article>

            {/* 04 - ECHIESTA */}
            <article className="experience-card">
              <div className="experience-mark experience-brand-mark">
                <img
                  src="/images/echiesta-logo.webp"
                  alt="Echiesta logo"
                  className="experience-logo"
                />
              </div>

              <div className="experience-main">
                <span className="tag">04 / WEB DEVELOPMENT</span>
                <h2>
                  Making events
                  <br />
                  <em>go digital.</em>
                </h2>
                <h3>Website Developer — Echiesta.com</h3>
                <p className="experience-role">
                  Echelon Institute of Technology · Nov 2024 – Jan 2025 ·
                  Faridabad, Haryana
                </p>
                <p>
                  Built a dynamic event registration platform for the college
                  fest, managing 3,100+ sign-ups through Firebase. Integrated
                  automated email confirmations and developed an admin dashboard
                  for registration management and live analytics.
                </p>
                <div className="chips">
                  <span>React</span>
                  <span>JavaScript</span>
                  <span>Firebase</span>
                  <span>Google Cloud</span>
                  <span>Admin Dashboard</span>
                </div>
              </div>

              <div className="experience-side">
                <span>PROJECT SCALE</span>
                <strong>3,100+</strong>
                <span>EVENT SIGN-UPS</span>
              </div>
            </article>

            {/* 05 - GDSC */}
            <article className="experience-card">
              <div className="experience-mark experience-brand-mark">
                <img
                  src="/images/gdsc-logo.webp"
                  alt="Google Developer Student Clubs logo"
                  className="experience-logo"
                />
              </div>

              <div className="experience-main">
                <span className="tag">05 / LEADERSHIP</span>
                <h2>
                  Leading teams.
                  <br />
                  <em>Growing together.</em>
                </h2>
                <h3>Technical HR & Co-Lead — GDSC</h3>
                <p className="experience-role">
                  Echelon Institute of Technology · Jan 2024 – Feb 2025 ·
                  Faridabad, Haryana
                </p>
                <p>
                  Led project management initiatives and served as team lead for
                  student-led technical projects and events. Coordinated teams,
                  supported development workflows and resolved technical issues
                  during project execution.
                </p>
                <div className="chips">
                  <span>Leadership</span>
                  <span>Project Management</span>
                  <span>Team Coordination</span>
                  <span>Problem Solving</span>
                </div>
              </div>

              <div className="experience-side">
                <span>CORE STRENGTH</span>
                <strong>
                  Teamwork.
                  <br />
                  Ownership.
                  <br />
                  Leadership.
                </strong>
              </div>
            </article>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-topline">
            <span>04 / SELECTED WORK</span>
            <span>IDEAS → EXECUTION</span>
          </div>
          <SectionTitle
            eyebrow="A FEW THINGS I'M BUILDING"
            title={
              <>
                Work with a<br />
                <em>point of view.</em>
              </>
            }
            text="A mix of digital product building, web development and early-stage product thinking. Each project is a chance to learn by doing."
          />

          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className={`project-card project-card-${index + 1}`}
                key={project.number}
              >
                <div className="project-top">
                  <span>{project.number} / SELECTED PROJECT</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <div className="project-art">
                  <div className="art-orb" />
                  <div className="art-lines" />

                  <span className="project-art-word">
                    {["WISH.", "IMGX.", "ECH.", "MOON.", "TRC."][index]}
                  </span>

                  <ArrowUpRight />
                </div>

                <div className="project-info">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="chips">
                    {project.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section research-section" id="research">
          <div className="section-topline">
            <span>05 / RESEARCH & IDEAS</span>
            <span>ASK · ANALYSE · DISCOVER</span>
          </div>

          <div className="research-grid">
            <div>
              <SectionTitle
                eyebrow="THINKING BEYOND THE BUILD"
                title={
                  <>
                    Exploring ideas.
                    <br />
                    <em>Creating impact.</em>
                  </>
                }
                text="My research interests span healthcare, financial management and business strategy. I enjoy exploring real-world challenges, analysing information and connecting academic concepts with practical applications."
              />

              <div className="research-topics">
                <span>
                  <BarChart3 /> FINANCIAL ANALYSIS
                </span>
                <span>
                  <Lightbulb /> RESEARCH & INNOVATION
                </span>
                <span>
                  <Layers3 /> BUSINESS STRATEGY
                </span>
              </div>
            </div>

            <div className="research-list">
              {/* Research Paper 01 */}
              <article className="research-card">
                <div className="research-card-top">
                  <span>RESEARCH PAPER / 001</span>
                  <span className="research-status published">PUBLISHED</span>
                </div>

                <div className="research-card-graphic skin-graphic">
                  <span>01</span>
                  <div className="research-graphic-label">
                    HEALTHCARE / RESEARCH
                  </div>
                </div>

                <p className="research-category">HEALTHCARE · SKIN DISEASES</p>

                <h3>To Study and Identify Skin Diseases</h3>

                <p className="research-description">
                  A research study exploring different skin diseases, their
                  causes, symptoms and treatment approaches.
                </p>

                <div className="research-card-footer">
                  <span>ACADEMIC RESEARCH</span>
                  <span>01 / 02</span>
                </div>
              </article>

              {/* Research Paper 02 */}
              <article className="research-card">
                <div className="research-card-top">
                  <span>RESEARCH PAPER / 002</span>
                  <span className="research-status">ACCEPTED</span>
                </div>

                <div className="research-card-graphic finance-graphic">
                  <span>02</span>
                  <div className="research-graphic-label">
                    FINANCE / CAPITAL STRUCTURE
                  </div>
                </div>

                <p className="research-category">
                  FINANCE · CORPORATE STRATEGY
                </p>

                <h3>
                  An Examination of the WACC and Financing Structure: A Case
                  Study of Urban Nest Realty
                </h3>

                <p className="research-description">
                  A study examining the Weighted Average Cost of Capital (WACC)
                  and financing structure of Urban Nest Realty, with a focus on
                  financial decision-making.
                </p>

                <div className="research-publication">
                  <span>ACCEPTED BY</span>
                  <strong>
                    International Journal of Scientific Development and Research
                    (IJSDR)
                  </strong>
                </div>

                <div className="research-card-footer">
                  <span>ACADEMIC RESEARCH</span>
                  <span>02 / 02</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section recognition-section" id="recognition">
          <div className="section-topline">
            <span>06 / MILESTONES & CREDENTIALS</span>
            <span>PROGRESS, NOT HYPE</span>
          </div>
          <SectionTitle
            eyebrow="THE WORK SO FAR"
            title={
              <>
                Small wins.
                <br />
                <em>Solid foundations.</em>
              </>
            }
            text="A few meaningful milestones from my academic and professional journey — the foundation I'm building on."
          />
          <div className="recognition-grid">
            <article>
              <span className="recognition-number">01</span>
              <GraduationCap />
              <small>ACADEMICS</small>
              <h3>Computer Science graduate</h3>
              <p>
                Completed B.Tech in Computer Science Engineering in 2025 with a
                CGPA of 7.6.
              </p>
            </article>
            <article>
              <span className="recognition-number">02</span>
              <BriefcaseBusiness />
              <small>CAREER</small>
              <h3>From intern to engineer</h3>
              <p>
                Progressed from Software Development Intern to Software
                Development Engineer at ENS Enterprises.
              </p>
            </article>
            <article>
              <span className="recognition-number">03</span>
              <Sparkles />
              <small>WHAT'S NEXT</small>
              <h3>Expanding the toolkit</h3>
              <p>
                Pursuing an MBA and developing a stronger understanding of
                business, analytics and management.
              </p>
            </article>
          </div>
        </section>

        <section className="section certificates-section" id="certificates">
          <div className="section-topline">
            <span>07 / CERTIFICATE GALLERY</span>
            <span>LEARNING, DOCUMENTED</span>
          </div>
          <div className="certificate-intro">
            <SectionTitle
              eyebrow="PROOF OF LEARNING"
              title={
                <>
                  The next chapter
                  <br />
                  gets a <em>receipt.</em>
                </>
              }
              text="A dedicated space for verified certificates, workshops and professional learning. I'll add each credential with its actual issuing organisation and completion details."
            />
            <div className="certificate-empty">
              <div className="certificate-stamp">
                VG
                <br />
                <span>LEARN / REPEAT</span>
              </div>
              <div>
                <span className="tag">GALLERY READY</span>
                <h3>Room for what's next.</h3>
                <p>
                  Certificate images haven't been added yet. The gallery is
                  ready for your real credentials — no placeholder awards or
                  made-up badges.
                </p>
              </div>
              <ArrowDownRight />
            </div>
          </div>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="section-topline">
            <span>08 / SKILLS & EXPERTISE</span>
            <span>TOOLS I WORK WITH</span>
          </div>
          <SectionTitle
            eyebrow="MY CURRENT TOOLKIT"
            title={
              <>
                A little bit of
                <br />
                <em>both worlds.</em>
              </>
            }
            text="A growing toolkit across frontend development, programming, analytics and business problem-solving."
          />
          <div className="skill-grid">
            {skills.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <span>0{index + 1} / 04</span>
                  {index === 0 ? (
                    <Code2 />
                  ) : index === 1 ? (
                    <Database />
                  ) : index === 2 ? (
                    <Sparkles />
                  ) : (
                    <BriefcaseBusiness />
                  )}
                </div>
                <h3>{group.title}</h3>
                <p>
                  {index === 0
                    ? "Building responsive interfaces and web experiences."
                    : index === 1
                      ? "Exploring data, patterns and visual storytelling."
                      : index === 2
                        ? "The tools that support my everyday workflow."
                        : "Thinking about users, organisations and outcomes."}
                </p>
                <div className="chips">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

       
<section className="contact-section" id="contact">
  <div className="section-topline">
    <span>09 / LET'S CONNECT</span>
    <span>OPEN TO OPPORTUNITIES & COLLABORATIONS</span>
  </div>

  <div className="contact-main">
    <span className="eyebrow">
      GOT AN IDEA, OPPORTUNITY OR PROJECT?
    </span>

    <h2>
      Let's build
      <br />
      <em>what's next.</em>
    </h2>

    <p>
      Whether it's a role, a collaboration, a freelance project
      or an interesting conversation around technology and
      business, I'm always open to connecting with people
      who think differently and build meaningful things.
    </p>

    <div className="contact-actions">
      <a
        className="button button-primary contact-cta"
        href="mailto:studentvedansh@gmail.com"
      >
        Let's talk <ArrowUpRight size={17} />
      </a>

      <a
        className="button button-secondary resume-cta"
        href="public/images/ResumeVedanshGupta-On.pdf"
        download="ResumeVedanshGupta.pdf"
      >
        <Download size={17} />
        Download Resume
      </a>
    </div>
  </div>

  <div className="contact-details">
    <a
      href={profile.linkedin}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Linkedin />
      <span>
        <small>LINKEDIN</small>
        Let's connect professionally
      </span>
      <ArrowUpRight />
    </a>

    <a
      href={profile.github}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Github />
      <span>
        <small>GITHUB</small>
        Explore my projects
      </span>
      <ArrowUpRight />
    </a>

    <a href="mailto:studentvedansh@gmail.com">
      <Mail />
      <span>
        <small>EMAIL</small>
        studentvedansh@gmail.com
      </span>
      <ArrowUpRight />
    </a>

    <a href="tel:+918070101188">
      <Phone />
      <span>
        <small>PHONE</small>
        +91 8070101188
      </span>
      <ArrowUpRight />
    </a>

    <div className="contact-location">
      <MapPin />
      <span>
        <small>BASED IN</small>
        India · Open to opportunities
      </span>
    </div>
  </div>
</section>

      </main>
      <footer className="footer">
        <a className="wordmark" href="#home">
          vedansh<span>®</span>
        </a>
        <p>Curious by nature. Building with intent.</p>
        <a href="#home">BACK TO TOP ↑</a>
        <span>© 2026 VEDANSH GUPTA</span>
      </footer>
    </>
  );
}
export default App;

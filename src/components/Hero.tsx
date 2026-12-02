
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';

import { useRef } from 'react';
import { profile } from '../data/portfolio';

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (
      event.pointerType === 'touch' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    const bounds = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty(
      '--pointer-x',
      `${x * 7}deg`
    );

    event.currentTarget.style.setProperty(
      '--pointer-y',
      `${y * -5}deg`
    );

    event.currentTarget.style.setProperty(
      '--pointer-shift-x',
      `${x * 10}px`
    );

    event.currentTarget.style.setProperty(
      '--pointer-shift-y',
      `${y * 8}px`
    );
  };

  const resetPointer = () => {
    const stage = stageRef.current;
    if (!stage) return;

    [
      '--pointer-x',
      '--pointer-y',
      '--pointer-shift-x',
      '--pointer-shift-y',
    ].forEach((key) => stage.style.setProperty(key, '0'));
  };

  return (
    <section className="hero hero-3d" id="home">

      {/* HERO CONTENT */}
      <div className="hero-copy hero-copy-3d">

        <span className="availability">
          <i />
          OPEN TO INTERNSHIPS · FULL-TIME · FREELANCE · COLLABORATIONS
        </span>

        <p className="hero-kicker">
          HEY, I'M VEDANSH —
        </p>

        <h1>
          From code to
          <br />
          <span>strategy —</span>
          <small className="hero-headline-tail">
            building ideas that matter.
          </small>
        </h1>

        <div className="hero-rule" />

        <p className="hero-role">
          COMPUTER SCIENCE
          <b> × </b>
          MBA
          <b> × </b>
          BUSINESS ANALYTICS
        </p>

        <p className="hero-description">
          I'm Vedansh Gupta, a Computer Science Engineer
          pursuing an MBA at Lovely Professional University.
          I enjoy building digital experiences, exploring data
          and understanding how technology can solve real
          business problems.
        </p>

        <div className="hero-actions">

          <a className="button button-primary" href="#work">
            Explore my work
            <ArrowUpRight size={17} />
          </a>

          <a className="button button-quiet" href="#contact">
            Let's connect
            <ArrowUpRight size={16} />
          </a>

        </div>

        {/* SOCIAL LINKS */}
        <div className="hero-social hero-social-3d">

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github />
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>

          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
            >
              <Mail />
            </a>
          )}

        </div>
      </div>

      {/* HERO VISUAL */}
      <div
        ref={stageRef}
        className="hero-visual hero-visual-3d"
        aria-label="Portrait of Vedansh Gupta"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
      >

        <div className="hero-stage-glow" />
        <div className="hero-grid-plane" />

        <div className="hero-ring hero-ring-one" />
        <div className="hero-ring hero-ring-two" />
        <div className="hero-ring hero-ring-three" />

        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />

        <div className="hero-avatar-wrap">
          <div className="hero-avatar-backlight" />

          <img
            className="hero-avatar"
            src="/images/vedansh-3d-avatar.webp"
            alt="Vedansh Gupta wearing a black blazer and white shirt"
          />
        </div>

        <div className="hero-float-card hero-card-top">
          <Sparkles size={15} />
          <span>CURIOUS BY DESIGN</span>
        </div>

        <div className="hero-float-card hero-card-bottom">
          <span className="hero-card-pulse" />

          <div>
            <small>CURRENT FOCUS</small>
            <b>Tech × Business × Data</b>
          </div>
        </div>

        <div className="hero-visual-caption">
          <span>PORTFOLIO / 2026</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

      </div>

      <div className="hero-index">
        BASED IN INDIA · OPEN TO OPPORTUNITIES
      </div>

    </section>
  );
}

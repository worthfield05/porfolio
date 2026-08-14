import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowDown, ArrowUpRight, ArrowRight, Mail } from 'lucide-react';

/* ============================================================
   DESIGN TOKENS
   ============================================================ */
const ACCENT_HEX = { lime: '#C7FF00', orange: '#FF5C35', violet: '#5B3DF5' };

const NAV_LINKS = [
  { id: 'work', label: 'WORK' },
  { id: 'about', label: 'ABOUT' },
  { id: 'lab', label: 'EXPERIMENTS' },
  { id: 'contact', label: 'CONTACT' },
];

const PROCESS_STEPS = ['Research', 'Moodboards', 'Sketches', 'Typography', 'Color Exploration', 'Iterations'];

const PROJECTS = [
  {
    id: 'himalayan-java-coffee',
    num: '01',
    title: 'Brochure design of Java Coffee',
    category: 'Brand Identity / Brochure Design',
      image: '/images/himalayanJava.png',   

    year: '2025',
    tools: ['Illustrator', 'Photoshop', 'InDesign'],
    description: 'A restrained identity for a short film about memory and distance.',
    accent: 'lime',
    visual: 'diagonal',
    large: true,
    colSpan: 'md:col-span-7',
    idea: 'Hold space instead of filling it — typography carries the film\u2019s restraint.',
    application: ['Teaser Poster', 'Instagram Carousel', 'Opening Title Card', 'Festival Print'],
    result: 'Selected for two regional festival lookbooks.',
  },
  {
    id: 'love-beyond-time',
    num: '02',
    title: 'Love beyond time',
    category: 'Historical Visual Identity / Poster Design / Art Direction',
          image: '/images/1.png',   

    year: '2024',
    tools: ['Canva', 'AfterEffect'],
    description: 'An editorial system for a documentary on Nepal\u2019s unification era.',
    accent: 'orange',
    visual: 'vertical',
    large: true,
    colSpan: 'md:col-span-5',
    idea: 'Typography treated like inscription, not illustration \u2014 material over portraiture.',
    application: ['Episode Title Cards', 'Chapter Dividers', 'Key Art', 'Social Trailer'],
    result: 'Became the recurring visual signature across a nine-part series.',
  },
  {
    id: 'motion-kinetic-type',
    num: '03',
    title: 'MOTION / KINETIC TYPE',
    category: 'Motion Design / Typography',
    image:"/images/messi.png",
    year: '2025',
    tools: ['After Effects', 'Illustrator'],
    description: 'A kinetic type study exploring rhythm without imagery.',
    accent: 'violet',
    visual: 'speed',
    large: false,
    colSpan: 'md:col-span-5',
    idea: 'Type as the only actor on screen \u2014 pacing designed like sound.',
    application: ['60s Explainer', 'Social Cutdowns', 'Loop Set', 'Style Frames'],
    result: 'Adopted as the studio\u2019s template for four later explainers.',
  },
  {
    id: 'xtreme',
    num: '04',
    title: 'Xtreme',
    category: 'Poster Design / Brand Identity',
              image: '/images/5.png',   

    year: '2024',
    tools: ['Photoshop', 'Canva'],
    description: 'A geometric poster series exploring stillness and symmetry.',
    accent: 'lime',
    visual: 'circles',
    large: true,
    colSpan: 'md:col-span-7',
    idea: 'Stillness through geometry and negative space, not direct depiction.',
    application: ['Poster Series', 'Exhibition Print', 'Social Carousel'],
    result: 'Shown at an independent print exhibition.',
  },
  {
    id: 'soda-pani',
    num: '05',
    title: 'Soda Pani',
    category: 'Experimental Graphic Design',
              image: '/images/6.png',   

    year: '2025',
    tools: ['Figma'],
    description: 'Everyday signage translated into a modular type system.',
    accent: 'orange',
    visual: 'grid',
    large: true,
    colSpan: 'md:col-span-4',
    idea: 'Everyday signage translated into a modular, reusable type system.',
    application: ['Zine Spreads', 'Type Specimen', 'Poster Set'],
    result: 'Reused as the base system for two later client projects.',
  },
  {
    id: 'brand-system-01',
    num: '06',
    title: 'BRAND SYSTEM 01',
    category: 'Identity / Typography / Campaign',
    image:"/images/shakti.png",
    year: '2025',
    tools: ['Illustrator', 'Figma', 'After Effects'],
    description: 'A flexible identity system built on one grid.',
    accent: 'violet',
    visual: 'typographic',
    large: true,
    colSpan: 'md:col-span-8',
    idea: 'One wordmark, one grid \u2014 infinite campaign variation.',
    application: ['Business Card', 'Motion Sting', 'Campaign Posters', 'Packaging'],
    result: 'Adopted as the studio\u2019s primary identity across print and motion.',
  },
];

// Additional archive posts shown only in the masonry gallery (not full case studies).
// ratio: 'square' = 1080x1080, 'portrait' = 1080x1350 — standard Instagram feed sizes.
const GALLERY_EXTRA = [
  { title: 'Historical Figure',image:"/images/2.png", tag: 'TYPE', accent: 'orange', visual: 'typographic', ratio: 'portrait' },
].map((item, i) => ({
  id: `archive-${i}`,
  num: String(i + 7).padStart(2, '0'),
  clickable: false,
  ...item,
}));

const GALLERY_ITEMS = [
  ...PROJECTS.map((p) => ({
    id: p.id,
    num: p.num,
    title: p.title,
    tag: p.category.split(' / ')[0],
    accent: p.accent,
    visual: p.visual,
    image: p.image,  
    ratio: p.large ? 'portrait' : 'square',
    clickable: true,
  })),
  ...GALLERY_EXTRA,
];

const TOOLKIT = [
  { name: 'After Effects', score: 90 },
  { name: 'Canva', score: 85 },
  { name: 'Photoshop', score: 65 },
  { name: 'Figma', score: 85 },
  { name: 'Premiere Pro', score: 75 },
];

const LAB_ITEMS = [
  { tag: 'TYPE', title: 'Typography Studies', note: 'Letterform tests, ligatures, weight pairings.', accent: 'lime', big: true },
  { tag: 'PRINT', title: 'Poster Experiments', note: 'Unreleased, self-initiated poster work.', accent: 'orange', big: false },
  { tag: 'MOTION', title: 'Motion Graphics', note: 'Loops built for practice, not clients.', accent: 'violet', big: false },
  { tag: '3D', title: '3D Explorations', note: 'Blender studies in form and light.', accent: 'lime', big: false },
  { tag: 'PHOTO', title: 'Photography', note: 'Texture and color reference captures.', accent: 'orange', big: true },
  { tag: 'AI', title: 'AI Visual Studies', note: 'Prompt-driven composition tests.', accent: 'violet', big: false },
  { tag: 'CULTURE', title: 'Cultural Visual Studies', note: 'Notes on regional visual language.', accent: 'lime', big: false },
  { tag: 'FORM', title: 'Abstract Compositions', note: 'Shape, grid, and negative space play.', accent: 'orange', big: false },
];

const CONTACT_LINKS = [
  { label: 'EMAIL', value: 'karkianish05@gmail.com', href: 'mailto:karkianish05@gmail.com' },
  { label: 'INSTAGRAM', value: '@anishkarki.design', href: '#' },
  { label: 'LINKEDIN', value: 'in/anishkarki', href: '#' },
];

/* ============================================================
   HOOKS
   ============================================================ */
function useInView(options) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2, ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function usePointerFine() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(pointer: fine)');
    setFine(mq.matches);
    const handler = (e) => setFine(e.matches);
    if (mq.addEventListener) mq.addEventListener('change', handler);
    else mq.addListener(handler);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', handler);
      else mq.removeListener(handler);
    };
  }, []);
  return fine;
}

/* ============================================================
   SMALL PRIMITIVES
   ============================================================ */
function Reveal({ children, className = '', delay = 0, as = 'div', style: styleProp, ...rest }) {
  const [ref, inView] = useInView();
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'in-view' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...styleProp }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function AnimatedNumber({ value, inView, suffix = '' }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    let raf;
    let start = null;
    const duration = 1100;
    function step(ts) {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    return () => raf && cancelAnimationFrame(raf);
  }, [inView, value]);
  return (
    <span className="num-tabular">
      {display}
      {suffix}
    </span>
  );
}

function MagneticButton({ children, className = '', style = {}, onClick, href, onMouseEnter, onMouseLeave }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * 0.25, y: relY * 0.3 });
  };
  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
    if (onMouseLeave) onMouseLeave();
  };

  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={onMouseEnter}
      className={className}
      style={{
        ...style,
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 0.25s cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      {children}
    </Tag>
  );
}

/* ============================================================
   CURSOR + GRAIN
   ============================================================ */
function CustomCursor({ variant }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const raf = useRef(null);

  useEffect(() => {
    const handle = (e) => {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => setPos({ x: e.clientX, y: e.clientY }));
    };
    window.addEventListener('mousemove', handle);
    return () => {
      window.removeEventListener('mousemove', handle);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  const active = variant === 'view' || variant === 'explore';
  const size = active ? 92 : 12;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: size,
        height: size,
        borderRadius: '9999px',
        pointerEvents: 'none',
        zIndex: 200,
        transform: `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0)`,
        transition: 'width 0.25s cubic-bezier(0.16,1,0.3,1), height 0.25s cubic-bezier(0.16,1,0.3,1), background-color 0.25s ease, border-color 0.25s ease',
        backgroundColor: active ? ACCENT_HEX.lime : 'transparent',
        border: active ? 'none' : '1px solid #F2EFE7',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mixBlendMode: active ? 'normal' : 'difference',
      }}
    >
      {active && (
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: '0.1em',
            color: '#090909',
          }}
        >
          {variant === 'view' ? 'VIEW' : 'EXPLORE'}
        </span>
      )}
    </div>
  );
}

function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="grain-layer"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 100,
        opacity: 0.045,
        mixBlendMode: 'overlay',
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        backgroundRepeat: 'repeat',
      }}
    />
  );
}

/* ============================================================
   PROJECT VISUAL (generative, no stock imagery)
   ============================================================ */
function ProjectVisual({ type, accent, num, title, image }) {
 
  const hex = ACCENT_HEX[accent];

  if (image) {
    return (
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0d0d0d' }}>
        <img
          src={image}
          alt={title}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(9,9,9,0) 45%, rgba(9,9,9,0.9) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '4%',
            bottom: '2%',
            fontFamily: "'Anton', sans-serif",
            fontSize: 'min(20vw, 140px)',
            lineHeight: 1,
            color: hex,
            opacity: 0.5,
            mixBlendMode: 'overlay',
            userSelect: 'none',
          }}
        >
          {num}
        </div>
      </div>
    );
  }

  const base = (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        right: '4%',
        bottom: '2%',
        fontFamily: "'Anton', sans-serif",
        fontSize: 'min(28vw, 220px)',
        lineHeight: 1,
        color: hex,
        opacity: 0.08,
        userSelect: 'none',
      }}
    >
      {num}
    </div>
  );

  let pattern = null;
  if (type === 'diagonal') {
    pattern = (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `repeating-linear-gradient(115deg, ${hex}22 0px, ${hex}22 2px, transparent 2px, transparent 34px)`,
        }}
      />
    );
  } else if (type === 'vertical') {
    pattern = (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `repeating-linear-gradient(90deg, ${hex}2a 0px, ${hex}2a 1px, transparent 1px, transparent 26px)`,
        }}
      />
    );
  } else if (type === 'speed') {
    pattern = (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `repeating-linear-gradient(100deg, ${hex}30 0px, ${hex}30 3px, transparent 3px, transparent 10px)`,
          maskImage: 'linear-gradient(90deg, transparent, black 40%, black 60%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, black 40%, black 60%, transparent)',
        }}
      />
    );
  } else if (type === 'circles') {
    pattern = (
      <svg aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <circle
            key={i}
            cx="50%"
            cy="50%"
            r={`${i * 9}%`}
            fill="none"
            stroke={hex}
            strokeOpacity={0.35 - i * 0.045}
            strokeWidth="1"
          />
        ))}
      </svg>
    );
  } else if (type === 'grid') {
    pattern = (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(${hex}22 1px, transparent 1px), linear-gradient(90deg, ${hex}22 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
        }}
      />
    );
  } else if (type === 'typographic') {
    pattern = (
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-2%',
          top: '50%',
          transform: 'translateY(-50%)',
          fontFamily: "'Anton', sans-serif",
          fontSize: 'min(38vw, 280px)',
          lineHeight: 1,
          color: hex,
          opacity: 0.14,
          userSelect: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        {title.charAt(0)}
      </div>
    );
  }

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', backgroundColor: '#0d0d0d' }}>
      {pattern}
      {base}
      <div
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, rgba(9,9,9,0.85) 100%)' }}
      />
    </div>
  );
}

/* ============================================================
   NAV
   ============================================================ */
function Nav({ view, activeSection, onNavClick, onLogoClick }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className="flex items-center justify-between px-6 sm:px-10 md:px-16 py-5"
        style={{ backdropFilter: 'blur(6px)', backgroundColor: 'rgba(9,9,9,0.55)' }}
      >
        <button
          onClick={onLogoClick}
          className="font-sans text-xs sm:text-sm tracking-widest uppercase"
          style={{ color: '#F2EFE7' }}
        >
          Anish&nbsp;Karki
        </button>

        <nav className="flex items-center gap-4 sm:gap-8">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavClick(item.id)}
              className="relative font-sans text-xs tracking-widest uppercase pb-1 nav-link"
              style={{ color: view === 'home' && activeSection === item.id ? '#C7FF00' : '#F2EFE7' }}
            >
              {item.label}
              {view === 'home' && activeSection === item.id && (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: -1,
                    height: 2,
                    backgroundColor: '#C7FF00',
                  }}
                />
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

/* ============================================================
   HERO
   ============================================================ */
function Hero({ onScrollToWork }) {
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const raf = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    const handle = (e) => {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        setShift({ x: nx * 10, y: ny * 8 });
      });
    };
    window.addEventListener('mousemove', handle);
    return () => {
      clearTimeout(t);
      window.removeEventListener('mousemove', handle);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between overflow-hidden">
      {/* vertical name marker */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute right-8 top-24 bottom-24 font-sans text-xs tracking-widest uppercase"
        style={{ writingMode: 'vertical-rl', color: 'rgba(242,239,231,0.5)' }}
      >
        Anish Karki — Biratnagar, NP
      </div>

      <div className="px-6 sm:px-10 md:px-16 pt-28 md:pt-32 flex-1 flex flex-col justify-center">
        <p
          className="font-sans text-xs sm:text-sm tracking-widest uppercase mb-6 md:mb-10"
          style={{
            color: 'rgba(242,239,231,0.7)',
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s',
          }}
        >
          GRAPHIC DESIGNER / ART DIRECTOR / VISUAL EXPLORER
        </p>

        <h1
          className="font-display uppercase leading-none select-none"
          style={{
            fontSize: 'clamp(2.75rem, 11vw, 9rem)',
            transform: `translate3d(${shift.x}px, ${shift.y}px, 0)`,
            transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
            opacity: mounted ? 1 : 0,
          }}
        >
          <span
            className="block"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.9s ease 0.15s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s',
            }}
          >
            I MAKE
          </span>
          <span
            className="block pl-6 sm:pl-16 md:pl-28"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.9s ease 0.3s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s',
            }}
          >
            IDEAS
          </span>
          <span
            className="block"
            style={{
              color: '#C7FF00',
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.9s ease 0.45s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.45s',
            }}
          >
            VISIBLE.
          </span>
        </h1>
      </div>

      <div className="px-6 sm:px-10 md:px-16 pb-10 flex items-end justify-between">
        <p className="font-sans text-xs tracking-widest" style={{ color: 'rgba(242,239,231,0.35)' }}>
          27.7172° N, 85.3240° E
        </p>
        <button
          onClick={onScrollToWork}
          className="flex flex-col items-center gap-2 font-sans text-xs tracking-widest uppercase"
          style={{ color: 'rgba(242,239,231,0.7)' }}
        >
          Scroll to explore
          <ArrowDown size={14} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
}

/* ============================================================
   WORK SECTION
   ============================================================ */
function ProjectCard({ project, onOpen, setCursor }) {
  const hex = ACCENT_HEX[project.accent];
  return (
    <button
      onClick={() => onOpen(project.id)}
      onMouseEnter={() => setCursor('view')}
      onMouseLeave={() => setCursor(null)}
      className={`group relative w-full text-left border block ${project.large ? 'h-72 md:h-96' : 'h-64 md:h-80'}`}
      style={{ borderColor: 'rgba(242,239,231,0.15)' }}
    >
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
        <ProjectVisual image={project.image} type={project.visual} accent={project.accent} num={project.num} title={project.title} />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: `inset 0 0 0 1px ${hex}` }}
      />

      <div className="relative h-full flex flex-col justify-between p-5 sm:p-7">
        <div className="flex items-start justify-between font-sans text-xs tracking-widest">
          <span style={{ color: hex }}>{project.num}</span>
          <span style={{ color: 'rgba(242,239,231,0.6)' }}>{project.year}</span>
        </div>

        <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <h3 className="font-display uppercase leading-none text-2xl sm:text-3xl md:text-4xl mb-2" style={{ color: '#F2EFE7' }}>
            {project.title}
          </h3>
          <p className="font-sans text-xs tracking-wide" style={{ color: 'rgba(242,239,231,0.6)' }}>
            {project.category}
          </p>
        </div>
      </div>
    </button>
  );
}

function WorkSection({ onOpen, setCursor, onOpenGallery }) {
  return (
    <section id="work" className="hairline-top px-6 sm:px-10 md:px-16 py-24 md:py-32">
      <Reveal className="flex items-end justify-between mb-12 md:mb-16 flex-wrap gap-4">
        <h2 className="font-display uppercase leading-none" style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}>
          Selected Work
        </h2>
        <p className="font-sans text-xs tracking-widest uppercase mb-2" style={{ color: 'rgba(242,239,231,0.5)' }}>
          {String(PROJECTS.length).padStart(2, '0')} Projects — 2024 / 2025
        </p>
      </Reveal>

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.id} className={`col-span-12 ${project.colSpan}`} delay={i * 60}>
            <ProjectCard project={project} onOpen={onOpen} setCursor={setCursor} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={200} className="mt-10 md:mt-14 flex justify-end">
        <button
          onClick={onOpenGallery}
          onMouseEnter={() => setCursor('view')}
          onMouseLeave={() => setCursor(null)}
          className="group flex items-center gap-3 font-sans text-xs sm:text-sm tracking-widest uppercase"
          style={{ color: '#F2EFE7' }}
        >
          View all work — Instagram archive
          <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" style={{ color: '#C7FF00' }} />
        </button>
      </Reveal>
    </section>
  );
}

/* ============================================================
   GALLERY (masonry, Instagram-sized archive)
   ============================================================ */
function GalleryTile({ item, onOpen, setCursor }) {
  const hex = ACCENT_HEX[item.accent];
  const Tag = item.clickable ? 'button' : 'div';
  const dims = item.ratio === 'portrait' ? '1080 × 1350' : '1080 × 1080';
  const padTop = item.ratio === 'portrait' ? '125%' : '100%';

  return (
    <div className="masonry-item">
      <Tag
        {...(item.clickable ? { onClick: () => onOpen(item.id) } : {})}
        onMouseEnter={() => setCursor(item.clickable ? 'view' : 'explore')}
        onMouseLeave={() => setCursor(null)}
        className="group relative block w-full text-left border overflow-hidden"
        style={{ borderColor: 'rgba(242,239,231,0.15)', cursor: item.clickable ? undefined : 'default' }}
      >
        <div style={{ width: '100%', paddingTop: padTop, position: 'relative' }}>
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
            <ProjectVisual image={item.image} type={item.visual} accent={item.accent} num={item.num} title={item.title} />
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ boxShadow: `inset 0 0 0 1px ${hex}` }}
          />

          <div className="absolute top-3 left-3 flex items-center gap-2 font-sans text-xs tracking-widest">
            <span style={{ color: hex }}>{item.num}</span>
          </div>

          <div className="absolute top-3 right-3 font-sans text-xs tracking-wide" style={{ color: 'rgba(242,239,231,0.5)' }}>
            {dims}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="font-sans text-xs tracking-widest uppercase mb-1" style={{ color: hex }}>
              {item.tag}
            </p>
            <p className="font-display uppercase leading-none text-lg sm:text-xl" style={{ color: '#F2EFE7' }}>
              {item.title}
            </p>
          </div>
        </div>
      </Tag>
    </div>
  );
}

function GallerySection({ onOpen, onBack, setCursor }) {
  return (
    <div className="pt-28">
      <div className="px-6 sm:px-10 md:px-16 mb-8">
        <button
          onClick={onBack}
          className="font-sans text-xs tracking-widest uppercase"
          style={{ color: 'rgba(242,239,231,0.6)' }}
        >
          ← Index
        </button>
      </div>

      <Reveal className="px-6 sm:px-10 md:px-16 mb-12 md:mb-16 flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display uppercase leading-none" style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)' }}>
            All Work
          </h1>
          <p className="font-sans text-sm mt-4 max-w-md" style={{ color: 'rgba(242,239,231,0.6)' }}>
            The full archive, sized for Instagram — 1080 × 1080 and 1080 × 1350.
          </p>
        </div>
        <p className="font-sans text-xs tracking-widest uppercase mb-2" style={{ color: 'rgba(242,239,231,0.5)' }}>
          {String(GALLERY_ITEMS.length).padStart(2, '0')} Posts
        </p>
      </Reveal>

      <div className="px-6 sm:px-10 md:px-16 pb-24 md:pb-32">
        <div className="masonry">
          {GALLERY_ITEMS.map((item, i) => (
            <Reveal key={item.id} delay={(i % 6) * 50} as="div">
              <GalleryTile item={item} onOpen={onOpen} setCursor={setCursor} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   ABOUT + TOOLKIT
   ============================================================ */
const CAPABILITIES = ['Graphic Design', 'Brand Identity', 'Art Direction', 'Typography', 'Motion Design', 'Visual Storytelling'];

function AboutSection() {
  return (
    <section id="about" className="hairline-top px-6 sm:px-10 md:px-16 py-24 md:py-32">
      <Reveal>
        <p className="font-serif italic" style={{ fontSize: 'clamp(1.8rem, 4.5vw, 3.5rem)', lineHeight: 1.15, color: '#F2EFE7' }}>
          I design to make people
          <br />
          <span style={{ color: '#C7FF00', fontStyle: 'normal' }}>stop. look. feel.</span>
        </p>
      </Reveal>

      <Reveal delay={100} className="max-w-xl mt-8">
        <p className="font-sans text-sm sm:text-base" style={{ color: 'rgba(242,239,231,0.7)' }}>
          I&apos;m Anish — a graphic designer and art director based in Biratnagar, working across brand
          identity, editorial design, and motion. My process starts with type and grid, then builds outward
          into systems clients can actually use.
        </p>
      </Reveal>

      <div className="mt-16 md:mt-20">
        {CAPABILITIES.map((cap, i) => (
          <Reveal key={cap} delay={i * 60}>
            <div
              className="group flex items-center justify-between py-4 sm:py-5 hairline-top cursor-default capability-row"
            >
              <span
                className="font-display uppercase leading-none transition-colors duration-300"
                style={{ fontSize: 'clamp(1.6rem, 5vw, 3.25rem)' }}
              >
                {cap}
              </span>
              <ArrowUpRight
                size={28}
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 shrink-0"
                style={{ color: '#C7FF00' }}
              />
            </div>
          </Reveal>
        ))}
      </div>

      {/* Toolkit */}
      <div className="mt-24 md:mt-32">
        <Reveal>
          <p className="font-sans text-xs tracking-widest uppercase mb-10" style={{ color: 'rgba(242,239,231,0.5)' }}>
            Toolkit
          </p>
        </Reveal>
        <div className="flex flex-col gap-6 md:gap-7">
          {TOOLKIT.map((tool, i) => (
            <ToolkitRow key={tool.name} tool={tool} delay={i * 70} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolkitRow({ tool, delay }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className="flex items-center gap-4 sm:gap-8">
      <span className="font-sans text-xs sm:text-sm w-28 sm:w-40 shrink-0" style={{ color: '#F2EFE7' }}>
        {tool.name}
      </span>
      <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(242,239,231,0.15)' }}>
        <div
          className="h-px"
          style={{
            backgroundColor: '#C7FF00',
            width: inView ? `${tool.score}%` : '0%',
            transition: `width 1.1s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
          }}
        />
      </div>
      <span className="font-sans text-xs sm:text-sm w-10 text-right shrink-0 num-tabular" style={{ color: 'rgba(242,239,231,0.6)' }}>
        <AnimatedNumber value={tool.score} inView={inView} />
      </span>
    </div>
  );
}

/* ============================================================
   LAB SECTION
   ============================================================ */
function LabSection() {
  return (
    <section id="lab" className="hairline-top px-6 sm:px-10 md:px-16 py-24 md:py-32">
      <Reveal className="mb-12 md:mb-16">
        <h2 className="font-display uppercase leading-none" style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}>
          The Lab
        </h2>
        <p className="font-sans text-sm mt-4 max-w-md" style={{ color: 'rgba(242,239,231,0.6)' }}>
          Experimental work outside of client briefs — where the mistakes happen on purpose.
        </p>
      </Reveal>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {LAB_ITEMS.map((item, i) => {
          const hex = ACCENT_HEX[item.accent];
          return (
            <Reveal key={item.title} delay={i * 50} className={item.big ? 'col-span-2 row-span-2' : 'col-span-1'}>
              <div
                className="lab-tile relative h-full border p-4 sm:p-5 flex flex-col justify-between overflow-hidden"
                style={{ borderColor: 'rgba(242,239,231,0.15)', minHeight: item.big ? 220 : 160 }}
              >
                <div className="flex items-center justify-between font-sans text-xs tracking-widest">
                  <span style={{ color: hex }}>{item.tag}</span>
                </div>
                <div>
                  <h3 className="font-sans text-sm sm:text-base font-medium mb-1" style={{ color: '#F2EFE7' }}>
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs" style={{ color: 'rgba(242,239,231,0.5)' }}>
                    {item.note}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================
   CONTACT + FOOTER
   ============================================================ */
function ContactSection() {
  return (
    <section id="contact" className="hairline-top px-6 sm:px-10 md:px-16 py-24 md:py-32">
      <Reveal>
        <h2 className="font-display uppercase leading-none" style={{ fontSize: 'clamp(2.5rem, 9vw, 7rem)' }}>
          Have an idea?
          <br />
          <span style={{ color: '#C7FF00' }}>Let&apos;s make it</span>
          <br />
          impossible to ignore.
        </h2>
      </Reveal>

      <Reveal delay={150} className="mt-10">
        <MagneticButton
          href="mailto:karkianish05@gmail.com"
          className="inline-flex items-center gap-3 font-sans text-sm tracking-widest uppercase px-8 py-4"
          style={{ backgroundColor: '#C7FF00', color: '#090909' }}
        >
          Let&apos;s talk <ArrowRight size={16} />
        </MagneticButton>
      </Reveal>

      <div className="mt-20 md:mt-24 grid sm:grid-cols-2 gap-x-8 gap-y-2">
        {CONTACT_LINKS.map((link, i) => (
          <Reveal key={link.label} delay={i * 60}>
            <a
              href={link.href}
              className="group flex items-center justify-between py-4 hairline-top"
            >
              <span>
                <span className="font-sans text-xs tracking-widest mr-4" style={{ color: '#C7FF00' }}>
                  N.{String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-sans text-sm sm:text-base" style={{ color: '#F2EFE7' }}>
                  {link.value}
                </span>
              </span>
              <ArrowUpRight
                size={18}
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ color: '#C7FF00' }}
              />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="hairline-top px-6 sm:px-10 md:px-16 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div>
        <p className="font-display uppercase text-lg" style={{ color: '#F2EFE7' }}>
          Anish Karki
        </p>
        <p className="font-sans text-xs" style={{ color: 'rgba(242,239,231,0.5)' }}>
          Graphic Designer / Visual Artist
        </p>
      </div>
      <div className="flex items-center gap-2 font-sans text-xs tracking-widest uppercase" style={{ color: 'rgba(242,239,231,0.6)' }}>
        <span className="blink-dot" style={{ color: '#C7FF00' }}>●</span>
        Available for selected projects
      </div>
      <p className="font-sans text-xs tracking-widest" style={{ color: 'rgba(242,239,231,0.4)' }}>
        © 2026 — NEPAL
      </p>
    </footer>
  );
}

/* ============================================================
   CASE STUDY
   ============================================================ */
function CaseStudy({ project, onBack, onNext, setCursor }) {
  const hex = ACCENT_HEX[project.accent];
  return (
    <div key={project.id} className="pt-28">
      <div className="px-6 sm:px-10 md:px-16 mb-10">
        <button
          onClick={onBack}
          className="font-sans text-xs tracking-widest uppercase"
          style={{ color: 'rgba(242,239,231,0.6)' }}
        >
          ← Index
        </button>
      </div>

      <Reveal className="px-6 sm:px-10 md:px-16 mb-8">
        <div className="flex items-center gap-4 font-sans text-xs tracking-widest uppercase mb-6" style={{ color: hex }}>
          <span>{project.num}</span>
          <span style={{ color: 'rgba(242,239,231,0.4)' }}>/ 06</span>
        </div>
        <h1 className="font-display uppercase leading-none" style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)' }}>
          {project.title}
        </h1>
        <p className="font-sans text-sm mt-4" style={{ color: 'rgba(242,239,231,0.6)' }}>
          {project.category} — {project.year}
        </p>
      </Reveal>

    <Reveal
        className="mx-6 sm:mx-10 md:mx-16 relative mb-16 md:mb-24 overflow-hidden"
        style={project.image ? undefined : { height: 'clamp(280px, 42vw, 32rem)' }}
        onMouseEnter={() => setCursor && setCursor('explore')}
        onMouseLeave={() => setCursor && setCursor(null)}
      >
        {project.image ? (
          <div style={{ position: 'relative', width: '100%' }}>
            <img
              src={project.image}
              alt={project.title}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: '4%',
                bottom: '2%',
                fontFamily: "'Anton', sans-serif",
                fontSize: 'min(20vw, 140px)',
                lineHeight: 1,
                color: ACCENT_HEX[project.accent],
                opacity: 0.5,
                mixBlendMode: 'overlay',
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              {project.num}
            </div>
          </div>
        ) : (
          <ProjectVisual type={project.visual} accent={project.accent} num={project.num} title={project.title} />
        )}
      </Reveal>

      <div className="px-6 sm:px-10 md:px-16 grid md:grid-cols-3 gap-10 md:gap-16 mb-20 md:mb-28">
        <Reveal className="md:col-span-1">
          <p className="font-sans text-xs tracking-widest uppercase" style={{ color: hex }}>
            The Idea
          </p>
        </Reveal>
        <Reveal delay={80} className="md:col-span-2">
          <p className="font-serif" style={{ fontSize: 'clamp(1.4rem, 2.6vw, 2rem)', lineHeight: 1.3, color: '#F2EFE7' }}>
            {project.idea}
          </p>
        </Reveal>
      </div>

      <div className="px-6 sm:px-10 md:px-16 mb-20 md:mb-28">
        <Reveal>
          <p className="font-sans text-xs tracking-widest uppercase mb-8" style={{ color: hex }}>
            The Process
          </p>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step} delay={i * 60}>
              <p className="font-sans text-xs tracking-widest mb-2" style={{ color: 'rgba(242,239,231,0.4)' }}>
                {String(i + 1).padStart(2, '0')}
              </p>
              <p className="font-sans text-sm" style={{ color: '#F2EFE7' }}>
                {step}
              </p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="px-6 sm:px-10 md:px-16 mb-20 md:mb-28">
        <Reveal>
          <p className="font-sans text-xs tracking-widest uppercase mb-8" style={{ color: hex }}>
            Final Design &amp; Application
          </p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {project.application.map((app, i) => (
            <Reveal key={app} delay={i * 60}>
              <div
                className="relative h-40 sm:h-48 border overflow-hidden"
                style={{ borderColor: 'rgba(242,239,231,0.15)' }}
                onMouseEnter={() => setCursor && setCursor('explore')}
                onMouseLeave={() => setCursor && setCursor(null)}
              >
                <ProjectVisual type={project.visual} image={project.image} accent={project.accent} num={String(i + 1).padStart(2, '0')} title={project.title} />
                <p
                  className="absolute bottom-3 left-3 font-sans text-xs"
                  style={{ color: '#F2EFE7' }}
                >
                  {app}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="px-6 sm:px-10 md:px-16 grid md:grid-cols-3 gap-10 md:gap-16 mb-20 md:mb-28">
        <Reveal className="md:col-span-1">
          <p className="font-sans text-xs tracking-widest uppercase" style={{ color: hex }}>
            Result
          </p>
        </Reveal>
        <Reveal delay={80} className="md:col-span-2">
          <p className="font-sans text-base sm:text-lg" style={{ color: 'rgba(242,239,231,0.8)' }}>
            {project.result}
          </p>
          <p className="font-sans text-xs mt-4 tracking-wide" style={{ color: 'rgba(242,239,231,0.4)' }}>
            Tools — {project.tools.join(' / ')}
          </p>
        </Reveal>
      </div>

      <button
        onClick={onNext}
        className="hairline-top w-full px-6 sm:px-10 md:px-16 py-10 md:py-14 flex items-center justify-between group"
      >
        <span className="font-sans text-xs tracking-widest uppercase" style={{ color: 'rgba(242,239,231,0.5)' }}>
          Next Project
        </span>
        <span
          className="font-display uppercase leading-none transition-transform duration-300 group-hover:translate-x-2"
          style={{ fontSize: 'clamp(1.75rem, 5vw, 3.5rem)', color: '#F2EFE7' }}
        >
          {'\u2192'}
        </span>
      </button>
    </div>
  );
}

/* ============================================================
   ROOT APP
   ============================================================ */
export default function PortfolioSite() {
  const [view, setView] = useState('home'); // 'home' | 'case' | 'gallery'
  const [previousView, setPreviousView] = useState('home'); // where 'case' should return to
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS[0].id);
  const [activeSection, setActiveSection] = useState('hero');
  const [cursorVariant, setCursorVariant] = useState(null);
  const pointerFine = usePointerFine();

  useEffect(() => {
    if (view !== 'home') return undefined;
    const ids = ['hero', 'work', 'about', 'lab', 'contact'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [view]);

  const scrollToId = useCallback((id) => {
    if (view !== 'home') {
      setView('home');
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [view]);

  const openProject = useCallback((id, from) => {
    setPreviousView(from || (view === 'gallery' ? 'gallery' : 'home'));
    setActiveProjectId(id);
    setView('case');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view]);

  const openGallery = useCallback(() => {
    setView('gallery');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const goHome = useCallback(() => {
    setView('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const backFromCase = useCallback(() => {
    setView(previousView);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [previousView]);

  const nextProject = useCallback(() => {
    const idx = PROJECTS.findIndex((p) => p.id === activeProjectId);
    const next = PROJECTS[(idx + 1) % PROJECTS.length];
    setActiveProjectId(next.id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeProjectId]);

  const activeProject = PROJECTS.find((p) => p.id === activeProjectId) || PROJECTS[0];

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-hidden font-sans ${pointerFine ? 'cursor-none-desktop' : ''}`}
      style={{ backgroundColor: '#090909', color: '#F2EFE7' }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Fraunces:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

        .font-display { font-family: 'Anton', sans-serif; }
        .font-serif { font-family: 'Fraunces', serif; }
        .font-sans { font-family: 'Space Grotesk', sans-serif; }

        html, body { background-color: #090909; }
        ::selection { background: #C7FF00; color: #090909; }

        .cursor-none-desktop, .cursor-none-desktop button, .cursor-none-desktop a { cursor: none !important; }

        .hairline-top { border-top: 1px solid rgba(242,239,231,0.15); }
        .num-tabular { font-variant-numeric: tabular-nums; }

        .reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1);
        }
        .reveal.in-view { opacity: 1; transform: translateY(0); }

        @keyframes grain {
          0%, 100% { transform: translate(0,0); }
          10% { transform: translate(-1%,-2%); }
          30% { transform: translate(2%,1%); }
          50% { transform: translate(-2%,2%); }
          70% { transform: translate(1%,-1%); }
          90% { transform: translate(-1%,2%); }
        }
        .grain-layer { animation: grain 8s steps(8) infinite; }

        @keyframes blinkdot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.15; }
        }
        .blink-dot { display: inline-block; animation: blinkdot 2s ease-in-out infinite; }

        .nav-link { transition: color 0.25s ease; }
        .nav-link:hover { color: #C7FF00 !important; }

        .capability-row:hover span:first-child { color: #C7FF00; }
        .capability-row span:first-child { transition: color 0.3s ease; }

        .lab-tile { transition: transform 0.35s cubic-bezier(0.16,1,0.3,1), border-color 0.35s ease; }
        .lab-tile:hover { transform: translateY(-4px) rotate(-0.4deg); border-color: rgba(242,239,231,0.4); }

        .masonry { column-count: 2; column-gap: 16px; }
        .masonry-item { break-inside: avoid; -webkit-column-break-inside: avoid; margin-bottom: 16px; }
        @media (min-width: 768px) { .masonry { column-count: 3; column-gap: 20px; } .masonry-item { margin-bottom: 20px; } }
        @media (min-width: 1280px) { .masonry { column-count: 4; column-gap: 24px; } .masonry-item { margin-bottom: 24px; } }

        @media (prefers-reduced-motion: reduce) {
          .reveal, .grain-layer, .blink-dot, .lab-tile { animation: none !important; transition: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>

      <GrainOverlay />
      {pointerFine && <CustomCursor variant={cursorVariant} />}

      <Nav view={view} activeSection={activeSection} onNavClick={scrollToId} onLogoClick={goHome} />

      {view === 'home' ? (
        <>
          <Hero onScrollToWork={() => scrollToId('work')} />
          <WorkSection onOpen={openProject} setCursor={setCursorVariant} onOpenGallery={openGallery} />
          <AboutSection />
          <LabSection />
          <ContactSection />
          <Footer />
        </>
      ) : view === 'gallery' ? (
        <>
          <GallerySection onOpen={openProject} onBack={goHome} setCursor={setCursorVariant} />
          <Footer />
        </>
      ) : (
        <>
          <CaseStudy project={activeProject} onBack={backFromCase} onNext={nextProject} setCursor={setCursorVariant} />
          <Footer />
        </>
      )}
    </div>
  );
}

import { useEffect } from "react";
import { Link } from "react-router";
import "./Landing.css";

export default function Landing() {
  useEffect(() => {
    const $ = (id) => document.getElementById(id);
    const menu = $("mobileMenu");
    const button = $("mobileMenuBtn");
    const setOpen = (open) => {
      menu.classList.toggle("hidden", !open);
      $("menuOpenIcon").classList.toggle("hidden", open);
      $("menuCloseIcon").classList.toggle("hidden", !open);
      button.setAttribute("aria-expanded", String(open));
    };
    button.onclick = () => setOpen(menu.classList.contains("hidden"));
    menu.onclick = (e) => e.target.closest("a") && setOpen(false);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const countUp = (el) => {
      const target = Number(el.dataset.target);
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(Math.max((now - start) / 1100, 0), 1);
        el.textContent = Math.round(target * (1 - (1 - p) ** 3)).toLocaleString();
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
        target.classList.add("is-visible");
        if (target.id === "dashboardPreview") {
          target.classList.add("preview-animated");
          if (!reduced) target.querySelectorAll("[data-target]").forEach(countUp);
        }
        observer.unobserve(target);
      });
    }, { threshold: 0.14 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="min-h-screen overflow-x-clip">
<header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-gold/25">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">

      
      <a href="#top" className="inline-flex items-center gap-2.5 group focus:outline-none">
        <div className="w-9 h-9 rounded-xl bg-navy text-ivory flex items-center justify-center shadow-sm group-hover:bg-navyHover transition-colors">
          
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        </div>
        <span className="text-xl font-bold tracking-tight text-navy">StudyMate</span>
      </a>

      
      <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
        <a
          href="#features"
          className="text-sm font-medium text-slateText/85 hover:text-navy transition-colors"
        >
          Features
        </a>
        <a
          href="#how-it-works"
          className="text-sm font-medium text-slateText/85 hover:text-navy transition-colors"
        >
          How it works
        </a>
      </nav>

      
      <div className="hidden md:flex items-center gap-3">
        <Link
          to="/login"
          className="rounded-lg px-4 py-2 text-sm font-semibold text-navy hover:bg-cream transition-colors"
        >
          Log in
        </Link>
        <Link
          to="/signup"
          className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-ivory shadow-xs hover:bg-navyHover focus:outline-none focus:ring-2 focus:ring-navy focus:ring-offset-2 transition-colors"
        >
          Sign up
        </Link>
      </div>

      
      <button
        type="button"
        id="mobileMenuBtn"
        aria-label="Toggle navigation menu"
        aria-controls="mobileMenu"
        aria-expanded="false"
        className="md:hidden p-2 rounded-lg text-navy hover:bg-cream transition-colors"
      >
        <svg id="menuOpenIcon" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg id="menuCloseIcon" className="w-6 h-6 hidden" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    
    <div id="mobileMenu" className="hidden md:hidden border-t border-gold/20 bg-ivory px-4 pt-3 pb-4 space-y-2 shadow-md">
      <a
        href="#features"
        className="mobile-nav-link block rounded-xl px-3.5 py-2.5 text-sm font-medium text-slateText hover:bg-cream hover:text-navy transition-colors"
      >
        Features
      </a>
      <a
        href="#how-it-works"
        className="mobile-nav-link block rounded-xl px-3.5 py-2.5 text-sm font-medium text-slateText hover:bg-cream hover:text-navy transition-colors"
      >
        How it works
      </a>
      <div className="pt-2 border-t border-gold/20 grid grid-cols-2 gap-2.5">
        <Link
          to="/login"
          className="text-center rounded-xl border border-gold/45 bg-ivory px-4 py-2.5 text-sm font-semibold text-navy hover:bg-cream transition-colors"
        >
          Log in
        </Link>
        <Link
          to="/signup"
          className="text-center rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-ivory hover:bg-navyHover transition-colors"
        >
          Sign up
        </Link>
      </div>
    </div>
  </header>

  <main>

    
    
    
    <section className="relative bg-navy text-ivory overflow-hidden">

      
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <svg
          className="w-full h-full object-cover"
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="heroGoldAccent" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D2BA96" />
              <stop offset="100%" stopColor="#B89B72" />
            </linearGradient>
            <linearGradient id="heroCreamAccent" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F7F4ED" />
              <stop offset="100%" stopColor="#E9E2D2" />
            </linearGradient>
          </defs>

          
          <g fill="none" stroke="#334E68" strokeWidth="1.5" opacity="0.85">
            <circle cx="1440" cy="760" r="240" />
            <circle cx="1440" cy="760" r="420" />
            <circle cx="1440" cy="760" r="600" />
            <circle cx="1440" cy="760" r="780" />
            <line x1="1440" y1="760" x2="760" y2="460" />
            <line x1="1440" y1="760" x2="920" y2="90" />
            <line x1="1440" y1="760" x2="1170" y2="-40" />

            
            <circle cx="-60" cy="60" r="220" opacity="0.55" />
            <circle cx="-60" cy="60" r="400" opacity="0.4" />
          </g>

          
          <g className="hero-shape-enter" style={{ "--delay": "120ms", "--slide-x": "24px", "--slide-y": "-14px" }}>
            <g className="hero-shape-drift" style={{ "--drift-dur": "12s", "--drift-x": "4px", "--drift-y": "-5px" }}>
              <path d="M 1210 35 A 780 780 0 0 1 1460 35 L 1460 215 A 600 600 0 0 0 1255 215 Z" fill="url(#heroCreamAccent)" opacity="0.92" />
            </g>
          </g>

          
          <g className="hero-shape-enter" style={{ "--delay": "240ms", "--slide-x": "18px", "--slide-y": "-18px" }}>
            <g className="hero-shape-drift" style={{ "--drift-dur": "10s", "--drift-delay": "400ms", "--drift-x": "-3px", "--drift-y": "4px" }}>
              <path d="M 1210 -20 L 1460 -20 L 1460 35 A 780 780 0 0 0 1210 35 Z" fill="url(#heroGoldAccent)" />
            </g>
          </g>

          
          <g className="hero-shape-enter" style={{ "--delay": "340ms", "--slide-x": "22px", "--slide-y": "12px" }}>
            <g className="hero-shape-drift" style={{ "--drift-dur": "14s", "--drift-delay": "200ms", "--drift-x": "3px", "--drift-y": "5px" }}>
              <path d="M 930 125 A 780 780 0 0 1 1095 62 L 1155 230 A 600 600 0 0 0 1025 280 Z" fill="#1B2D40" />
            </g>
          </g>

          
          <g className="hero-shape-enter" style={{ "--delay": "460ms", "--slide-x": "28px", "--slide-y": "10px" }}>
            <g className="hero-shape-drift" style={{ "--drift-dur": "11s", "--drift-delay": "600ms", "--drift-x": "-5px", "--drift-y": "-6px" }}>
              <path d="M 1050 285 A 600 600 0 0 1 1275 218 L 1305 390 A 420 420 0 0 0 1130 442 Z" fill="url(#heroGoldAccent)" />
            </g>
          </g>

          
          <g className="hero-shape-enter" style={{ "--delay": "580ms", "--slide-x": "20px", "--slide-y": "18px" }}>
            <g className="hero-shape-drift" style={{ "--drift-dur": "13s", "--drift-delay": "300ms", "--drift-x": "4px", "--drift-y": "-4px" }}>
              <path d="M 1000 455 A 420 420 0 0 1 1130 442 L 1180 618 A 240 240 0 0 0 1085 660 Z" fill="#2F4B68" />
            </g>
          </g>

          
          <g className="hero-shape-enter" style={{ "--delay": "700ms", "--slide-x": "16px", "--slide-y": "24px" }}>
            <g className="hero-shape-drift" style={{ "--drift-dur": "12.5s", "--drift-delay": "800ms", "--drift-x": "-4px", "--drift-y": "5px" }}>
              <path d="M 1180 618 A 240 240 0 0 1 1305 595 L 1345 780 L 1218 780 Z" fill="url(#heroGoldAccent)" opacity="0.9" />
            </g>
          </g>

          
          <g className="hero-shape-enter" style={{ "--delay": "820ms", "--slide-x": "14px", "--slide-y": "20px" }}>
            <g className="hero-shape-drift" style={{ "--drift-dur": "15s", "--drift-delay": "500ms", "--drift-x": "3px", "--drift-y": "-3px" }}>
              <path d="M 1085 660 A 240 240 0 0 1 1180 618 L 1218 780 L 1105 780 Z" fill="#162536" />
            </g>
          </g>

          
          <g className="hero-shape-enter" style={{ "--delay": "920ms", "--slide-x": "-20px", "--slide-y": "18px" }}>
            <g className="hero-shape-drift" style={{ "--drift-dur": "13.5s", "--drift-delay": "700ms", "--drift-x": "4px", "--drift-y": "-4px" }}>
              <path d="M -20 620 L 120 685 L 75 780 L -20 780 Z" fill="url(#heroGoldAccent)" opacity="0.22" />
            </g>
          </g>
        </svg>

        
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/92 to-navy/35 lg:to-transparent"></div>
      </div>

      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="max-w-xl">
          
          <div className="hero-fade-up inline-flex items-center gap-2 rounded-full bg-navyDeep/75 border border-gold/40 px-3.5 py-1.5 text-xs font-semibold text-goldLight backdrop-blur-xs" style={{ "--delay": "60ms" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-goldLight"></span>
            <span>Gamified Academic Tracker for College Students</span>
          </div>

          
          <h1
            className="hero-fade-up mt-6 text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-ivory leading-[1.1]"
            style={{ "--delay": "160ms" }}
          >
            Study smarter and level up
          </h1>

          
          <p
            className="hero-fade-up mt-5 text-base sm:text-lg text-cream/85 leading-relaxed max-w-lg"
            style={{ "--delay": "280ms" }}
          >
            Keep every course, chapter, deadline, and timetable in one calm workspace—and earn Study Points and badges as you stay on track.
          </p>

          
          <div
            className="hero-fade-up mt-8 flex flex-wrap items-center gap-3.5"
            style={{ "--delay": "400ms" }}
          >
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm sm:text-base font-semibold text-navyDeep shadow-sm hover:bg-goldLight focus:outline-none focus:ring-2 focus:ring-goldLight focus:ring-offset-2 focus:ring-offset-navy transition-colors"
            >
              <span>Get started</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>

            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-xl border border-goldLight/40 bg-navyDeep/50 px-5 py-3 text-sm sm:text-base font-semibold text-cream hover:bg-navyHover hover:border-goldLight transition-colors"
            >
              Log in
            </Link>
          </div>
        </div>
      </div>
    </section>

    
    
    
    <section id="features" className="py-16 sm:py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        
        <div className="max-w-2xl reveal">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold">Features</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-navy">
            Built for how college semesters actually run
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slateText/80 leading-relaxed">
            Everything you need to follow your coursework and stay motivated without the clutter.
          </p>
        </div>

        
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          
          <div className="reveal" style={{ "--reveal-delay": "0ms" }}>
            <article className="card-lift h-full bg-ivory rounded-2xl border border-gold/25 p-6 shadow-xs flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-navy text-goldLight flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="mt-5 text-base font-bold text-navy">Course &amp; Chapter Tracking</h3>
              <p className="mt-2 text-sm text-slateText/80 leading-relaxed">
                Enrol in published courses, check off chapters as you study, and watch each course progress bar update automatically.
              </p>
            </article>
          </div>

          
          <div className="reveal" style={{ "--reveal-delay": "90ms" }}>
            <article className="card-lift h-full bg-ivory rounded-2xl border border-gold/25 p-6 shadow-xs flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-navy text-goldLight flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="mt-5 text-base font-bold text-navy">Deadlines &amp; Timetable</h3>
              <p className="mt-2 text-sm text-slateText/80 leading-relaxed">
                See your Monday-to-Saturday class schedule alongside marked assignment deadlines and your own personal task list.
              </p>
            </article>
          </div>

          
          <div className="reveal" style={{ "--reveal-delay": "180ms" }}>
            <article className="card-lift h-full bg-ivory rounded-2xl border border-gold/25 p-6 shadow-xs flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-navy text-goldLight flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="mt-5 text-base font-bold text-navy">Study Points &amp; Badges</h3>
              <p className="mt-2 text-sm text-slateText/80 leading-relaxed">
                Earn Study Points for finishing chapters and submitting assignments, level up your profile, and unlock milestone badges.
              </p>
            </article>
          </div>

          
          <div className="reveal" style={{ "--reveal-delay": "270ms" }}>
            <article className="card-lift h-full bg-ivory rounded-2xl border border-gold/25 p-6 shadow-xs flex flex-col">
              <div className="w-11 h-11 rounded-xl bg-navy text-goldLight flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="mt-5 text-base font-bold text-navy">Campus &amp; Course Leaderboards</h3>
              <p className="mt-2 text-sm text-slateText/80 leading-relaxed">
                Compare your progress across the campus or filter down to any individual course to see where you stand.
              </p>
            </article>
          </div>

        </div>
      </div>
    </section>

    
    
    
    <section id="how-it-works" className="py-16 sm:py-24 bg-ivory border-y border-gold/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        
        <div className="max-w-2xl reveal">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold">How it works</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-navy">
            Four simple steps to a steadier semester
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slateText/80 leading-relaxed">
            Go from syllabus to steady progress in minutes.
          </p>
        </div>

        
        <div className="mt-12 relative">
          
          <div
            className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-navy via-gold to-navy opacity-35"
            aria-hidden="true"
          ></div>

          
          <div
            className="lg:hidden absolute top-6 bottom-6 left-6 w-0.5 bg-gradient-to-b from-navy via-gold to-navy opacity-35"
            aria-hidden="true"
          ></div>

          
          <ol className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6 relative">

            
            <li className="reveal relative pl-16 lg:pl-0 lg:text-center" style={{ "--reveal-delay": "0ms" }}>
              <div className="absolute left-0 top-0 lg:static lg:mx-auto w-12 h-12 rounded-2xl bg-navy text-goldLight border-4 border-ivory ring-1 ring-gold/45 flex items-center justify-center font-bold text-sm shadow-xs">
                01
              </div>
              <h3 className="lg:mt-5 text-base font-bold text-navy">Sign up</h3>
              <p className="mt-1.5 text-sm text-slateText/80 leading-relaxed">
                Create your free StudyMate account with your name and college email.
              </p>
            </li>

            
            <li className="reveal relative pl-16 lg:pl-0 lg:text-center" style={{ "--reveal-delay": "110ms" }}>
              <div className="absolute left-0 top-0 lg:static lg:mx-auto w-12 h-12 rounded-2xl bg-navy text-goldLight border-4 border-ivory ring-1 ring-gold/45 flex items-center justify-center font-bold text-sm shadow-xs">
                02
              </div>
              <h3 className="lg:mt-5 text-base font-bold text-navy">Enrol</h3>
              <p className="mt-1.5 text-sm text-slateText/80 leading-relaxed">
                Pick your courses from the catalog to load chapters, deadlines, and class timings.
              </p>
            </li>

            
            <li className="reveal relative pl-16 lg:pl-0 lg:text-center" style={{ "--reveal-delay": "220ms" }}>
              <div className="absolute left-0 top-0 lg:static lg:mx-auto w-12 h-12 rounded-2xl bg-navy text-goldLight border-4 border-ivory ring-1 ring-gold/45 flex items-center justify-center font-bold text-sm shadow-xs">
                03
              </div>
              <h3 className="lg:mt-5 text-base font-bold text-navy">Complete</h3>
              <p className="mt-1.5 text-sm text-slateText/80 leading-relaxed">
                Mark chapters complete and submit assignments on time to collect Study Points.
              </p>
            </li>

            
            <li className="reveal relative pl-16 lg:pl-0 lg:text-center" style={{ "--reveal-delay": "330ms" }}>
              <div className="absolute left-0 top-0 lg:static lg:mx-auto w-12 h-12 rounded-2xl bg-gold text-navyDeep border-4 border-ivory ring-1 ring-gold/60 flex items-center justify-center font-bold text-sm shadow-xs">
                04
              </div>
              <h3 className="lg:mt-5 text-base font-bold text-navy">Climb</h3>
              <p className="mt-1.5 text-sm text-slateText/80 leading-relaxed">
                Unlock achievement badges, level up, and climb course and campus leaderboards.
              </p>
            </li>

          </ol>
        </div>
      </div>
    </section>

    
    
    
    <section id="preview" className="py-16 sm:py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 reveal">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory border border-gold/45 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-navy">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              Preview
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-navy">
              Your semester at a glance
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slateText/80 leading-relaxed">
              A calm dashboard that brings your points, level progress, active courses, and upcoming deadlines together.
            </p>
          </div>
        </div>

        
        <div
          id="dashboardPreview"
          className="reveal mt-8 bg-ivory rounded-2xl border border-gold/35 shadow-lg overflow-hidden"
          aria-label="Student Dashboard Preview"
        >
          
          <div className="px-4 sm:px-5 py-3 bg-navy text-ivory flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-goldLight/70" aria-hidden="true"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-ivory/35" aria-hidden="true"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-ivory/25" aria-hidden="true"></span>
              <span className="ml-2 text-xs font-semibold text-cream/90">StudyMate &mdash; Student Dashboard</span>
            </div>
            <span className="inline-flex items-center rounded-full bg-ivory/15 border border-goldLight/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-goldLight">
              Preview
            </span>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-12 bg-cream/75">

            
            <div className="hidden lg:flex lg:col-span-3 flex-col justify-between bg-ivory border-r border-gold/20 p-4">
              <div className="space-y-1.5 text-xs font-medium">
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-navy text-ivory font-semibold">
                  <span className="w-2 h-2 rounded-full bg-goldLight"></span>
                  <span>Dashboard</span>
                </div>
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slateText/75">
                  <span className="w-2 h-2 rounded-full bg-gold/40"></span>
                  <span>Courses</span>
                </div>
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slateText/75">
                  <span className="w-2 h-2 rounded-full bg-gold/40"></span>
                  <span>My Tasks</span>
                </div>
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slateText/75">
                  <span className="w-2 h-2 rounded-full bg-gold/40"></span>
                  <span>Timetable</span>
                </div>
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slateText/75">
                  <span className="w-2 h-2 rounded-full bg-gold/40"></span>
                  <span>Leaderboard</span>
                </div>
                <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slateText/75">
                  <span className="w-2 h-2 rounded-full bg-gold/40"></span>
                  <span>Profile</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gold/20 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-navy text-ivory text-xs font-bold flex items-center justify-center ring-2 ring-gold/45">
                  AR
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-navy truncate">Alex Rivera</p>
                  <p className="text-[11px] text-slateText/70">Level 7 &middot; Scholar</p>
                </div>
              </div>
            </div>

            
            <div className="lg:col-span-9 p-4 sm:p-6 space-y-5">

              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                
                <div className="bg-ivory rounded-2xl border border-gold/25 p-4 shadow-xs">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slateText/70">Total Study Points</p>
                  <p className="mt-1.5 text-2xl font-bold tracking-tight text-navy">
                    <span id="previewPointsCounter" data-target="2480">2,480</span>
                    <span className="text-sm font-semibold text-gold ml-0.5">SP</span>
                  </p>
                  <p className="mt-2 text-[11px] font-semibold text-navy/80">
                    +<span id="previewWeeklyCounter" data-target="140">140</span> SP this week
                  </p>
                </div>

                
                <div className="bg-ivory rounded-2xl border border-gold/25 p-4 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slateText/70">Current Level</p>
                    <span className="text-[11px] font-bold text-navy">80%</span>
                  </div>
                  <p className="mt-1.5 text-xl font-bold tracking-tight text-navy">
                    Level 7 <span className="text-xs font-semibold text-gold ml-1">Scholar</span>
                  </p>
                  <div className="mt-2.5 w-full h-2.5 rounded-full bg-cream overflow-hidden border border-gold/30">
                    <div
                      className="progress-fill h-full w-full rounded-full bg-navy"
                      style={{ "--target-scale": "0.8", "--bar-delay": "120ms" }}
                    ></div>
                  </div>
                </div>

                
                <div className="bg-ivory rounded-2xl border border-gold/25 p-4 shadow-xs">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slateText/70">Campus Rank</p>
                  <p className="mt-1.5 text-2xl font-bold tracking-tight text-navy">#12</p>
                  <p className="mt-2 text-[11px] font-medium text-slateText/75">7-day study streak</p>
                </div>

              </div>

              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                
                <div className="bg-ivory rounded-2xl border border-gold/25 p-4 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-navy">Course Progress</h3>
                    <span className="text-[11px] font-semibold text-gold">Sample courses</span>
                  </div>

                  
                  <div className="rounded-xl bg-cream/65 border border-gold/20 p-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-navy">CS 201 &middot; Data Structures</span>
                      <span className="font-bold text-navy">78%</span>
                    </div>
                    <div className="mt-2 w-full h-2 rounded-full bg-ivory overflow-hidden border border-gold/25">
                      <div
                        className="progress-fill h-full w-full rounded-full bg-navy"
                        style={{ "--target-scale": "0.78", "--bar-delay": "240ms" }}
                      ></div>
                    </div>
                  </div>

                  
                  <div className="rounded-xl bg-cream/65 border border-gold/20 p-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-navy">MATH 240 &middot; Linear Algebra</span>
                      <span className="font-bold text-navy">62%</span>
                    </div>
                    <div className="mt-2 w-full h-2 rounded-full bg-ivory overflow-hidden border border-gold/25">
                      <div
                        className="progress-fill h-full w-full rounded-full bg-navy"
                        style={{ "--target-scale": "0.62", "--bar-delay": "360ms" }}
                      ></div>
                    </div>
                  </div>

                  
                  <div className="rounded-xl bg-cream/65 border border-gold/20 p-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-navy">HIST 112 &middot; World History</span>
                      <span className="font-bold text-navy">90%</span>
                    </div>
                    <div className="mt-2 w-full h-2 rounded-full bg-ivory overflow-hidden border border-gold/25">
                      <div
                        className="progress-fill h-full w-full rounded-full bg-gold"
                        style={{ "--target-scale": "0.90", "--bar-delay": "480ms" }}
                      ></div>
                    </div>
                  </div>
                </div>

                
                <div className="bg-ivory rounded-2xl border border-gold/25 p-4 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-navy">Upcoming Deadlines</h3>
                    <span className="text-[11px] font-semibold text-gold">On-time bonus</span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="rounded-xl bg-cream border border-gold/45 border-l-4 border-l-navy p-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-navy truncate">Binary Search Trees Lab #6</p>
                        <p className="text-[11px] text-slateText/75 mt-0.5">CS 201 &middot; Due Tomorrow</p>
                      </div>
                      <span className="rounded-full bg-ivory border border-gold/40 px-2 py-0.5 text-[11px] font-bold text-navy shrink-0">+60 SP</span>
                    </div>

                    <div className="rounded-xl bg-cream/65 border border-gold/25 border-l-4 border-l-gold p-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-navy truncate">Eigenvalues Problem Set</p>
                        <p className="text-[11px] text-slateText/75 mt-0.5">MATH 240 &middot; Due in 3 days</p>
                      </div>
                      <span className="rounded-full bg-ivory border border-gold/40 px-2 py-0.5 text-[11px] font-bold text-navy shrink-0">+45 SP</span>
                    </div>

                    <div className="rounded-xl bg-cream/65 border border-gold/25 border-l-4 border-l-navy/45 p-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-navy truncate">Ch. 7 Quiz: Quantum Tunneling</p>
                        <p className="text-[11px] text-slateText/75 mt-0.5">PHYS 105 &middot; Due in 6 days</p>
                      </div>
                      <span className="rounded-full bg-ivory border border-gold/40 px-2 py-0.5 text-[11px] font-bold text-navy shrink-0">+35 SP</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>

    
    
    
    <section className="relative bg-navy text-ivory py-16 sm:py-20 overflow-hidden">
      
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-25"
        viewBox="0 0 1200 320"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="none" stroke="#D2BA96" strokeWidth="1.2">
          <circle cx="1120" cy="300" r="180" />
          <circle cx="1120" cy="300" r="300" />
          <circle cx="80" cy="20" r="180" />
        </g>
      </svg>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center reveal">
        <p className="text-xs font-semibold uppercase tracking-wider text-goldLight">Ready to begin?</p>
        <h2 className="mt-2.5 text-2xl sm:text-4xl font-bold tracking-tight text-ivory">
          Start tracking your semester with StudyMate
        </h2>
        <p className="mt-3 text-sm sm:text-base text-cream/80 max-w-xl mx-auto leading-relaxed">
          Create your account, enrol in your courses, and turn everyday study sessions into measurable progress.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/signup"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm sm:text-base font-semibold text-navyDeep shadow-sm hover:bg-goldLight focus:outline-none focus:ring-2 focus:ring-goldLight focus:ring-offset-2 focus:ring-offset-navy transition-colors"
          >
            <span>Sign up</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center justify-center rounded-xl border border-goldLight/40 bg-navyDeep/50 px-5 py-3 text-sm sm:text-base font-semibold text-cream hover:bg-navyHover transition-colors"
          >
            Log in
          </Link>
        </div>
      </div>
    </section>

  </main>

  
  
  
  <footer className="bg-navyDeep text-cream/80 border-t border-gold/20">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-navy text-goldLight flex items-center justify-center border border-gold/30">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        </div>
        <span className="text-sm font-bold text-ivory">StudyMate</span>
      </div>

      <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-5">
        <a href="#features" className="hover:text-ivory transition-colors">Features</a>
        <a href="#how-it-works" className="hover:text-ivory transition-colors">How it works</a>
        <Link to="/login" className="hover:text-ivory transition-colors">Log in</Link>
        <Link to="/signup" className="hover:text-ivory transition-colors">Sign up</Link>
      </nav>

      <p className="text-cream/60">&copy; 2026 StudyMate</p>
    </div>
  </footer>
    </div>
  );
}

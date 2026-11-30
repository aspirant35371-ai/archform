import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Swap this constant to update the hero 3D Spline scene URL
const SPLINE_SCENE_URL = 'https://prod.spline.design/YZKO-49r90blNGkr/scene.splinecode';

const Spline = lazy(() => import('@splinetool/react-spline'));

class SplineErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

function hasWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function SplinePlaceholder({ visible }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ease-out pointer-events-none ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="relative flex flex-col items-center justify-center w-64 sm:w-80 h-64 sm:h-80 rounded-3xl bg-[#111113]/80 backdrop-blur-xl border border-white/10 px-8">
        <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-zinc-400 mb-5">
          Loading 3D Space
        </span>
        <div className="relative w-36 h-[1.5px] bg-white/15 overflow-hidden rounded-full">
          <div className="absolute inset-y-0 left-0 w-1/2 bg-white animate-loadingLine rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [splineFailed, setSplineFailed] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    setWebglReady(hasWebGLSupport());

    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    if (!webglReady || splineLoaded) return;

    timeoutRef.current = setTimeout(() => {
      setSplineFailed(true);
    }, 9000);

    return () => clearTimeout(timeoutRef.current);
  }, [webglReady, splineLoaded]);

  function handleSplineLoad() {
    clearTimeout(timeoutRef.current);
    setSplineLoaded(true);
  }

  const canRenderSpline = webglReady && !splineFailed;
  const showPlaceholder = canRenderSpline && !splineLoaded;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
        delayChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: prefersReducedMotion ? 1 : 0,
      y: prefersReducedMotion ? 0 : 22,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.75,
        ease: 'easeOut',
      },
    },
  };

  const fallbackBackdrop = (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[#070708]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 72% 45%, rgba(255, 255, 255, 0.08) 0%, rgba(24, 24, 27, 0.35) 38%, #070708 75%)',
      }}
    />
  );

  return (
    <section
      id="hero"
      aria-label="Studio Hero"
      className="relative min-h-screen w-full overflow-hidden bg-[#070708] bg-architectural-grid flex flex-col justify-center pt-28 pb-24 md:py-0"
    >
      {/* Ambient architectural spotlight matching modern dark UI */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 70% 42%, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 45%, transparent 75%)',
        }}
      />

      {/*
        Spline 3D Motion Graphic Area:
        - Mobile (< 768px): stacked behind text with reduced opacity & pointer-events disabled.
        - Desktop (md+): positioned on the right-side focal region, receiving pointer events only in its own area.
      */}
      <div
        className={`absolute inset-0 md:inset-y-0 md:left-auto md:right-0 md:w-[56%] lg:w-[58%] h-full transition-opacity duration-1000 ${
          isMobile
            ? 'z-0 opacity-35 pointer-events-none'
            : 'z-10 opacity-100 pointer-events-auto'
        }`}
        style={{ contain: 'strict' }}
      >
        <SplinePlaceholder visible={showPlaceholder} />

        {canRenderSpline && (
          <SplineErrorBoundary fallback={fallbackBackdrop}>
            <Suspense fallback={<SplinePlaceholder visible />}>
              <div
                className={`w-full h-full transition-opacity duration-1000 ease-out ${
                  splineLoaded ? 'opacity-100' : 'opacity-0'
                } ${isMobile ? 'pointer-events-none' : 'pointer-events-auto'}`}
              >
                <Spline
                  scene={SPLINE_SCENE_URL}
                  onLoad={handleSplineLoad}
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </Suspense>
          </SplineErrorBoundary>
        )}

        {/* Soft edge masks blending the 3D viewport into the dark blueprint grid */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-[#070708] via-[#070708]/65 to-transparent pointer-events-none z-10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#070708] to-transparent pointer-events-none z-10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070708] to-transparent pointer-events-none z-10"
        />
      </div>

      {/* Foreground Content — never blocks right-side 3D canvas interactions */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pointer-events-none">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl lg:max-w-2xl pointer-events-auto"
        >
          {/* Top Announcement Pill Badge */}
          <motion.div variants={itemVariants} className="mb-7">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-[#141416]/90 border border-white/10 px-3 py-1 text-[11px] text-zinc-300 backdrop-blur-md">
              <span className="rounded-full bg-white text-[#070708] px-2 py-0.5 text-[10px] font-semibold">
                Studio
              </span>
              <span>Real-time 3D spatial architecture</span>
            </span>
          </motion.div>

          {/* Modern Silver-Gradient Sans Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.03em] leading-[1.05] text-silver-gradient mb-6"
          >
            Elevate your living &amp; architectural space
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md mb-9 font-normal"
          >
            Modern interior design studio crafting tactile residences, flagship hospitality, and interactive 3D spatial twins for discerning spaces.
          </motion.p>

          {/* Pill CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#070708] px-6 py-3.5 text-xs sm:text-sm font-medium hover:bg-zinc-200 transition-colors"
            >
              <span>Book Private Consultation</span>
              <span aria-hidden="true" className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#070708]/10 text-[10px]">
                &#8599;
              </span>
            </a>

            <a
              href="#capabilities"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#131316]/85 border border-white/15 text-zinc-200 px-6 py-3.5 text-xs sm:text-sm font-normal hover:bg-white/10 hover:text-white transition-colors"
            >
              <span>Explore Our Craft</span>
              <span aria-hidden="true" className="text-[10px] text-zinc-400">
                &#9654;
              </span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

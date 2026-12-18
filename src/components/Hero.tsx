/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  isIntroActive?: boolean;
}

export default function Hero({ isIntroActive = false }: HeroProps) {
  // Mouse parallax motion values (highly optimized, runs at 120fps)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for fluid, subtle movement
  const springX = useSpring(mouseX, { stiffness: 25, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 25, damping: 30 });

  // Subtle layered depth
  const bgX = useTransform(springX, (x) => x * -10);
  const bgY = useTransform(springY, (y) => y * -10);
  const contentX = useTransform(springX, (x) => x * 4);
  const contentY = useTransform(springY, (y) => y * 4);

  useEffect(() => {
    const handleMouseMoveGlobal = (e: globalThis.MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      // Coordinates normalized between -0.5 and 0.5
      const x = (e.clientX / innerWidth) - 0.5;
      const y = (e.clientY / innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMoveGlobal);
    return () => window.removeEventListener('mousemove', handleMouseMoveGlobal);
  }, [mouseX, mouseY]);

  // Stagger variants for masked headline lines
  const lineContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4,
      }
    }
  };

  const lineVariants = {
    hidden: { y: '105%', opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section
      id="inicio"
      className="hero relative w-full min-h-[100svh] overflow-hidden flex flex-col justify-between bg-black-org"
    >
      {/* Background Hero Image with 12s initial zoom-out & parallax tracking */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none scale-105">
        <motion.div
          style={{ x: bgX, y: bgY }}
          className="w-full h-full relative"
        >
          <motion.div
            initial={{ scale: 1.16 }}
            animate={isIntroActive ? { scale: 1.16 } : { scale: 1 }}
            transition={{
              scale: { duration: 12, ease: [0.16, 1, 0.3, 1] },
            }}
            className="w-full h-full"
          >
            <picture className="contents">
              <source
                type="image/avif"
                srcSet="https://res.cloudinary.com/dxpwgum9x/image/upload/f_avif,q_auto,w_480/v1780778097/ChatGPT_Image_6_de_jun._de_2026_17_34_43_wmi8pb.png 480w, https://res.cloudinary.com/dxpwgum9x/image/upload/f_avif,q_auto,w_640,c_limit/v1780778097/ChatGPT_Image_6_de_jun._de_2026_17_34_43_wmi8pb.png 640w, https://res.cloudinary.com/dxpwgum9x/image/upload/f_avif,q_auto,w_800/v1780778097/ChatGPT_Image_6_de_jun._de_2026_17_34_43_wmi8pb.png 800w, https://res.cloudinary.com/dxpwgum9x/image/upload/f_avif,q_auto,w_1080/v1780778097/ChatGPT_Image_6_de_jun._de_2026_17_34_43_wmi8pb.png 1080w"
                sizes="100vw"
              />
              <source
                type="image/webp"
                srcSet="https://res.cloudinary.com/dxpwgum9x/image/upload/f_webp,q_auto,w_480/v1780778097/ChatGPT_Image_6_de_jun._de_2026_17_34_43_wmi8pb.png 480w, https://res.cloudinary.com/dxpwgum9x/image/upload/f_webp,q_auto,w_800/v1780778097/ChatGPT_Image_6_de_jun._de_2026_17_34_43_wmi8pb.png 800w, https://res.cloudinary.com/dxpwgum9x/image/upload/f_webp,q_auto,w_1200/v1780778097/ChatGPT_Image_6_de_jun._de_2026_17_34_43_wmi8pb.png 1200w"
                sizes="100vw"
              />
              <img
                src="https://res.cloudinary.com/dxpwgum9x/image/upload/f_webp,q_auto,w_800/v1780778097/ChatGPT_Image_6_de_jun._de_2026_17_34_43_wmi8pb.png"
                alt="Espaço Studio Pilates com luz solar"
                width={1070}
                height={2135}
                className="w-full h-full object-cover object-center opacity-[0.58] brightness-[0.72] contrast-[1.08] saturate-[0.92] blur-[0.4px]"
                referrerPolicy="no-referrer"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </motion.div>
        </motion.div>
      </div>

      {/* Cinematic Vignette Layers */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-radial-vignette" style={{
        background: 'radial-gradient(ellipse at center, transparent 15%, rgba(11,11,10,0.4) 65%, rgba(11,11,10,0.95) 100%)'
      }} />
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black-org via-black-org/60 to-black-org/20" />
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-black-org/80 via-transparent to-transparent" />

      {/* Top Margin Spacer */}
      <div className="relative z-20 w-full max-w-none px-6 md:px-12 lg:px-16 pt-32 pb-4 flex-shrink-0" />

      {/* Main Content: beautifully offset with layered parallax */}
      <motion.div
        style={{ x: contentX, y: contentY }}
        className="relative z-20 w-full max-w-none px-6 md:px-12 lg:px-16 my-auto py-12"
      >
        <div className="max-w-4xl flex flex-col items-start relative">
          
          {/* Headline with Masked line-by-line reveal */}
          <motion.h1
            variants={lineContainerVariants}
            initial="hidden"
            animate={isIntroActive ? "hidden" : "visible"}
            className="hero-headline font-display text-display-lg text-white-crm italic font-normal tracking-tight leading-[1.08] select-none"
          >
            <div className="overflow-hidden block py-1.5">
              <motion.span variants={lineVariants} className="block not-italic font-light">
                Viver sem dor
              </motion.span>
            </div>
            <div className="overflow-hidden block py-1.5">
              <motion.span variants={lineVariants} className="block italic font-light">
                e se mover com
              </motion.span>
            </div>
            <div className="overflow-hidden block py-1.5">
              <motion.span
                variants={{
                  hidden: { y: '105%', opacity: 0 },
                  visible: {
                    y: 0,
                    opacity: 1,
                    transition: { duration: 1.3, ease: [0.16, 1, 0.3, 1] }
                  }
                }}
                className="relative inline-block text-accent-a italic font-normal"
              >
                confiança.
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={isIntroActive ? { scaleX: 0 } : { scaleX: 1 }}
                  transition={{ delay: 1.8, duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 bottom-[6px] w-full h-[1.25px] bg-accent-a/60 origin-left"
                />
              </motion.span>
            </div>
          </motion.h1>

          {/* Subtitle labels (staggered entrance) */}
          <motion.div
            initial="hidden"
            animate={isIntroActive ? "hidden" : "visible"}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 1.0,
                }
              }
            }}
            className="font-interface text-xs md:text-sm font-light uppercase tracking-[0.25em] text-white-crm/60 mt-10 flex flex-wrap items-center gap-x-3 gap-y-1.5"
          >
            <motion.span variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>Pilates</motion.span>
            <motion.span variants={{ hidden: { opacity: 0 }, visible: { opacity: 0.4 } }} className="text-accent-a font-normal">·</motion.span>
            <motion.span variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>Fisioterapia</motion.span>
            <motion.span variants={{ hidden: { opacity: 0 }, visible: { opacity: 0.4 } }} className="text-accent-a font-normal">·</motion.span>
            <motion.span variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>Ginástica Rítmica</motion.span>
          </motion.div>

          {/* Luxury CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isIntroActive ? { opacity: 0, y: 25 } : { opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-5 mt-12 w-full"
          >
            <a
              href="#contato"
              className="group inline-flex items-center gap-3 bg-white-crm text-black-org py-4 px-8 font-interface text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#C85E0E] hover:text-white"
            >
              <span className="flex items-center gap-2">
                Agendar avaliação
                <ArrowRight size={13} className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </span>
            </a>

            <a
              href="#sobre"
              className="inline-flex items-center gap-3 border border-white-crm/30 text-white-crm py-4 px-8 font-interface text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white-crm/10 hover:border-white-crm"
            >
              Conheça o estúdio
            </a>
          </motion.div>

        </div>
      </motion.div>

      {/* Minimal Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20 pointer-events-none">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 2, duration: 1 }}
          className="text-[0.6rem] tracking-[0.3em] uppercase text-white-crm font-light"
        >
          Scroll
        </motion.span>
        <div className="w-[1px] h-12 bg-white-crm/10 relative overflow-hidden">
          <motion.div
            animate={{
              y: ['-100%', '100%']
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute top-0 left-0 w-full h-1/2 bg-accent-a"
          />
        </div>
      </div>
    </section>
  );
}

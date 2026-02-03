import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Droplets, Wind, Leaf, Recycle } from "lucide-react";
import sustainableStock from '@assets/stock_images/modern_sustainable_i_1715b137.jpg';

export default function Sustainability() {
  const narrativeOffsetPx = 192; // requested left shift
  const ambientDots = [
    { top: 120, left: 44, size: 6, delay: 0.0 },
    { top: 220, left: 120, size: 4, delay: 0.3 },
    { top: 320, left: 70, size: 5, delay: 0.6 },
    { top: 440, left: 140, size: 3, delay: 0.2 },
    { top: 560, left: 56, size: 4, delay: 0.8 },
    { top: 680, left: 132, size: 5, delay: 0.4 },
  ];

  const narrativeBoxRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: narrativeBoxRef,
    // Progresses as the narrative box moves through the viewport.
    offset: ["start end", "end start"],
  });
  const dotTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const features = [
    {
      icon: Droplets,
      title: "Closed-Loop Water Systems",
      desc: "Up to 90% water reuse efficiency through controlled recycling and filtration."
    },
    {
      icon: ShieldCheck,
      title: "Controlled Production",
      desc: "Crushing and screening operate in sealed environments to contain noise, dust, and drift."
    },
    {
      icon: Wind,
      title: "Air Quality Containment",
      desc: "Mist cannons and high-efficiency bag filters reduce airborne particulates beyond site boundaries."
    },
    {
      icon: Recycle,
      title: "Value from What Exists",
      desc: "Slurry and fines are converted into saleable products—designed for zero waste."
    },
    {
      icon: Leaf,
      title: "Buffer Landscapes",
      desc: "Dedicated green belt zones help stabilize local ecology and reduce industrial edge effects."
    }
  ];

  // Narrative copy is intentionally grouped into fewer paragraphs to avoid excessive
  // vertical whitespace in the two-column layout (no UI/layout changes).
  const narrativeLeft = [
    "As India expands, its cities rise higher, its infrastructure stretches wider, and its built environment evolves at an unprecedented pace. Homes, schools, hospitals, offices, and institutions are created to sustain this momentum. All of it rests on materials that are rarely questioned.",
    "For decades, development relied on what was available — not because it was ideal, but because it was necessary. Construction demanded scale, and scale demanded sourcing that reached deep into the land. The cost of this approach was not always immediate. It travelled slowly, dispersing beyond its origin, touching systems far removed from the construction site itself.",
    "This became part of the background of growth. Familiar. Unexamined. Accepted. Some impacts are not loud — they are pervasive.",
    "Material extraction does not occur in isolation. It takes place within landscapes that often serve more than one purpose. These landscapes feed cities, but they also sustain agriculture, water systems, and communities. When disruption occurs at this depth, its effects do not remain contained. They move outward — carried by air, settling gently, accumulating quietly.",
    "Over time, these interactions blend into daily life. They do not announce themselves. They simply persist. For a long time, this felt unavoidable.",
    "Development was never the issue. The absence of alternatives was. India’s growth could not slow down. Infrastructure had to be built. Materials had to come from somewhere.",
    "The question was not whether construction should happen — but whether it could happen differently. Until recently, there was no practical answer that could meet scale, consistency, and responsibility at the same time. That is no longer the case."
  ];

  const narrativeRight = [
    "Change does not begin with restraint. It begins with redesign. By rethinking how construction materials are sourced and produced — by working with what already exists rather than extending further into sensitive landscapes — it becomes possible to support growth without compounding damage.",
    "This shift does not rely on reduction or sacrifice. It relies on precision, control, and engineering discipline. The outcome is subtle. The implications are not.",
    "Environmental impact is cumulative by nature. What enters shared systems continues to move through them — through air that circulates freely, through land that supports more than buildings. When materials are produced with greater control and fewer disturbances, this movement begins to slow. Not abruptly. But decisively.",
    "Growth continues. Its footprint simply stops expanding outward. This is not a pause in progress. It is a refinement of it.",
    "India does not need to choose between development and responsibility. It needs systems that allow both to exist together — quietly, consistently, and at scale.",
    "Some of the most important changes happen beneath the surface. They reshape everything built above it. BlackDiamond Granites is building that foundation."
  ];

  return (
    <section className="py-24 bg-card/30 border-y border-white/5 relative overflow-x-clip">
      {/* Left-side ambient graphics to avoid hollow space on wide screens (absolute overlay; no layout impact) */}
      <div aria-hidden className="hidden lg:block absolute inset-y-0 left-0 w-[34%] pointer-events-none">
        <div className="absolute inset-0 bg-linear-to-r from-white/[0.06] via-white/[0.015] to-transparent" />

        {/* Large watermark typography */}
        <motion.div
          className="absolute left-10 top-28 text-[56px] leading-none font-heading font-black tracking-tighter text-white/[0.05] select-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-30%" }}
        >
          BUILD
          <br />
          DIFFERENTLY
        </motion.div>

        {/* Vertical rail + moving dot tied to narrative scroll progress */}
        <div className="absolute left-16 top-20 bottom-20 w-px bg-white/15" />
        <div className="absolute left-16 top-20 bottom-20 w-px">
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-accent/80 shadow-[0_0_18px_hsl(var(--color-accent))]"
            style={{ top: dotTop }}
          />
        </div>

        {/* Floating particles */}
        {ambientDots.map((d, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/[0.08]"
            style={{ top: d.top, left: d.left, width: d.size, height: d.size }}
            animate={{ y: [0, 18, 0], opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: d.delay }}
          />
        ))}

        {/* Soft drifting glows */}
        <motion.div
          className="absolute -left-10 top-24 w-72 h-72 rounded-full bg-accent/10 blur-3xl"
          animate={{ y: [0, 40, 0], opacity: [0.18, 0.28, 0.18] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-10 bottom-24 w-64 h-64 rounded-full bg-secondary/10 blur-3xl"
          animate={{ y: [0, -30, 0], opacity: [0.12, 0.22, 0.12] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3 sticky top-24">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              India is <br/>
              <span className="text-tertiary">growing faster than ever</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              The way it grows matters now more than at any time before. As India expands, its cities rise higher, its infrastructure stretches wider, and its built environment evolves at an unprecedented pace.
            </p>
            <div className="rounded-xl overflow-hidden mb-8 border border-white/10 shadow-2xl">
              <img src={sustainableStock} alt="Sustainable Industrial Facility" className="w-full h-48 object-cover grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
            <div className="inline-block px-4 py-2 border border-accent/20 rounded-full bg-accent/5 text-accent text-sm font-medium">
              Growth, redesigned — quietly and at scale
            </div>
          </div>

          <div className="lg:w-2/3 grid md:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <div 
                key={i} 
                className="p-8 bg-background border border-white/5 hover:border-accent/30 transition-colors duration-300 rounded-lg group"
              >
                <feature.icon className="w-10 h-10 text-secondary mb-6 group-hover:text-tertiary transition-colors" />
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}

            {/* Content Enrichment */}
            <div
              ref={narrativeBoxRef}
              className="relative md:col-span-2 mt-8 p-10 bg-white/[0.02] border border-white/5 rounded-2xl space-y-10 w-screen max-w-none left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]"
              // Keep the card shifted left, but increase right padding so the right
              // column copy never runs off-screen.
              style={{
                transform: `translateX(-${narrativeOffsetPx}px)`,
                paddingRight: `calc(2.5rem + ${narrativeOffsetPx}px)`,
              }}
            >
              <div className="space-y-6">
                <h4 className="text-2xl font-heading font-bold text-white uppercase tracking-tight">Why the way we build now matters</h4>
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <h5 className="text-tertiary font-bold uppercase tracking-wider text-xs">What sits beneath growth</h5>
                    {narrativeLeft.map((t, idx) => (
                      <p key={idx} className="text-sm text-muted-foreground leading-relaxed">
                        {t}
                      </p>
                    ))}
                  </div>
                  <div className="space-y-4">
                    <h5 className="text-tertiary font-bold uppercase tracking-wider text-xs">A practical alternative at scale</h5>
                    {narrativeRight.map((t, idx) => (
                      <p key={idx} className="text-sm text-muted-foreground leading-relaxed">
                        {t}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-8 pt-10 border-t border-white/5">
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-tertiary/10 flex items-center justify-center text-tertiary">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h6 className="text-white font-bold text-xs uppercase">Precision</h6>
                  <p className="text-[11px] text-muted-foreground">Engineered process controls that keep material movement measurable and contained.</p>
                </div>
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-tertiary/10 flex items-center justify-center text-tertiary">
                    <Wind className="w-5 h-5" />
                  </div>
                  <h6 className="text-white font-bold text-xs uppercase">Control</h6>
                  <p className="text-[11px] text-muted-foreground">Dust and fine particles are suppressed at source—before they disperse into shared air.</p>
                </div>
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-tertiary/10 flex items-center justify-center text-tertiary">
                    <Droplets className="w-5 h-5" />
                  </div>
                  <h6 className="text-white font-bold text-xs uppercase">Continuity</h6>
                  <p className="text-[11px] text-muted-foreground">Closed-loop water handling reduces disturbances to the landscapes around the site.</p>
                </div>
              </div>

              <div className="bg-tertiary/5 p-6 rounded-xl border border-tertiary/20">
                <p className="text-sm font-bold text-tertiary uppercase tracking-[0.2em] text-center">
                  Operational Mandate: Growth continues — the footprint stops expanding outward.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

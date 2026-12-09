import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowDown, ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const SPRING_REVEAL = {
  type: "spring" as const,
  stiffness: 90,
  damping: 20,
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Parallax on background orbs
  const orbY1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const orbY3 = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[min(900px,100svh)] flex items-center px-5 sm:px-8 lg:px-10 pt-28 sm:pt-32 pb-20 overflow-hidden section-offset noise-overlay"
      aria-label="Hero"
    >
      {/* Soft ambient background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <motion.div style={{ y: orbY1 }} className="absolute -top-20 left-[8%] w-[420px] h-[420px] rounded-full bg-primary/10 blur-[90px]" />
        <motion.div style={{ y: orbY2 }} className="absolute bottom-0 right-[8%] w-[440px] h-[440px] rounded-full bg-accent/10 blur-[100px]" />
        <motion.div style={{ y: orbY3 }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full bg-primary/5 blur-[110px]" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] items-center gap-10 lg:gap-5">
        {/* Intro */}
        <div className="relative z-20 order-2 lg:order-1 text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_REVEAL, delay: 0.12 }}
            className="mb-7 flex justify-center lg:justify-start"
          >
            <Badge
              variant="outline"
              className="px-4 py-2 text-xs sm:text-sm font-mono border-primary/40 text-primary bg-background/90 dark:bg-card/90 shadow-lg shadow-primary/5 backdrop-blur-xl gap-2 whitespace-nowrap"
              data-ocid="hero.status.badge"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0 shadow-[0_0_7px_oklch(0.8_0.3_145)]" />
              Available for opportunities
            </Badge>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_REVEAL, delay: 0.18 }}
            className="font-mono text-xs sm:text-sm tracking-[0.24em] uppercase text-muted-foreground mb-3"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_REVEAL, delay: 0.24 }}
            className="font-display font-bold heading-tight mb-5"
            style={{ fontSize: "clamp(3.4rem, 8vw, 6.8rem)", lineHeight: 0.98 }}
          >
            <span className="text-foreground block">Ankit</span>
            <span className="gradient-accent-text block">Kushwaha<span className="text-primary">.</span></span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_REVEAL, delay: 0.32 }}
            className="font-display text-lg sm:text-xl md:text-2xl font-medium text-foreground/90 tracking-tight mb-4"
          >
            Frontend Engineer <span className="text-primary">&</span> UI Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_REVEAL, delay: 0.4 }}
            className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base text-muted-foreground mb-8 leading-relaxed"
          >
            I build thoughtful, responsive web and mobile experiences with React, Next.js and React Native — combining clean interfaces with performance-driven code.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_REVEAL, delay: 0.48 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-8"
          >
            <MagneticButton onClick={() => scrollTo("projects")} variant="primary" ocid="hero.view_projects.primary_button">
              <ExternalLink className="mr-2 h-4 w-4" /> View Projects
            </MagneticButton>
            <MagneticButton onClick={() => scrollTo("contact")} variant="outline" ocid="hero.contact_me.secondary_button">
              <Mail className="mr-2 h-4 w-4" /> Contact Me
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_REVEAL, delay: 0.56 }}
            className="flex items-center justify-center lg:justify-start gap-3"
          >
            {[
              { href: "https://github.com/ankitkushwaha", Icon: Github, label: "GitHub", ocid: "hero.github.link" },
              { href: "https://www.linkedin.com/in/anky-kushwaha/", Icon: Linkedin, label: "LinkedIn", ocid: "hero.linkedin.link" },
              { href: "mailto:02.ankit.kushwaha@gmail.com", Icon: Mail, label: "Email", ocid: "hero.email.link" },
            ].map(({ href, Icon, label, ocid }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                data-ocid={ocid}
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.94 }}
                className="w-10 h-10 rounded-full border border-border/70 bg-card/65 backdrop-blur-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-premium"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, x: 36, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ ...SPRING_REVEAL, delay: 0.22 }}
          className="relative order-1 lg:order-2 w-full max-w-[430px] sm:max-w-[500px] lg:max-w-none mx-auto lg:ml-auto"
        >
          <div className="absolute inset-[8%] rounded-full bg-primary/20 blur-[70px]" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-[390px] sm:max-w-[440px] lg:max-w-[490px] aspect-[0.92/1] overflow-hidden">
            <div className="absolute inset-0 rounded-[48%_48%_8%_8%] border border-primary/20 bg-gradient-to-b from-primary/10 to-transparent" />
            <img
              src="/assets/images/WhatsApp Image 2026-12-09 at 4.17.13 PM.png"
              alt="Portrait of Ankit Kushwaha"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-[center_28%] grayscale-[18%] contrast-[1.04] drop-shadow-2xl [mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background via-background/25 to-transparent" />
          </div>
          <div className="absolute right-1 sm:right-4 top-[18%] hidden sm:flex flex-col items-center gap-3 text-muted-foreground" aria-hidden="true">
            <span className="h-14 w-px bg-gradient-to-b from-transparent via-primary to-transparent" />
            <span className="text-[10px] font-mono tracking-[0.25em] [writing-mode:vertical-rl]">BUILD · CREATE · IMPROVE</span>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        onClick={() => scrollTo("about")}
        className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth group"
        aria-label="Scroll to about section"
        data-ocid="hero.scroll_indicator.button"
      >
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase opacity-70 group-hover:opacity-100">Scroll to explore</span>
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}>
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.button>
    </section>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant: "primary" | "outline";
  ocid: string;
}

function MagneticButton({
  children,
  onClick,
  variant,
  ocid,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = ref.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  };

  if (variant === "primary") {
    return (
      <Button
        ref={ref}
        size="lg"
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="px-8 h-13 font-semibold font-display bg-primary text-primary-foreground hover:bg-primary/90 shadow-elevated glow-primary-hover transition-premium shimmer tracking-tight"
        style={{
          transition:
            "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease, background-color 0.2s ease",
        }}
        data-ocid={ocid}
      >
        {children}
      </Button>
    );
  }

  return (
    <Button
      ref={ref}
      variant="outline"
      size="lg"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="px-8 h-13 font-semibold font-display border-border/50 hover:border-primary/50 hover:bg-primary/6 transition-premium tracking-tight"
      style={{
        transition:
          "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.2s ease, background-color 0.2s ease",
      }}
      data-ocid={ocid}
    >
      {children}
    </Button>
  );
}

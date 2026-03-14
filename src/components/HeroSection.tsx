import { motion } from "framer-motion";

const ease = [0.2, 0.8, 0.2, 1] as const;

export const HeroSection = () => (
  <section className="relative min-h-svh flex flex-col justify-center px-6 py-24 overflow-hidden bg-grid">
    {/* Ambient Glow */}
    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease }}
      className="max-w-5xl mx-auto z-10"
    >
      <span className="text-primary font-body tracking-[0.2em] uppercase text-sm mb-4 block font-medium">
        Praha • Profesionální Servis
      </span>
      <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tighter mb-8 text-balance">
        FRP CZ —{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400 glow-primary">
          Odblokování
        </span>
        <br />
        Android zařízení v&nbsp;Praze
      </h1>
      <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-12 text-pretty leading-relaxed">
        Specializujeme se na odblokování Android telefonů, FRP unlock po factory resetu,
        obnovu hesel Windows, instalaci operačních systémů a diagnostiku zařízení.
      </p>
      <div className="flex flex-wrap gap-4">
        <a
          href="#kontakt"
          className="px-8 py-4 bg-primary text-primary-foreground font-display font-bold rounded-full hover:brightness-110 active:scale-[0.98] transition-all duration-300"
        >
          Kontaktovat servis
        </a>
        <a
          href="#cenik"
          className="px-8 py-4 border border-border text-foreground font-display font-bold rounded-full hover:bg-secondary active:scale-[0.98] transition-all duration-300"
        >
          Zjistit cenu
        </a>
      </div>
    </motion.div>
  </section>
);

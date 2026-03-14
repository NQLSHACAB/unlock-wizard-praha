import { motion } from "framer-motion";
import { ShieldOff, Smartphone, KeyRound, Monitor, Database, Search } from "lucide-react";

const services = [
  {
    icon: ShieldOff,
    title: "FRP Unlock Android",
    desc: "Odstranění FRP zámku po factory resetu a obnovení přístupu k zařízení.",
  },
  {
    icon: Smartphone,
    title: "Odblokování mobilních telefonů",
    desc: "Řešení problémů se zámkem zařízení nebo přístupem k systému telefonu.",
  },
  {
    icon: KeyRound,
    title: "Obnova hesla Windows",
    desc: "Pomoc s obnovením přístupu k počítači s operačním systémem Windows.",
  },
  {
    icon: Monitor,
    title: "Instalace operačního systému",
    desc: "Instalace nebo přeinstalace Android a Windows pro stabilní a rychlý chod zařízení.",
  },
  {
    icon: Database,
    title: "Záchrana a záloha dat",
    desc: "Obnova nebo zabezpečení důležitých dat z mobilních telefonů a počítačů.",
  },
  {
    icon: Search,
    title: "Diagnostika zařízení",
    desc: "Analýza problémů se systémem, výkonem nebo přístupem k zařízení.",
  },
];

const ease = [0.2, 0.8, 0.2, 1] as const;

export const ServicesSection = () => (
  <section id="sluzby" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
        className="mb-16"
      >
        <span className="text-primary font-body tracking-[0.2em] uppercase text-sm mb-3 block font-medium">
          Služby
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
          Co pro vás můžeme udělat
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease }}
            className="group p-6 rounded-2xl bg-secondary border border-border hover:border-primary/50 transition-all duration-300"
          >
            <s.icon className="w-8 h-8 text-primary mb-4 group-hover:drop-shadow-[0_0_8px_hsl(217_91%_60%/0.5)] transition-all duration-300" />
            <h3 className="font-display text-lg font-bold mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

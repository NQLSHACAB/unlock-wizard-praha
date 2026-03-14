import { motion } from "framer-motion";
import { Zap, Cpu, Wrench, UserCheck } from "lucide-react";

const reasons = [
  { icon: Zap, title: "Rychlý servis", desc: "Většina zásahů do 60 minut." },
  { icon: Cpu, title: "Zkušenosti s Android", desc: "Roky praxe s různými značkami a verzemi." },
  { icon: Wrench, title: "Moderní nástroje", desc: "Profesionální diagnostické vybavení." },
  { icon: UserCheck, title: "Profesionální přístup", desc: "Férové ceny a transparentní komunikace." },
];

const ease = [0.2, 0.8, 0.2, 1] as const;

export const WhyUsSection = () => (
  <section className="py-24 px-6 bg-secondary/30">
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
        className="mb-16"
      >
        <span className="text-primary font-body tracking-[0.2em] uppercase text-sm mb-3 block font-medium">
          Výhody
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
          Proč si vybrat FRP CZ
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease }}
            className="flex flex-col items-start"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <r.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display text-lg font-bold mb-1">{r.title}</h3>
            <p className="text-muted-foreground text-sm">{r.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

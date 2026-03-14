import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Kontakt", desc: "Kontaktujete nás a popíšete problém se zařízením." },
  { num: "02", title: "Diagnostika", desc: "Provedeme rychlou analýzu problému a navrhneme řešení." },
  { num: "03", title: "Servis", desc: "Provedeme potřebné servisní kroky nebo odblokování zařízení." },
  { num: "04", title: "Hotovo", desc: "Zařízení je připraveno k dalšímu používání." },
];

const ease = [0.2, 0.8, 0.2, 1] as const;

export const ProcessSection = () => (
  <section className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
        className="mb-16"
      >
        <span className="text-primary font-body tracking-[0.2em] uppercase text-sm mb-3 block font-medium">
          Postup
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
          Jak služba funguje
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease }}
            className="relative"
          >
            <span className="font-display text-5xl font-bold text-primary/15 block mb-2">
              {step.num}
            </span>
            <h3 className="font-display text-xl font-bold mb-2">{step.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

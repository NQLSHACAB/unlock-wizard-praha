import { motion } from "framer-motion";

const prices = [
  { service: "FRP Unlock", price: "od 500 Kč", desc: "Odstranění FRP zámku po factory resetu" },
  { service: "Odblokování telefonu", price: "od 600 Kč", desc: "Řešení zámku zařízení nebo systému" },
  { service: "Obnova hesla Windows", price: "od 400 Kč", desc: "Obnovení přístupu k počítači" },
  { service: "Instalace Windows", price: "500 Kč", desc: "Čistá instalace operačního systému" },
];

const ease = [0.2, 0.8, 0.2, 1] as const;

export const PricingSection = () => (
  <section id="cenik" className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
        className="mb-16"
      >
        <span className="text-primary font-body tracking-[0.2em] uppercase text-sm mb-3 block font-medium">
          Ceník
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
          Transparentní ceny
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
        className="rounded-2xl border border-border overflow-hidden"
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="text-left px-6 py-4 font-display font-bold text-sm uppercase tracking-wider">Služba</th>
              <th className="text-right px-6 py-4 font-display font-bold text-sm uppercase tracking-wider">Cena</th>
            </tr>
          </thead>
          <tbody className="font-body">
            {prices.map((p, i) => (
              <tr
                key={p.service}
                className={`border-b border-border last:border-0 hover:bg-secondary/30 transition-colors duration-200 ${
                  i % 2 === 0 ? "" : "bg-secondary/10"
                }`}
              >
                <td className="px-6 py-5">
                  <span className="font-display font-bold block">{p.service}</span>
                  <span className="text-muted-foreground text-sm">{p.desc}</span>
                </td>
                <td className="px-6 py-5 text-right">
                  <span className="font-display font-bold text-primary tabular-nums text-lg">
                    {p.price}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  </section>
);

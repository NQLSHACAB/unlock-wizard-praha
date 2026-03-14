import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Jak dlouho trvá odblokování telefonu?",
    a: "Standardní odblokování Android zařízení trvá 30–90 minut v závislosti na verzi zabezpečení a konkrétním modelu telefonu.",
  },
  {
    q: "Jaké typy zařízení lze servisovat?",
    a: "Podporujeme většinu značek Android telefonů včetně Samsung, Xiaomi, Google Pixel, Huawei a dalších. Rovněž servisujeme počítače s Windows.",
  },
  {
    q: "Jak probíhá servis zařízení?",
    a: "Kontaktujete nás s popisem problému, provedeme rychlou diagnostiku zdarma, navrhneme řešení a po odsouhlasení provedeme servisní zásah.",
  },
  {
    q: "Je diagnostika zdarma?",
    a: "Ano, úvodní diagnostika problému je vždy zdarma. Platíte pouze za samotný servisní zásah po odsouhlasení ceny.",
  },
  {
    q: "Lze odblokovat jakýkoliv telefon?",
    a: "Podporujeme většinu Android zařízení. Úspěšnost diagnostikujeme zdarma – kontaktujte nás s modelem vašeho zařízení.",
  },
];

const ease = [0.2, 0.8, 0.2, 1] as const;

export const FAQSection = () => (
  <section className="py-24 px-6 bg-secondary/30">
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
        className="mb-16"
      >
        <span className="text-primary font-body tracking-[0.2em] uppercase text-sm mb-3 block font-medium">
          FAQ
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
          Často kladené dotazy
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
      >
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="border border-border rounded-xl px-6 data-[state=open]:border-primary/30 transition-colors duration-300"
            >
              <AccordionTrigger className="font-display font-bold text-left hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

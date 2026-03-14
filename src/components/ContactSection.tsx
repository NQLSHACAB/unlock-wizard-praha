import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const ease = [0.2, 0.8, 0.2, 1] as const;

export const ContactSection = () => {
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const device = formData.get("device") as string;
    const message = formData.get("message") as string;

    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: { name, email, device, message },
      });

      if (error) throw error;

      toast.success("Zpráva odeslána! Ozveme se vám co nejdříve.");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error("Error sending message:", err);
      toast.error("Nepodařilo se odeslat zprávu. Zkuste to prosím znovu.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="kontakt" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="mb-16"
        >
          <span className="text-primary font-body tracking-[0.2em] uppercase text-sm mb-3 block font-medium">
            Kontakt
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
            Napište nám
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="md:col-span-2 flex flex-col gap-6"
          >
            <div>
              <h3 className="font-display font-bold text-lg mb-1">FRP CZ</h3>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 text-primary" />
                Praha, Česká republika
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              FRP CZ poskytuje profesionální servis mobilních telefonů a počítačů v Praze. 
              Specializujeme se na odblokování Android zařízení, FRP unlock po factory resetu, 
              odblokování telefonů a obnovu zapomenutých hesel na počítačích s Windows.
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="md:col-span-3 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                required
                placeholder="Jméno"
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors duration-300 font-body text-sm"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="E-mail"
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors duration-300 font-body text-sm"
              />
            </div>
            <input
              type="text"
              name="device"
              placeholder="Model zařízení (volitelné)"
              className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors duration-300 font-body text-sm"
            />
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Popište váš problém..."
              className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors duration-300 font-body text-sm resize-none"
            />
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-display font-bold rounded-full hover:brightness-110 active:scale-[0.98] transition-all duration-300 disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {sending ? "Odesílání..." : "Odeslat zprávu"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

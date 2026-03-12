import { useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";

const easing = [0.25, 0.1, 0.25, 1] as const;

export default function Contact() {
  const { language } = useI18n();
  const isHi = language === "hi";
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <PageLayout>
      <section className="bg-primary py-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easing }}
            className="font-display text-4xl font-semibold tracking-tight text-primary-foreground sm:text-5xl"
            style={{ letterSpacing: "-0.03em" }}
          >
            {isHi ? "संपर्क करें" : "Get in Touch"}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing }}
            className="mt-6 text-pretty font-body text-lg text-primary-foreground/70"
          >
            {isHi
              ? "हमसे संपर्क करें और जानें कि हम आपके कृषि व्यवसाय को कैसे बदल सकते हैं।"
              : "Reach out to learn how we can transform your agricultural business with precision inputs and digital solutions."}
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-5">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              {isHi ? "संपर्क जानकारी" : "Contact Information"}
            </h2>
            <p className="mt-3 text-pretty font-body text-sm text-muted-foreground leading-relaxed">
              {isHi
                ? "हमारी टीम 24 घंटे के भीतर जवाब देती है।"
                : "Our team responds within 24 hours. We'd love to hear from you."}
            </p>

            <div className="mt-8 flex flex-col gap-5">
              {[
                { icon: Mail, label: "info@falconebiz.com" },
                { icon: Phone, label: "+91 98765 43210" },
                { icon: MapPin, label: "Sector 17, Chandigarh 160017, India" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-body text-sm text-foreground">{label}</span>
                </div>
              ))}
            </div>

            {/* Map Embed Placeholder */}
            <div className="mt-8 overflow-hidden rounded-2xl bg-accent/50">
              <div className="flex h-48 items-center justify-center">
                <div className="text-center">
                  <MapPin className="mx-auto mb-2 h-8 w-8 text-primary/40" />
                  <p className="font-body text-xs text-muted-foreground">Chandigarh, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: easing }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="rounded-2xl bg-surface p-8 shadow-sm">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-body text-xs font-medium text-foreground">
                    {isHi ? "नाम" : "Name"}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-lg bg-accent/50 px-4 py-2.5 font-body text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-primary/20"
                    placeholder={isHi ? "आपका नाम" : "Your name"}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-body text-xs font-medium text-foreground">
                    {isHi ? "ईमेल" : "Email"}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-lg bg-accent/50 px-4 py-2.5 font-body text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-primary/20"
                    placeholder={isHi ? "आपका ईमेल" : "you@example.com"}
                  />
                </div>
              </div>
              <div className="mt-5">
                <label className="mb-1.5 block font-body text-xs font-medium text-foreground">
                  {isHi ? "विषय" : "Subject"}
                </label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-lg bg-accent/50 px-4 py-2.5 font-body text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-primary/20"
                  placeholder={isHi ? "विषय" : "How can we help?"}
                />
              </div>
              <div className="mt-5">
                <label className="mb-1.5 block font-body text-xs font-medium text-foreground">
                  {isHi ? "संदेश" : "Message"}
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-lg bg-accent/50 px-4 py-2.5 font-body text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-primary/20"
                  placeholder={isHi ? "आपका संदेश..." : "Tell us about your needs..."}
                />
              </div>

              <button
                type="submit"
                className="mt-6 flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-body text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {submitted ? (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    {isHi ? "भेजा गया!" : "Sent!"}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    {isHi ? "संदेश भेजें" : "Send Message"}
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}

import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle, Phone, Clock3, Instagram, Linkedin, Sparkles, ShieldCheck } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import { useI18n } from "@/lib/i18n";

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
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-teal-50/40 to-white px-6 py-16 md:py-20">
        <div className="pointer-events-none absolute inset-0 -z-0">
          <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-teal-200/30 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-emerald-200 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">
            {isHi ? "सहायता केंद्र" : "Support Center"}
          </span>

          <h1 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl md:text-5xl">
            {isHi ? "संपर्क करें" : "Contact Us"}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            {isHi
              ? "आधिकारिक जानकारी, डिस्ट्रीब्यूटर सपोर्ट और उत्पाद मार्गदर्शन के लिए संपर्क करें।"
              : "Reach out for official information, distributor support, and product guidance."}
          </p>

          <div className="mx-auto mt-7 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-emerald-100 bg-white/85 px-4 py-3 shadow-sm backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">{isHi ? "प्रतिक्रिया" : "Response"}</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{isHi ? "24 घंटे के भीतर" : "Within 24 hours"}</p>
            </div>
            <div className="rounded-xl border border-emerald-100 bg-white/85 px-4 py-3 shadow-sm backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">{isHi ? "उपलब्धता" : "Availability"}</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{isHi ? "सोम - शनि" : "Mon - Sat"}</p>
            </div>
            <div className="rounded-xl border border-emerald-100 bg-white/85 px-4 py-3 shadow-sm backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">{isHi ? "समर्थन" : "Support"}</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{isHi ? "कृषि + तकनीकी" : "Agri + Technical"}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7fcfb] px-6 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            <aside className="space-y-5 lg:sticky lg:top-36 lg:self-start">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.06)] md:p-7">
                <h2 className="text-2xl font-semibold text-slate-900">
                  {isHi ? "संपर्क जानकारी" : "Contact Information"}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  {isHi
                    ? "हमारी टीम सामान्यतः 24 घंटों में जवाब देती है।"
                    : "Our team usually responds within 24 hours."}
                </p>

                <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  <a
                    href="mailto:bioswarn07agri@gmail.com"
                    className="inline-flex items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
                  >
                    <Mail className="mr-1.5 h-3.5 w-3.5" />
                    {isHi ? "ईमेल करें" : "Email Us"}
                  </a>
                  <a
                    href="tel:8580786086"
                    className="inline-flex items-center justify-center rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100"
                  >
                    <Phone className="mr-1.5 h-3.5 w-3.5" />
                    {isHi ? "अभी कॉल करें" : "Call Now"}
                  </a>
                </div>

                <div className="mt-6 space-y-3.5">
                  {[
                    {
                      icon: Mail,
                      label: isHi ? "ईमेल" : "Email",
                      value: "bioswarn07agri@gmail.com",
                    },
                    {
                      icon: Phone,
                      label: isHi ? "फोन" : "Phone",
                      value: "85807-86086",
                    },
                    {
                      icon: Clock3,
                      label: isHi ? "कार्य समय" : "Working Hours",
                      value: isHi ? "सोम - शनि, सुबह 9:00 - शाम 6:00" : "Mon - Sat, 9:00 AM - 6:00 PM",
                    },
                    {
                      icon: MapPin,
                      label: isHi ? "पता" : "Address",
                      value: "P.O Bhagotla, Tehsil – Palampur, District – Kangra, Himachal Pradesh, Pin - 176059",
                    },
                  ].map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 transition-all hover:border-emerald-200 hover:bg-emerald-50/40"
                    >
                      <div className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm transition-colors group-hover:text-emerald-700">
                        <Icon className="h-4 w-4" />
                      </div>
                      <p className="text-sm text-slate-700">
                        <span className="font-medium text-slate-900">{label}: </span>
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 space-y-3">
                  <a
                    href="https://www.instagram.com/bioswarn.organics"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 transition-all hover:border-emerald-200 hover:bg-emerald-50/30"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                      <Instagram className="h-4 w-4" />
                    </span>
                    <span><strong className="text-slate-900">Instagram:</strong> @bioswarn.organics</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/bioswarnllp885191323/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 transition-all hover:border-emerald-200 hover:bg-emerald-50/30"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <span><strong className="text-slate-900">LinkedIn:</strong> bioswarnllp885191323</span>
                  </a>
                </div>

                <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <iframe
                    title="Bio Swarn Location"
                    className="h-[250px] w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://maps.google.com/maps?q=Palampur%2C%20Himachal%20Pradesh%20176059&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  />
                </div>
              </div>
            </aside>

            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.07)] md:p-8"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  {isHi ? "तेज़ प्रतिक्रिया" : "Quick Response"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {isHi ? "सुरक्षित विवरण" : "Secure Details"}
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-semibold text-slate-900 md:text-3xl">
                {isHi ? "हमें संदेश भेजें" : "Send us a Message"}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {isHi
                  ? "अपनी आवश्यकता बताएं, हमारी टीम शीघ्र ही संपर्क करेगी।"
                  : "Tell us your requirements and our team will get back to you shortly."}
              </p>

              {submitted && (
                <div className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm text-emerald-800">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    {isHi
                      ? "आपका संदेश सफलतापूर्वक भेज दिया गया है। हमारी टीम जल्द संपर्क करेगी।"
                      : "Your message has been sent successfully. Our team will contact you soon."}
                  </span>
                </div>
              )}

              <div className="mt-4 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">
                    {isHi ? "नाम" : "Name"}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none ring-0 transition-all placeholder:text-slate-400 focus:border-emerald-400 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.12)]"
                    placeholder={isHi ? "आपका नाम" : "Your name"}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">
                    {isHi ? "ईमेल" : "Email"}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none ring-0 transition-all placeholder:text-slate-400 focus:border-emerald-400 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.12)]"
                    placeholder={isHi ? "you@example.com" : "you@example.com"}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  {isHi ? "विषय" : "Subject"}
                </label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none ring-0 transition-all placeholder:text-slate-400 focus:border-emerald-400 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.12)]"
                  placeholder={isHi ? "हम आपकी कैसे मदद कर सकते हैं?" : "How can we help?"}
                />
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  {isHi ? "संदेश" : "Message"}
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none ring-0 transition-all placeholder:text-slate-400 focus:border-emerald-400 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.12)]"
                  placeholder={isHi ? "अपनी जरूरतें लिखें..." : "Tell us about your needs..."}
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-700 to-teal-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-emerald-800 hover:to-teal-800"
              >
                <Send className="h-4 w-4" />
                {isHi ? "संदेश भेजें" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

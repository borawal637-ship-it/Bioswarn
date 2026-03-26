import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import bioswarnLogoNew from "@/assets/bioswarn-logo-new.png";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-border bg-[#0f2f2a] px-6 py-10 text-[#dbeee9]">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 rounded-md bg-white px-2.5 py-1">
              <img src={bioswarnLogoNew} alt="Bio Swarn" className="h-16 w-16 object-cover object-center" />
              <div className="leading-tight">
                <p
                  className="text-2xl font-semibold text-[#2f9e44]"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  Bio Swarn
                </p>
                <p className="text-xs text-[#5c5a8e]">Brings nature to life</p>
              </div>
            </Link>
            <p className="mt-3 text-pretty font-body text-xs leading-relaxed text-[#bdd9d2]">
              {t.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#8eb6ad]">
              {t.footer.quickLinks}
            </h4>
            <div className="mt-3 flex flex-col gap-1.5">
              <Link to="/" className="font-body text-xs text-[#dbeee9]">{t.nav.home}</Link>
              <Link to="/about" className="font-body text-xs text-[#dbeee9]">{t.nav.about}</Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#8eb6ad]">
              {t.footer.services}
            </h4>
            <div className="mt-3 flex flex-col gap-1.5">
              <Link to="/products" className="font-body text-xs text-[#dbeee9]">{t.products.fertilizers}</Link>
              <Link to="/products" className="font-body text-xs text-[#dbeee9]">{t.products.seeds}</Link>
              <Link to="/products" className="font-body text-xs text-[#dbeee9]">{t.api.weather}</Link>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#8eb6ad]">
              {t.footer.connect}
            </h4>
            <div className="mt-2.5 flex flex-col gap-2 rounded-md border border-[#2f5b53] bg-[#163f38] p-2.5">
              <div className="flex items-center gap-2 text-[#dbeee9]">
                <Mail className="h-3.5 w-3.5" />
                <span className="font-body text-xs">bioswarn07agri@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-[#dbeee9]">
                <Phone className="h-3.5 w-3.5" />
                <span className="font-body text-xs">85807-86086</span>
              </div>
              <div className="flex items-center gap-2 text-[#dbeee9]">
                <MapPin className="h-3.5 w-3.5" />
                <span className="font-body text-xs">P.O Bhagotla, Tehsil Palampur, Kangra, Himachal Pradesh - 176059</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-[#2f5b53] pt-4 text-center">
          <p className="font-body text-xs text-[#9bc3bb]">
            © {new Date().getFullYear()} BIOSWARN. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

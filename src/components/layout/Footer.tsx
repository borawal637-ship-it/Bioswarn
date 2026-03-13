import { useI18n } from "@/lib/i18n";
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-primary px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3">
              <img src="/bioswarn-logo.svg" alt="BIOSWARN LLP" className="h-10 w-auto" />
            </Link>
            <p className="mt-4 text-pretty font-body text-sm leading-relaxed text-primary-foreground/65">
              {t.footer.tagline}
            </p>
            <div className="mt-5 inline-flex items-center rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-1 text-xs font-medium text-primary-foreground/75">
              LLPIN: ACF-3919
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/50">
              {t.footer.quickLinks}
            </h4>
            <div className="mt-4 flex flex-col gap-2">
              <Link to="/" className="font-body text-sm text-primary-foreground/70 transition-colors duration-150 hover:text-primary-foreground">{t.nav.home}</Link>
              <Link to="/about" className="font-body text-sm text-primary-foreground/70 transition-colors duration-150 hover:text-primary-foreground">{t.nav.about}</Link>
              <Link to="/careers" className="font-body text-sm text-primary-foreground/70 transition-colors duration-150 hover:text-primary-foreground">{t.nav.careers}</Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/50">
              {t.footer.services}
            </h4>
            <div className="mt-4 flex flex-col gap-2">
              <Link to="/products" className="font-body text-sm text-primary-foreground/70 transition-colors duration-150 hover:text-primary-foreground">{t.products.fertilizers}</Link>
              <Link to="/products" className="font-body text-sm text-primary-foreground/70 transition-colors duration-150 hover:text-primary-foreground">{t.products.seeds}</Link>
              <Link to="/products" className="font-body text-sm text-primary-foreground/70 transition-colors duration-150 hover:text-primary-foreground">{t.api.weather}</Link>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/50">
              {t.footer.connect}
            </h4>
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-primary-foreground/70">
                <Mail className="h-4 w-4" />
                <span className="font-body text-sm">*****umeet@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/70">
                <Phone className="h-4 w-4" />
                <span className="font-body text-sm">+91-XXXXXXXXXX</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/70">
                <MapPin className="h-4 w-4" />
                <span className="font-body text-sm">Palampur, Kangra, Himachal Pradesh - 176059</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/10 pt-8 text-center">
          <p className="font-body text-xs text-primary-foreground/40">
            © {new Date().getFullYear()} BIOSWARN LLP. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

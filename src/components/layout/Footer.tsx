import { useI18n } from "@/lib/i18n";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-primary py-16 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="font-display text-lg font-bold text-primary-foreground">
              Falcon<span className="text-primary-foreground/60"> eBiz</span>
            </Link>
            <p className="mt-4 text-pretty font-body text-sm text-primary-foreground/50 leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/40">
              {t.footer.quickLinks}
            </h4>
            <div className="mt-4 flex flex-col gap-2">
              <Link to="/" className="font-body text-sm text-primary-foreground/60 transition-colors duration-150 hover:text-primary-foreground">{t.nav.home}</Link>
              <Link to="/about" className="font-body text-sm text-primary-foreground/60 transition-colors duration-150 hover:text-primary-foreground">{t.nav.about}</Link>
              <Link to="/careers" className="font-body text-sm text-primary-foreground/60 transition-colors duration-150 hover:text-primary-foreground">{t.nav.careers}</Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/40">
              {t.footer.services}
            </h4>
            <div className="mt-4 flex flex-col gap-2">
              <Link to="/products" className="font-body text-sm text-primary-foreground/60 transition-colors duration-150 hover:text-primary-foreground">{t.products.fertilizers}</Link>
              <Link to="/products" className="font-body text-sm text-primary-foreground/60 transition-colors duration-150 hover:text-primary-foreground">{t.products.seeds}</Link>
              <Link to="/products" className="font-body text-sm text-primary-foreground/60 transition-colors duration-150 hover:text-primary-foreground">{t.api.weather}</Link>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/40">
              {t.footer.connect}
            </h4>
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-primary-foreground/60">
                <Mail className="h-4 w-4" />
                <span className="font-body text-sm">info@falconebiz.com</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/60">
                <Phone className="h-4 w-4" />
                <span className="font-body text-sm tabular-nums">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/60">
                <MapPin className="h-4 w-4" />
                <span className="font-body text-sm">Chandigarh, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/10 pt-8 text-center">
          <p className="font-body text-xs text-primary-foreground/30">
            © {new Date().getFullYear()} Falcon eBiz. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

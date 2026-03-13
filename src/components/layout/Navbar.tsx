import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, User } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const easing = [0.25, 0.1, 0.25, 1] as const;

export default function Navbar() {
  const { t, language, setLanguage } = useI18n();
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: t.nav.home, href: "/" },
    {
      label: t.nav.company,
      children: [
        { label: t.nav.about, href: "/about" },
        { label: t.nav.team, href: "/team" },
      ],
    },
    { label: language === "hi" ? "उत्पाद और सेवाएं" : "Products & Services", href: "/products" },
    { label: t.nav.careers, href: "/careers" },
    { label: t.nav.contact, href: "/contact" },
  ];

  const isActive = (href: string) => location.pathname === href;

  const closeMobile = () => setMobileOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[72px] border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-90">
          <img 
            src="/bioswarn-logo.svg" 
            alt="BIOSWARN LLP" 
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setCompanyOpen(true)}
                onMouseLeave={() => setCompanyOpen(false)}
              >
                <button className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-foreground/5">
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                <AnimatePresence>
                  {companyOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.15, ease: easing }}
                      className="absolute left-0 top-full mt-2 w-48 rounded-xl border border-border/70 bg-background p-1.5 shadow-xl"
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.href}
                          className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 hover:bg-accent ${
                            isActive(child.href) ? "text-primary bg-accent" : "text-foreground"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.label}
                to={link.href!}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 hover:bg-foreground/5 hover:text-primary ${
                  isActive(link.href!) ? "text-primary bg-primary/10" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <div className="flex items-center rounded-full border border-border/70 bg-muted/70 p-0.5 text-xs font-medium">
            <button
              onClick={() => setLanguage("en")}
              className={`rounded-full px-2.5 py-1 transition-all duration-150 ${
                language === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage("hi")}
              className={`rounded-full px-2.5 py-1 transition-all duration-150 ${
                language === "hi" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              HI
            </button>
          </div>

          {/* Sign In */}
          <Link
            to="/signin"
            className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:opacity-90 md:flex"
          >
            <User className="h-4 w-4" />
            {t.nav.signIn}
          </Link>

          {/* Mobile menu */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md p-2 text-foreground md:hidden hover:bg-foreground/5"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: easing }}
            className="overflow-hidden border-b border-border/70 bg-background/95 shadow-md backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label} className="flex flex-col">
                    <span className="px-3 py-2 text-sm font-medium text-muted-foreground">
                      {link.label}
                    </span>
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.href}
                        onClick={closeMobile}
                        className={`rounded-md px-6 py-2 text-sm font-medium hover:bg-accent ${
                          isActive(child.href) ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href!}
                    onClick={closeMobile}
                    className={`rounded-md px-3 py-2 text-sm font-medium hover:bg-accent ${
                      isActive(link.href!) ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
              <Link
                to="/signin"
                onClick={closeMobile}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                <User className="h-4 w-4" />
                {t.nav.signIn}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

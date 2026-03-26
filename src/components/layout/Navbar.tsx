import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, LogOut, Menu, User, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Language } from "@/lib/translations";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import bioswarnLogoNew from "@/assets/bioswarn-logo-new.png";

type AuthSession = {
  provider?: string;
  email?: string;
  name?: string;
  picture?: string;
  loggedInAt?: number;
};

export default function Navbar() {
  const { t, language, setLanguage, languages } = useI18n();
  const isHi = language === "hi";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [auth, setAuth] = useState<AuthSession | null>(null);
  const location = useLocation();

  const navLinks = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.team, href: "/team" },
    { label: isHi ? "उत्पाद और सेवाएं" : "Products & Services", href: "/products" },
    { label: t.nav.contact, href: "/contact" },
  ];

  const isActive = (href: string) => location.pathname === href;

  const closeMobile = () => setMobileOpen(false);

  useEffect(() => {
    const readAuth = () => {
      const raw = localStorage.getItem("bioswarn_auth");
      if (!raw) {
        setAuth(null);
        return;
      }

      try {
        const parsed = JSON.parse(raw) as AuthSession;
        setAuth(parsed);
      } catch {
        setAuth(null);
      }
    };

    readAuth();
    window.addEventListener("storage", readAuth);
    window.addEventListener("bioswarn-auth-changed", readAuth);

    return () => {
      window.removeEventListener("storage", readAuth);
      window.removeEventListener("bioswarn-auth-changed", readAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("bioswarn_auth");
    window.dispatchEvent(new Event("bioswarn-auth-changed"));
    setAuth(null);
    setMobileOpen(false);
  };

  const userDisplayName = auth?.name || auth?.email || (isHi ? "उपयोगकर्ता" : "User");
  const userInitial = userDisplayName.trim().charAt(0).toUpperCase();

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 h-[128px] border-b border-border bg-white">
      <div className="mx-auto flex h-full w-full max-w-[92rem] items-center justify-between px-3 sm:px-4 lg:px-6">
        <Link to="/" className="flex items-center gap-2.5" onClick={closeMobile}>
          <img
            src={bioswarnLogoNew}
            alt="Bio Swarn logo mark"
            className="h-16 w-16 object-cover object-center sm:h-20 sm:w-20"
          />
          <div className="flex flex-col items-start leading-tight">
            <span
              className="text-4xl font-semibold leading-none text-[#2f9e44]"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Bio Swarn
            </span>
            <span className="text-sm text-[#5c5a8e]">Brings nature to life</span>
          </div>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={`rounded-md px-4 py-2.5 text-base font-medium ${
                isActive(link.href) ? "bg-teal-50 text-teal-800" : "text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 rounded-full border border-border bg-muted px-2 py-1.5 text-sm font-medium md:flex">
            <label htmlFor="desktop-language" className="pl-1 text-xs font-semibold text-muted-foreground">
              {isHi ? "भाषा" : "Language"}
            </label>
            <select
              id="desktop-language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="rounded-full border border-border bg-white px-3 py-1.5 text-sm font-medium text-foreground outline-none"
            >
              {languages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeLabel}
                </option>
              ))}
            </select>
          </div>

          {auth ? (
            <div className="hidden md:flex">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700 transition-colors hover:bg-slate-100"
                  >
                    {auth.picture ? (
                      <img src={auth.picture} alt={userDisplayName} className="h-8 w-8 rounded-full object-cover" />
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">
                        {userInitial}
                      </div>
                    )}
                    <span className="max-w-[140px] truncate text-sm font-medium">{userDisplayName}</span>
                    <ChevronDown className="h-4 w-4 text-slate-500" />
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="truncate">{userDisplayName}</DropdownMenuLabel>
                  {auth.email && <p className="px-2 pb-1 text-xs text-muted-foreground">{auth.email}</p>}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    {isHi ? "लॉग आउट" : "Log Out"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <Link
              to="/signin"
              className="hidden items-center gap-2 rounded-full bg-[#1f7668] px-6 py-2.5 text-base font-semibold text-white md:flex"
            >
              <User className="h-5 w-5" />
              {t.nav.signIn}
            </Link>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-md p-2 text-foreground md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-border bg-background md:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={closeMobile}
                className={`rounded-md px-3 py-2 text-sm font-medium ${
                  isActive(link.href) ? "text-teal-800" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-2 rounded-lg border border-border bg-muted p-2">
              <label htmlFor="mobile-language" className="mb-1 block text-xs font-semibold text-muted-foreground">
                {isHi ? "भाषा चुनें" : "Choose language"}
              </label>
              <select
                id="mobile-language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="w-full rounded-md border border-border bg-white px-3 py-2 text-sm text-foreground outline-none"
              >
                {languages.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            {auth ? (
              <>
                <div className="mt-2">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className="flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5"
                      >
                        {auth.picture ? (
                          <img src={auth.picture} alt={userDisplayName} className="h-8 w-8 rounded-full object-cover" />
                        ) : (
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">
                            {userInitial}
                          </div>
                        )}
                        <span className="truncate text-sm font-medium text-slate-700">{userDisplayName}</span>
                        <ChevronDown className="ml-auto h-4 w-4 text-slate-500" />
                      </button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="start" className="w-56">
                      <DropdownMenuLabel className="truncate">{userDisplayName}</DropdownMenuLabel>
                      {auth.email && <p className="px-2 pb-1 text-xs text-muted-foreground">{auth.email}</p>}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                        <LogOut className="mr-2 h-4 w-4" />
                        {isHi ? "लॉग आउट" : "Log Out"}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </>
            ) : (
              <Link
                to="/signin"
                onClick={closeMobile}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#1f7668] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <User className="h-4 w-4" />
                {t.nav.signIn}
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

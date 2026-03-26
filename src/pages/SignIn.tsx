import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";
import PageLayout from "@/components/layout/PageLayout";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (config: {
            client_id: string;
            callback: (response: { credential?: string; select_by?: string }) => void;
            auto_select?: boolean;
            cancel_on_tap_outside?: boolean;
          }) => void;
          prompt: (momentListener?: (notification: {
            isNotDisplayed?: () => boolean;
            isSkippedMoment?: () => boolean;
            getNotDisplayedReason?: () => string;
            getSkippedReason?: () => string;
          }) => void) => void;
        };
        oauth2?: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            prompt?: string;
            callback: (response: { access_token?: string; error?: string }) => void;
            error_callback?: (error: unknown) => void;
          }) => {
            requestAccessToken: () => void;
          };
        };
      };
    };
  }
}

const GOOGLE_GSI_SCRIPT = "https://accounts.google.com/gsi/client";
let gsiScriptPromise: Promise<void> | null = null;

const loadGoogleIdentityScript = () => {
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  if (gsiScriptPromise) return gsiScriptPromise;

  gsiScriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector(`script[src=\"${GOOGLE_GSI_SCRIPT}\"]`) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Google script failed to load")), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = GOOGLE_GSI_SCRIPT;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Google script failed to load"));
    document.head.appendChild(script);
  });

  return gsiScriptPromise;
};

const parseJwtPayload = (token: string) => {
  try {
    const parts = token.split(".");
    if (parts.length < 2) return null;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = `${base64}${"=".repeat((4 - (base64.length % 4)) % 4)}`;
    return JSON.parse(atob(padded)) as Record<string, unknown>;
  } catch {
    return null;
  }
};

export default function SignIn() {
  const { language } = useI18n();
  const isHi = language === "hi";
  const navigate = useNavigate();
  const { toast } = useToast();

  const [mode, setMode] = useState<"login" | "signup">("login");
  const [form, setForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showSignupConfirmPassword, setShowSignupConfirmPassword] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isGoogleReady, setIsGoogleReady] = useState(false);
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [isSignupLoading, setIsSignupLoading] = useState(false);

  type StoredUser = {
    name: string;
    email: string;
    password: string;
    createdAt: number;
  };

  const getStoredUsers = (): StoredUser[] => {
    const raw = localStorage.getItem("bioswarn_users");
    if (!raw) return [];

    try {
      const parsed = JSON.parse(raw) as StoredUser[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const setStoredUsers = (users: StoredUser[]) => {
    localStorage.setItem("bioswarn_users", JSON.stringify(users));
  };

  const setAuthSession = (session: Record<string, unknown>) => {
    localStorage.setItem("bioswarn_auth", JSON.stringify(session));
    window.dispatchEvent(new Event("bioswarn-auth-changed"));
  };

  const completeGoogleLogin = async (accessToken: string) => {
    const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const profile = res.ok ? await res.json() : null;

    setAuthSession({
      provider: "google",
      accessToken,
      email: profile?.email ?? "",
      name: profile?.name ?? "",
      picture: profile?.picture ?? "",
      loggedInAt: Date.now(),
    });

    toast({
      title: isHi ? "Google लॉग इन सफल" : "Google login successful",
      description: isHi
        ? "आप Google के माध्यम से सफलतापूर्वक लॉग इन हो गए हैं।"
        : "You have been logged in with Google successfully.",
    });

    navigate("/");
  };

  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.replace("#", ""));
    const query = new URLSearchParams(window.location.search);

    const accessToken = hash.get("access_token") ?? query.get("access_token");
    const oauthError = hash.get("error") ?? query.get("error");
    const oauthErrorDescription = hash.get("error_description") ?? query.get("error_description");

    if (oauthError) {
      toast({
        title: isHi ? "Google लॉग इन असफल" : "Google login failed",
        description: oauthErrorDescription
          ? decodeURIComponent(oauthErrorDescription)
          : (isHi
            ? "Google प्रमाणीकरण पूरा नहीं हुआ। कृपया फिर से प्रयास करें।"
            : "Google authentication did not complete. Please try again."),
      });
      window.history.replaceState({}, document.title, window.location.pathname);
      setIsGoogleLoading(false);
      return;
    }

    if (!accessToken) return;

    const finishGoogleLogin = async () => {
      try {
        await completeGoogleLogin(accessToken);

        window.history.replaceState({}, document.title, window.location.pathname);
      } catch {
        toast({
          title: isHi ? "Google लॉग इन असफल" : "Google login failed",
          description: isHi
            ? "Google प्रोफ़ाइल प्राप्त नहीं हो सकी। कृपया फिर से प्रयास करें।"
            : "Could not retrieve Google profile. Please try again.",
        });
      } finally {
        setIsGoogleLoading(false);
      }
    };

    void finishGoogleLogin();
  }, [isHi, navigate, toast]);

  useEffect(() => {
    void loadGoogleIdentityScript()
      .then(() => setIsGoogleReady(true))
      .catch(() => setIsGoogleReady(false));
  }, []);

  const handleGoogleSignIn = () => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;

    if (!clientId) {
      toast({
        title: isHi ? "Google साइन-इन सेट नहीं है" : "Google sign-in is not configured",
        description: isHi
          ? "VITE_GOOGLE_CLIENT_ID को .env.local में जोड़ें, तभी Google लॉगिन काम करेगा।"
          : "Add VITE_GOOGLE_CLIENT_ID in .env.local to enable Google login.",
      });
      setIsGoogleLoading(false);
      return;
    }

    if (!isGoogleReady || !window.google?.accounts?.id) {
      toast({
        title: isHi ? "Google तैयार नहीं है" : "Google is not ready",
        description: isHi
          ? "कृपया 1-2 सेकंड बाद फिर से कोशिश करें।"
          : "Please try again in 1-2 seconds.",
      });
      return;
    }

    setIsGoogleLoading(true);

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: async (response) => {
        if (!response?.credential) {
          toast({
            title: isHi ? "Google लॉग इन असफल" : "Google login failed",
            description: isHi
              ? "Google प्रमाणीकरण पूरा नहीं हुआ। कृपया फिर से प्रयास करें।"
              : "Google authentication did not complete. Please try again.",
          });
          setIsGoogleLoading(false);
          return;
        }

        try {
          const payload = parseJwtPayload(response.credential);

          setAuthSession({
            provider: "google",
            idToken: response.credential,
            email: String(payload?.email ?? ""),
            name: String(payload?.name ?? ""),
            picture: String(payload?.picture ?? ""),
            loggedInAt: Date.now(),
          });

          toast({
            title: isHi ? "Google लॉग इन सफल" : "Google login successful",
            description: isHi
              ? "आप Google के माध्यम से सफलतापूर्वक लॉग इन हो गए हैं।"
              : "You have been logged in with Google successfully.",
          });

          navigate("/");
        } catch {
          toast({
            title: isHi ? "Google लॉग इन असफल" : "Google login failed",
            description: isHi
              ? "Google प्रोफ़ाइल प्राप्त नहीं हो सकी। कृपया फिर से प्रयास करें।"
              : "Could not retrieve Google profile. Please try again.",
          });
        } finally {
          setIsGoogleLoading(false);
        }
      },
    });

    window.google.accounts.id.prompt((notification) => {
      const blocked = notification.isNotDisplayed?.() || notification.isSkippedMoment?.();
      if (!blocked) return;

      const reason = notification.getNotDisplayedReason?.() ?? notification.getSkippedReason?.() ?? "";
      toast({
        title: isHi ? "Google लॉग इन असफल" : "Google login failed",
        description: isHi
          ? `Google साइन-इन UI नहीं खुला (${reason || "unknown"}). कृपया popup/cookies अनुमति दें।`
          : `Google sign-in UI did not open (${reason || "unknown"}). Please allow popups/cookies.`,
      });
      setIsGoogleLoading(false);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoginLoading(true);

    const users = getStoredUsers();
    if (users.length > 0) {
      const matchedUser = users.find((u) => u.email.toLowerCase() === form.email.toLowerCase());
      if (!matchedUser || matchedUser.password !== form.password) {
        toast({
          title: isHi ? "लॉग इन असफल" : "Login failed",
          description: isHi
            ? "गलत ईमेल या पासवर्ड।"
            : "Invalid email or password.",
        });
        setIsLoginLoading(false);
        return;
      }
    }

    setAuthSession({
      provider: "password",
      email: form.email,
      name: users.find((u) => u.email.toLowerCase() === form.email.toLowerCase())?.name ?? "",
      loggedInAt: Date.now(),
    });

    toast({
      title: isHi ? "लॉग इन सफल" : "Log in successful",
      description: isHi
        ? "आप सफलतापूर्वक लॉग इन हो गए हैं।"
        : "You have been logged in successfully.",
    });

    setIsLoginLoading(false);
    navigate("/");
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSignupLoading(true);

    if (signupForm.password !== signupForm.confirmPassword) {
      toast({
        title: isHi ? "साइन अप असफल" : "Sign up failed",
        description: isHi
          ? "पासवर्ड और कन्फर्म पासवर्ड एक जैसे होने चाहिए।"
          : "Password and confirm password must match.",
      });
      setIsSignupLoading(false);
      return;
    }

    const users = getStoredUsers();
    const alreadyExists = users.some((u) => u.email.toLowerCase() === signupForm.email.toLowerCase());

    if (alreadyExists) {
      toast({
        title: isHi ? "साइन अप असफल" : "Sign up failed",
        description: isHi
          ? "इस ईमेल से अकाउंट पहले से मौजूद है।"
          : "An account with this email already exists.",
      });
      setIsSignupLoading(false);
      return;
    }

    const newUser: StoredUser = {
      name: signupForm.name,
      email: signupForm.email,
      password: signupForm.password,
      createdAt: Date.now(),
    };

    setStoredUsers([...users, newUser]);
    setAuthSession({ provider: "signup", email: signupForm.email, name: signupForm.name, loggedInAt: Date.now() });

    toast({
      title: isHi ? "साइन अप सफल" : "Sign up successful",
      description: isHi
        ? "आपका अकाउंट बन गया है।"
        : "Your account has been created.",
    });

    setIsSignupLoading(false);
    navigate("/");
  };

  return (
    <PageLayout>
      <section className="bg-[#eaf6f3] px-6 py-14">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {isHi ? "साइन इन" : "Sign In"}
          </h1>
          <p className="mt-4 text-sm text-slate-600">
            {isHi ? "अपने खाते में सुरक्षित लॉग इन करें" : "Securely log in to your account"}
          </p>
        </div>
      </section>

      <section className="bg-[#f3fbf9] py-16 px-6">
        <div className="mx-auto max-w-md rounded-2xl border border-border/70 bg-surface/95 p-8 shadow-xl">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isGoogleLoading}
            className="mb-5 flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 font-body text-sm font-medium text-foreground disabled:cursor-not-allowed disabled:opacity-60"
          >
            <User className="h-4 w-4" />
            {isGoogleLoading
              ? (isHi ? "कृपया प्रतीक्षा करें..." : "Please wait...")
              : (isHi ? "Google से साइन इन करें" : "Sign in with Google")}
          </button>

          <div className="mb-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">{isHi ? "या" : "OR"}</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="mb-5 grid grid-cols-2 rounded-lg bg-accent/60 p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`rounded-md px-3 py-2 text-sm font-medium ${
                mode === "login" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              {isHi ? "लॉग इन" : "Log In"}
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`rounded-md px-3 py-2 text-sm font-medium ${
                mode === "signup" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              {isHi ? "साइन अप" : "Sign Up"}
            </button>
          </div>

          <div className="mb-4">
            <h2 className="font-display text-lg font-semibold text-foreground">
              {mode === "login" ? (isHi ? "लॉग इन" : "Log In") : (isHi ? "साइन अप" : "Sign Up")}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {mode === "login"
                ? (isHi ? "ईमेल और पासवर्ड से लॉग इन करें" : "Log in with your email and password")
                : (isHi ? "नया अकाउंट बनाने के लिए जानकारी भरें" : "Fill details to create a new account")}
            </p>
          </div>

          {mode === "login" ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-1.5 block font-body text-xs font-medium text-foreground">
                  {isHi ? "ईमेल" : "Email"}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-lg bg-accent/50 py-2.5 pl-9 pr-4 font-body text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder={isHi ? "आपका ईमेल" : "you@example.com"}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-body text-xs font-medium text-foreground">
                  {isHi ? "पासवर्ड" : "Password"}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full rounded-lg bg-accent/50 py-2.5 pl-9 pr-10 font-body text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder={isHi ? "पासवर्ड" : "Enter password"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-muted-foreground">
                  <input type="checkbox" className="h-4 w-4 rounded border-border" />
                  {isHi ? "मुझे याद रखें" : "Remember me"}
                </label>
                <button
                  type="button"
                  onClick={() =>
                    toast({
                      title: isHi ? "पासवर्ड रीसेट" : "Password reset",
                      description: isHi
                        ? "पासवर्ड रीसेट फ़ीचर जल्द जोड़ा जाएगा।"
                        : "Password reset feature will be added soon.",
                    })
                  }
                  className="font-medium text-primary"
                >
                  {isHi ? "पासवर्ड भूल गए?" : "Forgot password?"}
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoginLoading}
                className="w-full rounded-lg bg-primary px-4 py-2.5 font-body text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoginLoading ? (isHi ? "प्रोसेस हो रहा है..." : "Processing...") : (isHi ? "लॉग इन करें" : "Log In")}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignUp} className="space-y-5">
              <div>
                <label className="mb-1.5 block font-body text-xs font-medium text-foreground">
                  {isHi ? "पूरा नाम" : "Full Name"}
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    required
                    value={signupForm.name}
                    onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                    className="w-full rounded-lg bg-accent/50 py-2.5 pl-9 pr-4 font-body text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder={isHi ? "आपका नाम" : "Your name"}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-body text-xs font-medium text-foreground">
                  {isHi ? "ईमेल" : "Email"}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    value={signupForm.email}
                    onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                    className="w-full rounded-lg bg-accent/50 py-2.5 pl-9 pr-4 font-body text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder={isHi ? "आपका ईमेल" : "you@example.com"}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-body text-xs font-medium text-foreground">
                  {isHi ? "पासवर्ड" : "Password"}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type={showSignupPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={signupForm.password}
                    onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                    className="w-full rounded-lg bg-accent/50 py-2.5 pl-9 pr-10 font-body text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder={isHi ? "कम से कम 6 अक्षर" : "At least 6 characters"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignupPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showSignupPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-body text-xs font-medium text-foreground">
                  {isHi ? "पासवर्ड की पुष्टि करें" : "Confirm Password"}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type={showSignupConfirmPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={signupForm.confirmPassword}
                    onChange={(e) => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                    className="w-full rounded-lg bg-accent/50 py-2.5 pl-9 pr-10 font-body text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder={isHi ? "पासवर्ड फिर से लिखें" : "Re-enter password"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignupConfirmPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showSignupConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSignupLoading}
                className="w-full rounded-lg bg-primary px-4 py-2.5 font-body text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSignupLoading ? (isHi ? "प्रोसेस हो रहा है..." : "Processing...") : (isHi ? "साइन अप करें" : "Sign Up")}
              </button>
            </form>
          )}
        </div>
      </section>
    </PageLayout>
  );
}

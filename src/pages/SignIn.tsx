import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";
import PageLayout from "@/components/layout/PageLayout";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";

const easing = [0.25, 0.1, 0.25, 1] as const;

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

  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.replace("#", ""));
    const accessToken = hash.get("access_token");

    if (accessToken) {
      toast({
        title: isHi ? "Google लॉग इन सफल" : "Google login successful",
        description: isHi
          ? "आप Google के माध्यम से सफलतापूर्वक लॉग इन हो गए हैं।"
          : "You have been logged in with Google successfully.",
      });

      window.history.replaceState({}, document.title, window.location.pathname);
      navigate("/");
    }
  }, [isHi, navigate, toast]);

  const handleGoogleSignIn = () => {
    setIsGoogleLoading(true);
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;

    if (!clientId) {
      window.location.href = "https://accounts.google.com/signin/v2/identifier";
      return;
    }

    const redirectUri = `${window.location.origin}/signin`;
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: "token",
      scope: "openid email profile",
      include_granted_scopes: "true",
      prompt: "select_account",
    });

    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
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

    localStorage.setItem("bioswarn_auth", JSON.stringify({ provider: "password", email: form.email, loggedInAt: Date.now() }));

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
    localStorage.setItem(
      "bioswarn_auth",
      JSON.stringify({ provider: "signup", email: signupForm.email, name: signupForm.name, loggedInAt: Date.now() }),
    );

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
      <section className="bg-gradient-to-br from-primary via-emerald-700 to-teal-800 py-20 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easing }}
            className="font-display text-4xl font-semibold tracking-tight text-primary-foreground sm:text-5xl"
            style={{ letterSpacing: "-0.03em" }}
          >
            {isHi ? "साइन इन" : "Sign In"}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing }}
            className="mt-4 text-sm text-primary-foreground/80"
          >
            {isHi ? "अपने खाते में सुरक्षित लॉग इन करें" : "Securely log in to your account"}
          </motion.p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gradient-to-b from-background to-emerald-50/30 dark:to-emerald-950/10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: easing }}
          className="mx-auto max-w-md rounded-2xl border border-border/70 bg-surface/95 p-8 shadow-xl"
        >
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isGoogleLoading}
            className="mb-5 flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 font-body text-sm font-medium text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.9-5.4 3.9-3.2 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.8 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5a9.5 9.5 0 1 0 0 19 9.2 9.2 0 0 0 9.6-9.6c0-.6-.1-1.1-.2-1.7H12z"/>
              <path fill="#34A853" d="M3.8 7.7l3.2 2.3C7.8 8 9.7 6 12 6c1.8 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 8.3 2.5 5.1 4.6 3.8 7.7z"/>
              <path fill="#FBBC05" d="M12 21.5c2.5 0 4.7-.8 6.2-2.3l-2.9-2.4c-.8.5-1.8.8-3.3.8-3.8 0-5.2-2.6-5.4-3.9l-3.2 2.5c1.3 3.1 4.5 5.3 8.6 5.3z"/>
              <path fill="#4285F4" d="M21.6 11.9c0-.6-.1-1.1-.2-1.7H12v3.9h5.4c-.2 1.1-1.1 2.6-2.1 3.3l2.9 2.4c1.7-1.6 2.8-4 2.8-7.9z"/>
            </svg>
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
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                mode === "login" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {isHi ? "लॉग इन" : "Log In"}
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                mode === "signup" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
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
                    className="w-full rounded-lg bg-accent/50 py-2.5 pl-9 pr-4 font-body text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-primary/20"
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
                    className="w-full rounded-lg bg-accent/50 py-2.5 pl-9 pr-10 font-body text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-primary/20"
                    placeholder={isHi ? "पासवर्ड" : "Enter password"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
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
                  className="font-medium text-primary hover:underline"
                >
                  {isHi ? "पासवर्ड भूल गए?" : "Forgot password?"}
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoginLoading}
                className="w-full rounded-lg bg-primary px-4 py-2.5 font-body text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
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
                    className="w-full rounded-lg bg-accent/50 py-2.5 pl-9 pr-4 font-body text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-primary/20"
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
                    className="w-full rounded-lg bg-accent/50 py-2.5 pl-9 pr-4 font-body text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-primary/20"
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
                    className="w-full rounded-lg bg-accent/50 py-2.5 pl-9 pr-10 font-body text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-primary/20"
                    placeholder={isHi ? "कम से कम 6 अक्षर" : "At least 6 characters"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignupPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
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
                    className="w-full rounded-lg bg-accent/50 py-2.5 pl-9 pr-10 font-body text-sm text-foreground outline-none transition-all focus:ring-2 focus:ring-primary/20"
                    placeholder={isHi ? "पासवर्ड फिर से लिखें" : "Re-enter password"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSignupConfirmPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showSignupConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSignupLoading}
                className="w-full rounded-lg bg-primary px-4 py-2.5 font-body text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSignupLoading ? (isHi ? "प्रोसेस हो रहा है..." : "Processing...") : (isHi ? "साइन अप करें" : "Sign Up")}
              </button>
            </form>
          )}
        </motion.div>
      </section>
    </PageLayout>
  );
}

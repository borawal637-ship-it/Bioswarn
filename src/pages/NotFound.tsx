import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useI18n } from "@/lib/i18n";

const NotFound = () => {
  const { language } = useI18n();
  const isHi = language === "hi";
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f3fbf9]">
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="mb-4 text-4xl font-bold text-slate-900">404</h1>
        <p className="mb-4 text-xl text-slate-600">
          {isHi ? "ओह! पेज नहीं मिला" : "Oops! Page not found"}
        </p>
        <a href="/" className="text-primary underline">
          {isHi ? "होम पेज पर जाएं" : "Return to Home"}
        </a>
      </div>
    </div>
  );
};

export default NotFound;

import { Check, CircleHelp, Landmark, ShieldCheck } from "lucide-react";

const steps = [
  { label: "Profile Details", status: "complete" },
  { label: "Address Verification", status: "complete" },
  { label: "Document Upload", status: "current" },
  { label: "Review & Submit", status: "upcoming" },
] as const;

export default function ModernGovernmentPage() {
  return (
    <div
      className="min-h-screen bg-[#fcfcfd] text-slate-800 [font-family:Inter,Roboto,'Segoe_UI',system-ui,sans-serif]"
      style={{ lineHeight: 1.6 }}
    >
      <header className="bg-[#0f172a] text-slate-100 shadow-sm">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-5 md:px-8">
          <div className="flex items-center gap-3">
            <Landmark className="h-5 w-5 text-slate-300" aria-hidden="true" />
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-slate-300">Digital Public Services</p>
              <h1 className="text-lg font-semibold">Page Name</h1>
            </div>
          </div>
          <p className="text-sm text-slate-200">Secure • Accessible • Citizen First</p>
        </div>
      </header>

      <div className="border-b border-slate-200 bg-white/80">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-2 px-6 py-2.5 text-sm text-slate-600 md:px-8">
          <ShieldCheck className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <span>Official Site</span>
        </div>
      </div>

      <main className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-6 py-10 md:px-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="space-y-6" aria-labelledby="process-heading">
          <article className="rounded-md border border-slate-200 bg-white p-6 shadow-[0_4px_14px_rgba(15,23,42,0.06)] md:p-8">
            <h2 id="process-heading" className="mb-4 text-2xl font-semibold text-slate-900">
              Application Progress
            </h2>
            <p className="mb-8 max-w-3xl text-slate-700">
              Complete each step in order. Your information is saved automatically so you can return later without
              losing progress.
            </p>

            <ol className="grid gap-3 sm:grid-cols-2" aria-label="Application steps">
              {steps.map((step, index) => {
                const isComplete = step.status === "complete";
                const isCurrent = step.status === "current";

                return (
                  <li
                    key={step.label}
                    className={`rounded-md border p-4 transition-colors ${
                      isCurrent
                        ? "border-[#15803d] bg-green-50"
                        : isComplete
                          ? "border-slate-300 bg-slate-50"
                          : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="mb-2 flex items-center gap-3">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-[6px] text-sm font-semibold ${
                          isCurrent
                            ? "bg-[#15803d] text-white"
                            : isComplete
                              ? "bg-slate-700 text-white"
                              : "bg-slate-200 text-slate-700"
                        }`}
                        aria-hidden="true"
                      >
                        {isComplete ? <Check className="h-4 w-4" /> : index + 1}
                      </span>
                      <p className="font-medium text-slate-900">{step.label}</p>
                    </div>
                    <p className="text-sm text-slate-600">
                      {isCurrent
                        ? "Current step: please provide all required files."
                        : isComplete
                          ? "Completed"
                          : "Upcoming"}
                    </p>
                  </li>
                );
              })}
            </ol>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="rounded-md bg-[#15803d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#166534] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803d]"
              >
                Save & Continue
              </button>
              <button
                type="button"
                className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
              >
                Save for Later
              </button>
            </div>
          </article>

          <article className="rounded-md border border-slate-200 bg-white p-6 shadow-[0_4px_14px_rgba(15,23,42,0.06)] md:p-8">
            <h3 className="mb-2 text-xl font-semibold text-slate-900">What you need before submitting</h3>
            <ul className="list-inside list-disc space-y-2 text-slate-700">
              <li>Valid photo identification and supporting documents.</li>
              <li>Clear scans in PDF or JPG format, each under 5MB.</li>
              <li>Consistent personal details across all uploaded records.</li>
            </ul>
          </article>
        </section>

        <aside className="h-fit rounded-md border border-slate-200 bg-white p-6 shadow-[0_4px_14px_rgba(15,23,42,0.06)] md:p-7">
          <div className="mb-4 flex items-center gap-2">
            <CircleHelp className="h-5 w-5 text-slate-600" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-slate-900">Help & Support</h2>
          </div>

          <p className="mb-5 text-sm text-slate-700">
            Need assistance? Our support team is available to help with form guidance, accessibility requests, or
            document issues.
          </p>

          <div className="space-y-3 text-sm text-slate-700">
            <p>
              <strong>Helpline:</strong> 1800-000-123
            </p>
            <p>
              <strong>Email:</strong> support@publicservices.gov
            </p>
            <p>
              <strong>Hours:</strong> Mon–Sat, 8:00 AM to 8:00 PM
            </p>
          </div>

          <a
            href="#"
            className="mt-6 inline-flex rounded-md bg-[#15803d] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#166534]"
          >
            Contact Support
          </a>
        </aside>
      </main>
    </div>
  );
}

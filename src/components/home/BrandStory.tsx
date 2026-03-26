export default function BrandStory() {
  return (
    <section className="bg-[#eef8f6] px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2">
          {/* Image Side */}
          <div className="h-full">
            <div className="h-full overflow-hidden rounded-md border border-slate-200 bg-white p-3">
              <img
                src="/awareness1.webp"
                alt="BIOSWARN LLP registered office region"
                className="h-full w-full rounded-md object-cover"
              />
            </div>
          </div>

          {/* Content Side */}
          <div className="h-full">
            <div className="h-full rounded-md border border-slate-200 bg-white p-6 md:p-8">
              <div className="mb-4">
                <span className="inline-block rounded-md border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
                  Our Story
                </span>
              </div>
              <h2 className="mb-5 text-3xl font-semibold text-slate-900 sm:text-4xl">
                BioSwarn: Cultivating a Greener Future
              </h2>
              <div className="space-y-4 text-slate-600">
                <p className="text-base leading-relaxed">
                  An organic fertilizer brand combining traditional wisdom with modern soil science to restore soil health.
                </p>
                <p className="text-base leading-relaxed">
                  Founded in 2024, built on the belief that healthy soil is a farmer’s true “Liquid Gold.”
                </p>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
                <div>
                  <h3 className="font-semibold text-slate-900">Approach</h3>
                  <p>
                    Amino-mineral solution enhancing fertility, microbes, and crop resilience.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">How it started</h3>
                  <p>
                    Blend of Amino Science and Raw Earth Minerals for fast and lasting nutrition.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">Problem solved</h3>
                  <p>
                    Reduces soil damage and chemical dependency with a natural amino-mineral complex.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">Journey</h3>
                  <p>
                    From CSKHPKV research to trials with 15–20% yield growth, now a trusted regional model.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">Future goals</h3>
                  <p>
                    Precision blends, carbon capture, zero-waste farming, and global expansion.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-3 gap-4 lg:ml-auto lg:w-[48.5%]">
          <div className="rounded-md border border-slate-200 bg-white p-4">
            <div className="text-2xl font-semibold text-slate-900">2024</div>
            <div className="mt-1 text-xs text-slate-600">Founded</div>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-4">
            <div className="text-2xl font-semibold text-slate-900">15–20%</div>
            <div className="mt-1 text-xs text-slate-600">Pilot Yield Increase</div>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-4">
            <div className="text-2xl font-semibold text-slate-900">10+</div>
            <div className="mt-1 text-xs text-slate-600">Active SHG Links</div>
          </div>
        </div>
      </div>
    </section>
  );
}

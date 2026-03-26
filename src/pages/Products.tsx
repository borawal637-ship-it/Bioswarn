import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import PageLayout from "@/components/layout/PageLayout";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ShoppingCart } from "lucide-react";

export default function Products() {
  const { language } = useI18n();
  const isHi = language === "hi";
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [cart, setCart] = useState<Record<number, number>>({});

  const productGallery = [
    {
      title: "AMINO KAALA SONA (Gold Standard Plant Nutrition)",
      image: "/images/kalasona.webp",
      category: "Premium Organic Fertilizer Granules",
      price: "₹1800 / 50 kg",
      originalPrice: "₹2200 / 50 kg",
      discount: "18% OFF",
      shortInfo: "Premium plant nutrition for higher yield and better crop quality.",
      description:
        "Unlock the true potential of your crops with Amino KALA SONA. This high-grade organic powerhouse is engineered for modern farmers who demand professional results without synthetic chemicals.",
      details:
        "It features high-grade amino acids for natural nitrogen delivery and ultra-pure Rock Phosphate + Rock Potash for sustained phosphorus and potassium release. From germination to ripening, this single input delivers complete macro + micro nutrition.",
      features: [
        "Amino-powered growth for faster vegetative response and better metabolism.",
        "Mineral fortification with premium rock minerals for slow-release nutrition.",
        "Complete nutrient profile (balanced N-P-K + essential trace elements).",
        "Supports full crop lifecycle: germination, flowering, fruiting, and ripening.",
        "Improves microbial activity, root development, produce quality, and shelf life.",
        "Bulk discounts and special pricing for FPOs/SHGs available on request.",
      ],
    },
    {
      title: "AMINO SHAKTI (Advanced Performance Formula)",
      image: "/images/amino-booster1.jpeg",
      category: "High-Grade Organic Fertilizer",
      price: "₹1500 / 50 kg",
      originalPrice: "₹1800 / 50 kg",
      discount: "17% OFF",
      shortInfo: "Balanced nutrition for stronger growth and better productivity.",
      description:
        "High-grade amino acid based organic fertilizer delivering strong natural nitrogen support for healthy vegetative growth.",
      details:
        "Enriched with quality rock minerals supplying phosphorus and potassium for balanced crop nutrition and reliable field performance.",
      features: [
        "Strong natural nitrogen source for vegetative development.",
        "Balanced phosphorus and potassium support from quality rock minerals.",
        "Broad macro + micro nutrient coverage for stable crop growth.",
        "Improves soil fertility, nutrient absorption, and crop resilience.",
        "Cost-effective option with strong productivity performance.",
      ],
    },
    {
      title: "AMINO BOOSTER (Balanced Crop Nutrition Blend)",
      image: "/images/booster.jpeg",
      category: "Foundation Nutrition Input",
      price: "₹1200 / 50 kg",
      originalPrice: "₹1450 / 50 kg",
      discount: "17% OFF",
      shortInfo: "Economical organic nutrition for stable and sustainable crop performance.",
      description:
        "Economical amino acid–based organic fertilizer that provides reliable natural nitrogen support for healthy crop growth.",
      details:
        "Fortified with high-purity rock minerals (Rock Phosphate & Rock Potash) and designed for bulk field use and cost-sensitive nutrient programs.",
      features: [
        "Balanced macro and micro nutrients from germination to ripening.",
        "Supports root establishment, vegetative growth, and plant strength.",
        "Improves soil organic matter and microbial activity.",
        "Enhances nutrient use efficiency for sustainable farming.",
        "Ideal for large acreage and economical productivity maintenance.",
      ],
    },
    {
      title: "AMINO DHAARA (Liquid Nano Amino Fertilizer)",
      image: "/images/nano-amino1.jpeg",
      category: "Quick-Action Nano Amino Formulation",
      price: "₹145 / Litre",
      originalPrice: "₹180 / Litre",
      discount: "19% OFF",
      shortInfo: "Fast-acting liquid nano amino nutrition for resilient crop growth.",
      description:
        "Advanced liquid nano formulation enriched with 16% readily available nitrogen for fast and efficient absorption.",
      details:
        "Suitable for foliar spray and soil drenching, this quick-action booster supports rapid response during critical crop growth stages.",
      features: [
        "Complete essential amino acid spectrum for rapid growth support.",
        "Dual application flexibility: foliar spray and soil drenching.",
        "Improves chlorophyll formation, nutrient uptake, and stress tolerance.",
        "Promotes uniform growth, better yield quality, and crop vitality.",
        "Suitable for field crops, fruits, vegetables, horticulture, and plantations.",
      ],
    },
  ];

  const servicesProvided = [
    {
      name: "Scientific Soil Intelligence",
      image: "/SCIENTIFIC.webp",
      description:
        "Precision soil testing powered by agronomic expertise to unlock the true potential of your land.",
      benefit:
        "Optimized nutrient management, healthier soil ecosystems, and higher crop productivity.",
    },
    {
      name: "Precision Dosage Advisory",
      image: "/precision.jpeg",
      description:
        "Crop-specific, growth-stage-based nutrient recommendations using advanced amino nutrition solutions.",
      benefit:
        "Maximum yield efficiency, reduced input costs, and superior crop quality.",
    },
    {
      name: "Organic Certification Enablement",
      image: "/organic-certification-consultancy-500x500.webp",
      description:
        "End-to-end expert guidance for seamless transition to certified organic farming systems.",
      benefit:
        "Access to premium markets, enhanced farm credibility, and sustainable soil regeneration.",
    },
    {
      name: "Assured Buy-Back Partnership",
      image: "/agrifresh.jpg",
      description:
        "Structured procurement support for organically grown produce with transparent quality parameters.",
      benefit:
        "Market assurance, stable pricing, reduced risk, and improved farmer profitability.",
    },
  ];

  const activeProduct = selectedProduct !== null ? productGallery[selectedProduct] : null;
  const activeService = selectedService !== null ? servicesProvided[selectedService] : null;

  const totalCartItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  const addToCart = (index: number) => {
    setCart((prev) => ({
      ...prev,
      [index]: (prev[index] ?? 0) + 1,
    }));
  };

  return (
    <PageLayout>
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-teal-50/30 to-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 -z-0">
          <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-emerald-200/25 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-teal-200/20 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl space-y-14">

          {/* Heading */}
          <div className="text-center">
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-100/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">
              {isHi ? "प्रोडक्ट पोर्टफोलियो" : "Product Portfolio"}
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
              {isHi ? "हमारे उत्पाद" : "Our Minerals & Products"}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-600 md:text-base">
              {isHi
                ? "फसल की हर अवस्था के लिए विश्वसनीय पोषण—उच्च गुणवत्ता खनिजों और जैविक फॉर्मूलेशन के साथ।"
                : "Trusted crop nutrition for every growth stage—crafted with high-quality minerals and organic formulations."}
            </p>
          </div>

          {/* Table */}
          <div className="rounded-2xl border border-emerald-100 bg-white/90 p-6 shadow-[0_8px_24px_rgba(15,23,42,0.06)] backdrop-blur-sm md:p-8">
            <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
              Technical Advantage: AMINO KAALA SONA
            </h3>

            <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full border-collapse bg-white text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
                    <th className="px-4 py-3 pr-4 font-semibold">Phase</th>
                    <th className="px-4 py-3 font-semibold">Benefit</th>
                  </tr>
                </thead>

                <tbody className="text-slate-600">
                  <tr className="border-b border-slate-100 transition-colors hover:bg-emerald-50/40">
                    <td className="px-4 py-3 pr-4 font-medium">Germination</td>
                    <td className="px-4 py-3">Provides starter energy for uniform seedling emergence.</td>
                  </tr>

                  <tr className="border-b border-slate-100 transition-colors hover:bg-emerald-50/40">
                    <td className="px-4 py-3 pr-4 font-medium">Vegetative</td>
                    <td className="px-4 py-3">High-grade amino acids build strong stems and lush green leaves.</td>
                  </tr>

                  <tr className="border-b border-slate-100 transition-colors hover:bg-emerald-50/40">
                    <td className="px-4 py-3 pr-4 font-medium">Reproductive</td>
                    <td className="px-4 py-3">Natural minerals support heavy flowering and reduced fruit drop.</td>
                  </tr>

                  <tr className="transition-colors hover:bg-emerald-50/40">
                    <td className="px-4 py-3 pr-4 font-medium">Ripening</td>
                    <td className="px-4 py-3">Potash-rich minerals improve color, size, and shelf life.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Product Gallery */}
          <div className="rounded-3xl border border-emerald-100/70 bg-white/70 p-5 shadow-[0_12px_36px_rgba(15,23,42,0.06)] backdrop-blur-sm md:p-8">
            <div className="mb-6 flex flex-col gap-2 md:mb-8">
              <h3 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">Product Gallery</h3>
              <p className="max-w-3xl text-sm text-slate-600 md:text-base">
                Explore our featured products designed to improve soil health, crop vigor, and overall farm productivity.
              </p>
              <div className="mt-2 inline-flex w-fit items-center rounded-full border border-emerald-300 bg-emerald-100 px-4 py-1.5 text-sm font-bold text-emerald-900 shadow-sm">
                {isHi ? "कार्ट आइटम" : "Cart Items"}: {totalCartItems}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {productGallery.map((item, index) => {
                return (
                <article
                  key={item.title}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_20px_44px_rgba(15,23,42,0.14)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white p-5">
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-gradient-to-r from-rose-600 to-red-600 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-md ring-2 ring-white/70 sm:text-sm">
                      {item.discount}
                    </span>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="mx-auto h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = "/images/kalasona.webp";
                      }}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <span className="inline-flex rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold tracking-wide text-slate-700">
                      {item.category}
                    </span>
                    <div className="mt-3 flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="inline-flex rounded-lg bg-emerald-100 px-3 py-1.5 text-sm font-bold text-emerald-800">{item.price}</p>
                        <p className="text-xs font-medium text-slate-500 line-through">{item.originalPrice}</p>
                      </div>
                      <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700">
                        {isHi ? "बचत" : "Save"}
                      </span>
                    </div>

                    <p className="mt-2 text-xs font-semibold text-rose-700">
                      {isHi ? "सीमित समय ऑफर" : "Limited time offer"}
                    </p>

                    <p className="mt-2 min-h-[74px] text-base font-semibold leading-snug text-slate-900 md:text-lg">
                      {item.title}
                    </p>

                    <p className="mt-2 min-h-[48px] text-sm leading-relaxed text-slate-600">
                      {item.shortInfo}
                    </p>

                    <div className="mt-auto grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(index)}
                        className="inline-flex items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
                      >
                        View More
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(index)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                        {isHi ? "कार्ट में जोड़ें" : "Add to Cart"}
                        {cart[index] ? ` (${cart[index]})` : ""}
                      </button>
                    </div>
                  </div>
                </article>
              )})}
            </div>

            <Dialog open={selectedProduct !== null} onOpenChange={(open) => !open && setSelectedProduct(null)}>
              <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
                {activeProduct && (
                  <>
                    <DialogHeader>
                      <DialogTitle className="text-xl leading-snug text-slate-900">{activeProduct.title}</DialogTitle>
                      <DialogDescription className="text-sm text-slate-600">{activeProduct.category}</DialogDescription>
                    </DialogHeader>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <img
                        src={activeProduct.image}
                        alt={activeProduct.title}
                        className="mx-auto h-56 w-full object-contain sm:h-64"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = "/images/kalasona.webp";
                        }}
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <p className="rounded-lg bg-emerald-100 px-3 py-1.5 text-sm font-bold text-emerald-800">{activeProduct.price}</p>
                      <p className="text-xs font-medium text-slate-500 line-through">{activeProduct.originalPrice}</p>
                      <span className="rounded-full bg-gradient-to-r from-rose-600 to-red-600 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.1em] text-white">
                        {activeProduct.discount}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700">{activeProduct.description}</p>
                    <p className="text-sm leading-relaxed text-slate-600">{activeProduct.details}</p>

                    <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600">
                      {activeProduct.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => selectedProduct !== null && addToCart(selectedProduct)}
                      className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                      {isHi ? "कार्ट में जोड़ें" : "Add to Cart"}
                      {selectedProduct !== null && cart[selectedProduct] ? ` (${cart[selectedProduct]})` : ""}
                    </button>
                  </>
                )}
              </DialogContent>
            </Dialog>
          </div>

          {/* Services Provided */}
          <div className="rounded-3xl border border-slate-200/80 bg-white/80 p-5 shadow-[0_12px_32px_rgba(15,23,42,0.06)] backdrop-blur-sm md:p-8">
            <div className="mb-6 flex flex-col gap-2 md:mb-8">
              <h3 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">Services Provided</h3>
              <p className="max-w-3xl text-sm text-slate-600 md:text-base">
                BioSwarn – Premium Agricultural Services built to improve farm outcomes through scientific support and market linkage.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {servicesProvided.map((service, index) => (
                <article
                  key={service.name}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-[0_14px_30px_rgba(15,23,42,0.1)]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedService(index)}
                    className="relative block aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white text-left"
                    aria-label={`Open image preview for ${service.name}`}
                  >
                    <img
                      src={service.image}
                      alt={service.name}
                      className="h-full w-full bg-white p-4 object-contain object-center transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = "/organic-fertilizer.jpg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full border border-white/40 bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700">
                      Service
                    </span>
                    <span className="absolute bottom-3 right-3 rounded-md border border-white/30 bg-white/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-700">
                      View
                    </span>
                  </button>

                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">Service Name</p>
                    <h4 className="mt-1 text-xl font-semibold text-slate-900">{service.name}</h4>

                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">Description</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{service.description}</p>

                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">Customer Benefit</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">{service.benefit}</p>
                  </div>
                </article>
              ))}
            </div>

            <Dialog open={selectedService !== null} onOpenChange={(open) => !open && setSelectedService(null)}>
              <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
                {activeService && (
                  <>
                    <DialogHeader>
                      <DialogTitle className="text-xl leading-snug text-slate-900">{activeService.name}</DialogTitle>
                      <DialogDescription className="text-sm text-slate-600">Service preview</DialogDescription>
                    </DialogHeader>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <img
                        src={activeService.image}
                        alt={activeService.name}
                        className="mx-auto h-64 w-full rounded-md bg-white object-contain p-3 sm:h-72"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = "/organic-fertilizer.jpg";
                        }}
                      />
                    </div>

                    <p className="text-sm leading-relaxed text-slate-700">{activeService.description}</p>
                    <p className="text-sm leading-relaxed text-slate-600">{activeService.benefit}</p>
                  </>
                )}
              </DialogContent>
            </Dialog>

            <div className="mt-8 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-6 shadow-[0_8px_24px_rgba(15,23,42,0.06)]">
              <h4 className="text-lg font-semibold text-slate-900">BioSwarn Promise</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Empowering farmers with science-driven organic solutions, market linkages, and sustainable growth pathways.
              </p>
            </div>
          </div>

        </div>
      </section>
    </PageLayout>
  );
}
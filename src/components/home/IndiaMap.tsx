import { useI18n } from "@/lib/i18n";
import { Users, MapPin } from "lucide-react";

interface StateData {
  id: string;
  nameKey: "punjab" | "haryana" | "himachal";
  members: number;
  villages: number;
}

const statesData: StateData[] = [
  {
    id: "punjab",
    nameKey: "punjab",
    members: 2500,
    villages: 85,
  },
  {
    id: "haryana",
    nameKey: "haryana",
    members: 1800,
    villages: 62,
  },
  {
    id: "himachal",
    nameKey: "himachal",
    members: 700,
    villages: 28,
  },
];

export default function IndiaMap() {
  const { t, language } = useI18n();
  const isHi = language === "hi";

  return (
    <section className="bg-[#f3fbf9] px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center rounded-md border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
            {isHi ? "क्षेत्रीय उपस्थिति" : "Regional Presence"}
          </div>
          <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">{t.map.title}</h2>
          <p className="mt-3 text-base text-slate-600">{t.map.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:min-h-[620px] lg:grid-cols-[1fr_340px] lg:items-stretch">
          {/* Map */}
          <div className="w-full h-full">
            <div className="h-full rounded-md border border-slate-200 bg-white p-3">
              <img
                src="/india.jpg"
                alt="India Map - Our Operating Regions"
                className="h-full w-full rounded-md object-cover"
              />
            </div>
          </div>

          {/* State Cards */}
          <div className="flex h-full w-full flex-col gap-4 lg:gap-5">
            {statesData.map((state) => (
              <div key={state.id} className="flex-1 overflow-hidden rounded-md border border-slate-200 bg-white p-4">
                <div className="mb-3 flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-slate-500" />
                  <span className="text-sm font-semibold uppercase tracking-wide text-slate-900">
                    {t.map[state.nameKey]}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 p-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200">
                      <Users className="h-5 w-5 text-slate-700" />
                    </div>
                    <div>
                      <div className="text-xl font-semibold text-slate-900">
                        {state.members.toLocaleString()}
                      </div>
                      <div className="text-xs font-medium text-slate-600">
                        {isHi ? "किसान नेटवर्क" : "Farmer Network"}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 p-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200">
                      <MapPin className="h-5 w-5 text-slate-700" />
                    </div>
                    <div>
                      <div className="text-xl font-semibold text-slate-900">{state.villages}</div>
                      <div className="text-xs font-medium text-slate-600">
                        {isHi ? "कवर्ड गांव" : "Villages Covered"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

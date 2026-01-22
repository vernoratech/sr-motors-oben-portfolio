import { Link } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import SectionHeading from "../components/ui/SectionHeading";
import CTA from "../components/ui/CTA";

const RorrEZSigma = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-[#E85D04] text-sm font-medium uppercase tracking-wider">
                Oben Electric
              </span>
              <h1 className="text-display mt-3 mb-6">Rorr EZ Sigma</h1>
              <p className="text-body-lg mb-6">
                A motorcycle designed for the commute you actually have. Not for
                highways you'll never take. Not for speeds you'll never need.
              </p>
              <p className="text-body">
                The Rorr EZ Sigma is built for the 30 km to work, the market
                run, the evening ride to clear your head. Silent. Smooth.
                Sensible.
              </p>
            </div>

            <div className="relative">
              <div className="aspect-4/3 bg-linear-to-br from-[#141416] to-[#0A0A0B] rounded-2xl overflow-hidden border border-[#27272A]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <svg
                      className="w-32 h-32 mx-auto text-[#E85D04]/20"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={0.5}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    <p className="text-[#71717A] text-sm mt-4">Rorr EZ Sigma</p>
                  </div>
                </div>
                <div className="absolute top-4 left-4 px-3 py-1.5 bg-[#E85D04] rounded-full">
                  <span className="text-xs font-semibold text-white">
                    ELECTRIC
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <SectionHeading
            title="Purpose-driven design."
            subtitle="Every line serves a function. Nothing is decorative."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                title: "Frame Geometry",
                desc: "Keeps you stable in stop-and-go traffic. Low center of gravity.",
              },
              {
                title: "Seat Height",
                desc: "Suited for Indian riders. Flat-footing at signals is natural.",
              },
              {
                title: "Proportions",
                desc: "City parking friendly. Fits in spaces petrol bikes struggle with.",
              },
              {
                title: "Weight Distribution",
                desc: "Battery placement keeps the bike balanced at all speeds.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A]"
              >
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-body text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Section */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeading title="Built for traffic, not racetracks." />
              <p className="text-body mb-6">
                Instant torque from a standstill — perfect for signal-to-signal
                riding. No clutch. No gears. Just smooth, immediate power.
              </p>
              <p className="text-body mb-6">
                Acceleration that doesn't jerk. Braking that responds without
                drama. Performance that makes sense for Asansol, not the
                autobahn.
              </p>
              <p className="text-body">
                You don't need 120 km/h top speed when your commute never
                crosses 60. What you need is reliability at 40, and that's where
                this bike excels.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A] text-center">
                <div className="text-3xl font-bold text-[#E85D04] mb-1">
                  Instant
                </div>
                <p className="text-[#71717A] text-sm">Torque delivery</p>
              </div>
              <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A] text-center">
                <div className="text-3xl font-bold text-[#E85D04] mb-1">
                  Silent
                </div>
                <p className="text-[#71717A] text-sm">Motor operation</p>
              </div>
              <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A] text-center">
                <div className="text-3xl font-bold text-[#E85D04] mb-1">
                  Smooth
                </div>
                <p className="text-[#71717A] text-sm">Acceleration curve</p>
              </div>
              <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A] text-center">
                <div className="text-3xl font-bold text-[#E85D04] mb-1">
                  Stable
                </div>
                <p className="text-[#71717A] text-sm">At all speeds</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Charging Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="p-8 bg-[#1C1C1F] rounded-2xl border border-[#27272A]">
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-16 h-16 rounded-full bg-[#E85D04]/10 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-[#E85D04]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">2-3 hours</p>
                    <p className="text-[#71717A] text-sm">to full charge</p>
                  </div>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-[#22C55E] mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-[#A1A1AA]">
                      Standard 15A socket — no special installation
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-[#22C55E] mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-[#A1A1AA]">
                      Portable charger included with the bike
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-[#22C55E] mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-[#A1A1AA]">
                      Works with home inverters during power cuts
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <SectionHeading title="Charge it like you charge your phone." />
              <p className="text-body mb-6">
                Plug in when you get home. Wake up to a full charge. The
                portable charger works with any 15A socket — no electrician
                required.
              </p>
              <p className="text-body">
                For most daily commutes, you'll charge once every 2-3 days. Not
                daily. Not constantly. Just whenever it makes sense.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cost of Ownership Section */}
      <section className="section">
        <div className="container">
          <SectionHeading
            title="The math over 3 years."
            subtitle="This isn't about monthly EMIs. It's about total cost of running."
          />

          <div className="grid lg:grid-cols-2 gap-12 mt-12">
            {/* Petrol bike */}
            <div className="p-8 bg-[#141416] rounded-2xl border border-[#27272A]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Typical Petrol Bike</h3>
                <span className="text-[#71717A] text-sm">3-year cost</span>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-[#27272A]">
                  <span className="text-[#A1A1AA]">Fuel (₹6,000/month)</span>
                  <span className="font-semibold">₹2,16,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-[#27272A]">
                  <span className="text-[#A1A1AA]">Service & Maintenance</span>
                  <span className="font-semibold">₹45,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-[#27272A]">
                  <span className="text-[#A1A1AA]">
                    Engine oil, parts, repairs
                  </span>
                  <span className="font-semibold">₹25,000</span>
                </div>
                <div className="flex justify-between items-center pt-3">
                  <span className="font-semibold">Total Running Cost</span>
                  <span className="text-xl font-bold text-[#F5F5F5]">
                    ₹2,86,000
                  </span>
                </div>
              </div>
            </div>

            {/* Rorr EZ Sigma */}
            <div className="p-8 bg-[#141416] rounded-2xl border border-[#E85D04]/30">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Rorr EZ Sigma</h3>
                <span className="text-[#E85D04] text-sm">3-year cost</span>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-[#27272A]">
                  <span className="text-[#A1A1AA]">
                    Electricity (₹400/month)
                  </span>
                  <span className="font-semibold">₹14,400</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-[#27272A]">
                  <span className="text-[#A1A1AA]">Annual checkups</span>
                  <span className="font-semibold">₹6,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-[#27272A]">
                  <span className="text-[#A1A1AA]">Brake pads, tires</span>
                  <span className="font-semibold">₹8,000</span>
                </div>
                <div className="flex justify-between items-center pt-3">
                  <span className="font-semibold">Total Running Cost</span>
                  <span className="text-xl font-bold text-[#E85D04]">
                    ₹28,400
                  </span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-[#E85D04]/10 rounded-lg">
                <p className="text-sm text-center">
                  <span className="text-[#E85D04] font-semibold">
                    ₹2,57,600 saved
                  </span>
                  <span className="text-[#A1A1AA]"> over 3 years</span>
                </p>
              </div>
            </div>
          </div>

          <p className="text-body mt-8">
            These aren't optimistic projections. They're based on actual
            ownership data from riders in similar conditions. Your numbers may
            vary — but the math always favors electric for daily commuters.
          </p>
        </div>
      </section>

      {/* Comfort & Usability Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <SectionHeading title="The details that matter every morning." />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {[
              {
                title: "Comfortable Seat",
                desc: "Designed for 45-minute commutes without fatigue. Not a race saddle.",
              },
              {
                title: "Storage Space",
                desc: "Under-seat storage fits a laptop bag. Practical, not an afterthought.",
              },
              {
                title: "Sunlight Display",
                desc: "Digital display readable even in direct afternoon sun.",
              },
              {
                title: "Keyless Ignition",
                desc: "Reliable proximity sensing. No fumbling for keys in the morning rush.",
              },
              {
                title: "Stable Mirrors",
                desc: "Stay adjusted through potholes. You'll check them once, not constantly.",
              },
              {
                title: "USB Charging",
                desc: "Keep your phone charged during the commute. Integrated, not jury-rigged.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A]"
              >
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-body text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Is For Section */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <SectionHeading title="Rorr EZ Sigma is for you if..." />
              <ul className="space-y-4">
                {[
                  "Your daily commute is under 70 km",
                  "You have access to home charging (any 15A socket)",
                  "You're tired of weekly petrol station visits",
                  "You value running cost over showroom price",
                  "You want simple, reliable transportation",
                  "You're ready for your next bike to be the last decision you second-guess",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-[#22C55E] mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-[#A1A1AA]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <SectionHeading title="This isn't the right bike if..." />
              <ul className="space-y-4">
                {[
                  "You need 200+ km range on a single charge",
                  "You don't have reliable home charging access",
                  "You're looking for the cheapest option in the market",
                  "You need highway touring capability",
                  "You want a loud exhaust note",
                  "You're buying purely for resale value",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-[#FBBF24] mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                    <span className="text-[#A1A1AA]">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-body text-sm mt-6">
                We'd rather be honest now than have a disappointed customer
                later. These aren't defects — they're honest constraints of
                current EV technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <SectionHeading
            title="The technical details."
            subtitle="For those who want the numbers. Placed here deliberately — after the story."
          />

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">
                Motor & Performance
              </h3>
              {[
                { label: "Motor Type", value: "BLDC Hub Motor" },
                { label: "Peak Power", value: "4.4 kW" },
                { label: "Peak Torque", value: "62 Nm" },
                { label: "Top Speed", value: "85 km/h" },
                { label: "0-40 km/h", value: "3.5 seconds" },
              ].map((spec, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-3 border-b border-[#27272A]"
                >
                  <span className="text-[#A1A1AA]">{spec.label}</span>
                  <span className="font-medium">{spec.value}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">Battery & Range</h3>
              {[
                { label: "Battery Capacity", value: "2.6 kWh" },
                { label: "Battery Type", value: "Lithium-ion" },
                { label: "Range (IDC)", value: "120+ km" },
                { label: "Real-World Range", value: "90-100 km" },
                { label: "Charging Time", value: "2-3 hours" },
              ].map((spec, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-3 border-b border-[#27272A]"
                >
                  <span className="text-[#A1A1AA]">{spec.label}</span>
                  <span className="font-medium">{spec.value}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">Dimensions</h3>
              {[
                { label: "Kerb Weight", value: "124 kg" },
                { label: "Seat Height", value: "795 mm" },
                { label: "Ground Clearance", value: "215 mm" },
                { label: "Wheelbase", value: "1,370 mm" },
              ].map((spec, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-3 border-b border-[#27272A]"
                >
                  <span className="text-[#A1A1AA]">{spec.label}</span>
                  <span className="font-medium">{spec.value}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">
                Brakes & Suspension
              </h3>
              {[
                { label: "Front Brake", value: "270mm Disc" },
                { label: "Rear Brake", value: "220mm Disc" },
                { label: "Front Suspension", value: "Upside-down Forks" },
                { label: "Rear Suspension", value: "Mono-shock" },
              ].map((spec, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-3 border-b border-[#27272A]"
                >
                  <span className="text-[#A1A1AA]">{spec.label}</span>
                  <span className="font-medium">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-h2 mb-4">See it in person.</h2>
            <p className="text-body mx-auto mb-8">
              Photos don't capture how quiet it is. How smooth the throttle
              feels. How stable it sits. Come to the showroom. Sit on it. Ask
              every question.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <CTA variant="phone" text="Schedule a Visit" />
              <CTA variant="whatsapp" text="Message Us" />
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default RorrEZSigma;

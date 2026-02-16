import { Link } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import SectionHeading from "../components/ui/SectionHeading";
import CTA from "../components/ui/CTA";
import AnimatedSection from "../components/ui/AnimatedSection";

const RorrEZSigma = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="section relative overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url(/images/rorr/rorr-hero.png)" }}
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#0A0A0B] via-[#0A0A0B]/90 to-transparent" />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection animation="left">
              <div>
                <span className="text-[#E85D04] text-sm font-medium uppercase tracking-wider">
                  Oben Electric
                </span>
                <h1 className="text-display mt-3 mb-6">Rorr EZ Sigma</h1>
                <p className="text-body-lg mb-6">
                  A motorcycle designed for the commute you actually have. Not
                  for highways you'll never take. Not for speeds you'll never
                  need.
                </p>
                <p className="text-body">
                  The Rorr EZ Sigma is built for the 30 km to work, the market
                  run, the evening ride to clear your head. Silent. Smooth.
                  Sensible.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right">
              <div className="relative img-zoom">
                <div className="aspect-4/3 rounded-2xl overflow-hidden border border-[#27272A]">
                  <img
                    src="/images/rorr/rorr-front.png"
                    alt="Oben Rorr EZ Sigma Electric Motorcycle"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute top-4 left-4 px-3 py-1.5 bg-[#E85D04] rounded-full z-10">
                  <span className="text-xs font-semibold text-white">
                    ELECTRIC
                  </span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Design Philosophy Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <AnimatedSection animation="up">
            <SectionHeading
              title="Purpose-driven design."
              subtitle="Every line serves a function. Nothing is decorative."
            />
          </AnimatedSection>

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
              <AnimatedSection
                key={index}
                animation="scale"
                delay={100 * (index + 1)}
              >
                <div className="p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A] h-full">
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-body text-sm">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Section */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection animation="left">
              <div>
                <SectionHeading title="Built for traffic, not racetracks." />
                <p className="text-body mb-6">
                  Instant torque from a standstill — perfect for
                  signal-to-signal riding. No clutch. No gears. Just smooth,
                  immediate power.
                </p>
                <p className="text-body mb-6">
                  Acceleration that doesn't jerk. Braking that responds without
                  drama. Performance that makes sense for Asansol, not the
                  autobahn.
                </p>
                <p className="text-body">
                  You don't need 120 km/h top speed when your commute never
                  crosses 60. What you need is reliability at 40, and that's
                  where this bike excels.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right">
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
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Charging Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection animation="left" className="order-2 lg:order-1">
              <div className="relative img-zoom">
                <div className="aspect-4/3 rounded-2xl overflow-hidden border border-[#27272A]">
                  <img
                    src="/images/rorr/rorr-charging.png"
                    alt="Oben Rorr EZ Sigma Home Charging"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right" className="order-1 lg:order-2">
              <div>
                <SectionHeading title="Charge it like you charge your phone." />
                <p className="text-body mb-6">
                  Plug in when you get home. Wake up to a full charge. The
                  portable charger works with any 15A socket — no electrician
                  required.
                </p>
                <p className="text-body">
                  For most daily commutes, you'll charge once every 2-3 days.
                  Not daily. Not constantly. Just whenever it makes sense.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Cost of Ownership Section */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <SectionHeading
              title="The math over 3 years."
              subtitle="This isn't about monthly EMIs. It's about total cost of running."
            />
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12 mt-12">
            {/* Petrol bike */}
            <AnimatedSection animation="left" delay={100}>
              <div className="p-8 bg-[#141416] rounded-2xl border border-[#27272A] h-full">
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
                    <span className="text-[#A1A1AA]">
                      Service & Maintenance
                    </span>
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
            </AnimatedSection>

            {/* Rorr EZ Sigma */}
            <AnimatedSection animation="right" delay={200}>
              <div className="p-8 bg-[#141416] rounded-2xl border border-[#E85D04]/30 h-full">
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
            </AnimatedSection>
          </div>

          <AnimatedSection animation="fade" delay={300}>
            <p className="text-body mt-8">
              These aren't optimistic projections. They're based on actual
              ownership data from riders in similar conditions. Your numbers may
              vary — but the math always favors electric for daily commuters.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Comfort & Usability Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <AnimatedSection animation="up">
            <SectionHeading title="The details that matter every morning." />
          </AnimatedSection>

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
              <AnimatedSection
                key={index}
                animation="scale"
                delay={100 * (index + 1)}
              >
                <div className="p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A] h-full">
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-body text-sm">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Is For Section */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <AnimatedSection animation="left">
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
            </AnimatedSection>

            <AnimatedSection animation="right">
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
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <AnimatedSection animation="up">
            <SectionHeading
              title="The technical details."
              subtitle="For those who want the numbers. Placed here deliberately — after the story."
            />
          </AnimatedSection>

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
          <AnimatedSection animation="up">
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
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
};

export default RorrEZSigma;

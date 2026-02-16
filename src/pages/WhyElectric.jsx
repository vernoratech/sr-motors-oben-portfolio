import { Link } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import SectionHeading from "../components/ui/SectionHeading";
import CTA from "../components/ui/CTA";
import AnimatedSection from "../components/ui/AnimatedSection";

const WhyElectric = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <div className="max-w-3xl">
              <span className="text-[#E85D04] text-sm font-medium uppercase tracking-wider">
                The Reality
              </span>
              <h1 className="text-h1 mt-3 mb-6">
                Will electric actually work
                <br />
                <span className="text-[#A1A1AA]">in Asansol?</span>
              </h1>
              <p className="text-body-lg">
                Fair question. This isn't Bangalore with charging stations on
                every corner. This is Asansol — with its power cuts, its
                traffic, its own rhythm. So let's talk about how electric works
                here, not in some ideal city.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Asansol Commuting Reality */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection animation="left">
              <div>
                <SectionHeading title="The average Asansol commute is 15-25 km." />
                <p className="text-body mb-6">
                  Office. Market. Kids' school. Evening chai. Most days, you're
                  not riding 100 km. You're riding 40-50 km across short trips.
                </p>
                <p className="text-body mb-6">
                  The Rorr's 120+ km range means you're charging every 2-3 days,
                  not daily. Even with Asansol's summer heat affecting battery
                  performance slightly, you'll have range to spare.
                </p>
                <p className="text-body">
                  We're not asking you to change your routine. We're showing you
                  a vehicle that fits the routine you already have.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right">
              <div className="relative img-zoom">
                <div className="aspect-4/3 rounded-2xl overflow-hidden border border-[#27272A]">
                  <img
                    src="/images/asansol-traffic.png"
                    alt="Daily commute in Asansol traffic"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Fuel Cost Psychology */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection animation="left" className="order-2 lg:order-1">
              <div className="relative img-zoom">
                <div className="aspect-4/3 rounded-2xl overflow-hidden border border-[#27272A]">
                  <img
                    src="/images/money-savings.png"
                    alt="Petrol vs Electric cost comparison"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right" className="order-1 lg:order-2">
              <div className="max-w-3xl">
                <SectionHeading title="₹100 petrol runs feel different than ₹15 charging costs." />
                <p className="text-body-lg mb-6">
                  Petrol hits ₹5,000-7,000 monthly for regular commuters.
                  Electric running cost? Under ₹500. The math isn't complicated.
                </p>
                <p className="text-body mb-8">
                  But somehow, swiping at the pump feels normal while the
                  upfront EV cost feels expensive. That's petrol's trick — it
                  hides its true cost in small, frequent payments.
                </p>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                    <p className="text-[#71717A] text-sm mb-2">
                      Petrol bike (monthly)
                    </p>
                    <p className="text-2xl font-bold line-through decoration-[#E85D04]">
                      ₹5,000-7,000
                    </p>
                    <p className="text-body text-sm mt-2">
                      Fuel + oil changes + chain maintenance + carburetor
                      cleaning...
                    </p>
                  </div>

                  <div className="p-6 bg-[#141416] rounded-xl border border-[#E85D04]/30">
                    <p className="text-[#E85D04] text-sm mb-2">
                      Rorr EZ Sigma (monthly)
                    </p>
                    <p className="text-2xl font-bold">₹400-500</p>
                    <p className="text-body text-sm mt-2">
                      Electricity. That's it. Occasional brake pad change.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Maintenance Frustration */}
      <section className="section bg-[#141416]">
        <div className="container">
          <AnimatedSection animation="up">
            <SectionHeading title="Engine oil. Clutch plates. Chain sprockets. Gone." />
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12 items-start mt-12">
            <AnimatedSection animation="left">
              <div>
                <h3 className="text-lg font-semibold mb-6 text-[#71717A]">
                  What petrol bikes need (regularly)
                </h3>
                <ul className="space-y-4">
                  {[
                    "Engine oil changes every 2,000-3,000 km",
                    "Chain cleaning and lubrication weekly",
                    "Clutch cable adjustment monthly",
                    "Spark plug replacement",
                    "Carburetor cleaning",
                    "Air filter changes",
                    "Chain and sprocket replacement",
                    "Valve adjustments",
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
                          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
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
                <h3 className="text-lg font-semibold mb-6 text-[#E85D04]">
                  What the Rorr needs
                </h3>
                <ul className="space-y-4">
                  {[
                    "Annual checkup",
                    "Brake pad replacement (when worn)",
                    "Tire replacement (when worn)",
                    "Software updates (free, at service)",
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

                <p className="text-body text-sm mt-8">
                  Electric motors have 3 moving parts. Petrol engines have 200+.
                  Fewer parts = fewer things to break = fewer trips to the
                  mechanic = less money spent on maintenance.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Charging Reality */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection animation="left" className="order-2 lg:order-1">
              <div className="relative img-zoom">
                <div className="aspect-4/3 rounded-2xl overflow-hidden border border-[#27272A]">
                  <img
                    src="/images/home-charging-plug.png"
                    alt="Simple home charging setup"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right" className="order-1 lg:order-2">
              <div>
                <SectionHeading title="Your existing 15A socket is a charging station." />
                <p className="text-body mb-6">
                  No special installation. No electrician visit. No separate
                  meter. Plug in the portable charger that comes with the bike.
                  That's it.
                </p>
                <p className="text-body">
                  If you can charge a phone, you can charge this motorcycle. The
                  process is genuinely that simple.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Power Cut Handling */}
      <section className="section bg-[#141416]">
        <div className="container">
          <AnimatedSection animation="up">
            <div className="max-w-3xl">
              <SectionHeading title="Power cuts don't strand you." />
              <p className="text-body-lg mb-6">
                With 120+ km range and charging every few days, a 4-hour power
                cut is irrelevant to most riders. You're not running on empty
                daily.
              </p>
              <p className="text-body mb-8">
                And if you have an inverter, the charger works with it too. Many
                owners charge primarily through their home inverter during power
                cuts without any issues.
              </p>

              <div className="p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A]">
                <h4 className="font-semibold mb-4">Practical scenarios:</h4>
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
                      <strong className="text-[#F5F5F5]">
                        4-hour power cut:
                      </strong>{" "}
                      You had 80% battery anyway. No impact.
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
                      <strong className="text-[#F5F5F5]">
                        Scheduled load shedding:
                      </strong>{" "}
                      Charge overnight when power is on.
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
                      <strong className="text-[#F5F5F5]">
                        Inverter backup:
                      </strong>{" "}
                      Works perfectly. Many owners do this regularly.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Long-Term Ownership */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <SectionHeading title="5 years from now: what you'll have saved." />
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <AnimatedSection animation="up" delay={100}>
              <div className="p-8 bg-[#141416] rounded-xl border border-[#27272A] text-center">
                <div className="text-4xl font-bold text-[#E85D04] mb-2">
                  ₹3-4L
                </div>
                <p className="font-semibold mb-2">Fuel Savings</p>
                <p className="text-body text-sm">
                  vs petrol at current prices. This only increases as fuel
                  prices rise.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="up" delay={200}>
              <div className="p-8 bg-[#141416] rounded-xl border border-[#27272A] text-center">
                <div className="text-4xl font-bold text-[#E85D04] mb-2">
                  ₹50K+
                </div>
                <p className="font-semibold mb-2">Maintenance Savings</p>
                <p className="text-body text-sm">
                  No engine overhauls. No clutch replacements. No chain sets.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="up" delay={300}>
              <div className="p-8 bg-[#141416] rounded-xl border border-[#27272A] text-center">
                <div className="text-4xl font-bold text-[#E85D04] mb-2">
                  100+
                </div>
                <p className="font-semibold mb-2">Hours Saved</p>
                <p className="text-body text-sm">
                  No petrol queues. No mechanic visits. Time you get back.
                </p>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection animation="fade" delay={400}>
            <p className="text-body mt-10">
              This isn't a gamble on the future — it's the math of the present.
              EVs are holding their value as awareness grows. Early adopters
              aren't taking risks anymore; they're making informed decisions.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* What Electric Won't Solve */}
      <section className="section bg-[#141416]">
        <div className="container">
          <AnimatedSection animation="up">
            <div className="max-w-3xl">
              <SectionHeading title="Electric isn't magic." />
              <p className="text-body mb-8">
                We're not here to oversell. Electric motorcycles have
                constraints, and you should know them before deciding.
              </p>

              <ul className="space-y-4">
                {[
                  "You still need to plan for charging — it's not a 2-minute fuel stop",
                  "Long trips require thought — 200 km days need planning",
                  "Battery health degrades over years — though slower than most expect",
                  "Public charging infrastructure in Asansol is still limited",
                  "If you regularly exceed 100 km/day, electric might not fit yet",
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

              <p className="text-body mt-8">
                We're not here to convert you. We're here to help you make an
                informed decision. If electric doesn't fit your life, that's
                okay. But if it does, we want you to know exactly what you're
                getting.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Decision Checkpoint */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-h2 mb-4">Still have questions?</h2>
              <p className="text-body mx-auto mb-8">
                Most people do. That's what test rides and conversations are
                for. Come to the showroom. Ride it for 10 minutes in Asansol
                traffic. Then decide.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/rorr-ez-sigma" className="btn btn-ghost">
                  See the motorcycle →
                </Link>
                <CTA variant="phone" text="Schedule a Test Ride" />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
};

export default WhyElectric;

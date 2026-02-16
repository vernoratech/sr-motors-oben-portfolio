import { Link } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import SectionHeading from "../components/ui/SectionHeading";
import CTA from "../components/ui/CTA";
import AnimatedSection from "../components/ui/AnimatedSection";

const Ownership = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <div className="max-w-3xl">
              <span className="text-[#E85D04] text-sm font-medium uppercase tracking-wider">
                After The Purchase
              </span>
              <h1 className="text-h1 mt-3 mb-6">
                Buying your first electric vehicle
                <br />
                <span className="text-[#A1A1AA]">
                  is nerve-wracking. We know.
                </span>
              </h1>
              <p className="text-body-lg">
                What if something breaks? What if I'm stuck? What if this was a
                mistake? These thoughts are normal. Let's address each one
                honestly.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Charging Anxiety */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection animation="left">
              <div>
                <SectionHeading title="Charging becomes routine in week one." />
                <p className="text-body mb-6">
                  Every new EV owner worries about charging — for about 5 days.
                  Then it becomes just another overnight habit, like plugging in
                  your phone.
                </p>
                <p className="text-body mb-6">
                  You'll stop thinking about it quickly. The bike tells you when
                  it needs charging. The app shows you the level. There's no
                  guesswork involved.
                </p>
                <p className="text-body">
                  Most owners tell us the same thing: "I don't know why I was so
                  worried. It's genuinely simple."
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right">
              <div className="p-8 bg-[#1C1C1F] rounded-2xl border border-[#27272A]">
                <h3 className="text-lg font-semibold mb-6">
                  The charging mindset shift:
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#27272A] flex items-center justify-center shrink-0">
                      <span className="text-[#71717A] font-semibold">1</span>
                    </div>
                    <div>
                      <p className="text-[#71717A] text-sm line-through mb-1">
                        Week 1: Check battery 5x daily
                      </p>
                      <p className="text-body text-sm">
                        Completely normal. We all do this.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#27272A] flex items-center justify-center shrink-0">
                      <span className="text-[#71717A] font-semibold">2</span>
                    </div>
                    <div>
                      <p className="text-[#A1A1AA] text-sm mb-1">
                        Week 2: Check when you remember
                      </p>
                      <p className="text-body text-sm">
                        You realize range anxiety was overblown.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#E85D04]/20 flex items-center justify-center shrink-0">
                      <span className="text-[#E85D04] font-semibold">3</span>
                    </div>
                    <div>
                      <p className="text-[#F5F5F5] text-sm mb-1">
                        Week 3+: Plug in when you get home
                      </p>
                      <p className="text-body text-sm">
                        It's automatic. You don't think about it.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* What Happens When Something Breaks */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <SectionHeading title="If something goes wrong, here's what happens." />
          </AnimatedSection>

          <div className="grid md:grid-cols-4 gap-6 mt-12">
            <AnimatedSection animation="up" delay={100}>
              <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                <div className="w-12 h-12 mb-4 rounded-lg bg-[#E85D04]/10 flex items-center justify-center">
                  <span className="text-[#E85D04] font-bold text-xl">1</span>
                </div>
                <h3 className="font-semibold mb-2">You call us</h3>
                <p className="text-body text-sm">
                  Direct line. Real person. No automated menu.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="up" delay={200}>
              <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                <div className="w-12 h-12 mb-4 rounded-lg bg-[#E85D04]/10 flex items-center justify-center">
                  <span className="text-[#E85D04] font-bold text-xl">2</span>
                </div>
                <h3 className="font-semibold mb-2">We diagnose</h3>
                <p className="text-body text-sm">
                  Often over the phone. Many issues are simple fixes you can do
                  yourself.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="up" delay={300}>
              <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                <div className="w-12 h-12 mb-4 rounded-lg bg-[#E85D04]/10 flex items-center justify-center">
                  <span className="text-[#E85D04] font-bold text-xl">3</span>
                </div>
                <h3 className="font-semibold mb-2">We schedule</h3>
                <p className="text-body text-sm">
                  If it needs service, we find a time that works for you.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="up" delay={400}>
              <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                <div className="w-12 h-12 mb-4 rounded-lg bg-[#E85D04]/10 flex items-center justify-center">
                  <span className="text-[#E85D04] font-bold text-xl">4</span>
                </div>
                <h3 className="font-semibold mb-2">Clear quote first</h3>
                <p className="text-body text-sm">
                  For anything outside warranty, you know the cost before we
                  touch it.
                </p>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection animation="fade" delay={500}>
            <p className="text-body mt-10">
              We don't use the phrase "we'll take care of you" because it means
              nothing. Instead, we tell you exactly what the process is. No
              surprises.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Warranty Coverage */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            <AnimatedSection animation="left">
              <div>
                <SectionHeading title="What Oben's warranty actually covers." />
                <p className="text-body mb-8">
                  The expensive stuff. Motor. Battery. Controller. The
                  components that would be financially painful to replace.
                </p>

                <div className="space-y-4">
                  <div className="p-4 bg-[#1C1C1F] rounded-lg border border-[#22C55E]/30">
                    <div className="flex items-center gap-3 mb-2">
                      <svg
                        className="w-5 h-5 text-[#22C55E]"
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
                      <span className="font-semibold">Covered</span>
                    </div>
                    <ul className="text-body text-sm space-y-1 ml-8">
                      <li>Motor and controller</li>
                      <li>Battery pack</li>
                      <li>Electrical systems</li>
                      <li>Manufacturing defects</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-[#1C1C1F] rounded-lg border border-[#71717A]/30">
                    <div className="flex items-center gap-3 mb-2">
                      <svg
                        className="w-5 h-5 text-[#71717A]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                      <span className="font-semibold text-[#71717A]">
                        Not covered (standard wear)
                      </span>
                    </div>
                    <ul className="text-body text-sm space-y-1 ml-8">
                      <li>Brake pads</li>
                      <li>Tires</li>
                      <li>Consumables</li>
                      <li>Accident damage</li>
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right">
              <div>
                <div className="p-8 bg-[#1C1C1F] rounded-2xl border border-[#27272A] h-full">
                  <h3 className="text-lg font-semibold mb-6">
                    Warranty at a glance
                  </h3>

                  <div className="space-y-6">
                    <div className="flex justify-between items-center pb-4 border-b border-[#27272A]">
                      <span className="text-[#A1A1AA]">Vehicle Warranty</span>
                      <span className="font-semibold">3 Years / 30,000 km</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-[#27272A]">
                      <span className="text-[#A1A1AA]">Battery Warranty</span>
                      <span className="font-semibold">5 Years</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-[#27272A]">
                      <span className="text-[#A1A1AA]">Motor Warranty</span>
                      <span className="font-semibold">3 Years</span>
                    </div>
                  </div>

                  <p className="text-body text-sm mt-6">
                    We'll explain exactly what's covered during purchase, so
                    there are no surprises later.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Service Expectations */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <div className="max-w-3xl">
              <SectionHeading title="Service is simpler, but not absent." />
              <p className="text-body-lg mb-8">
                Electric motorcycles need less service — but not zero. Here's
                what realistic EV ownership looks like.
              </p>

              <div className="space-y-6">
                <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#E85D04]/10 flex items-center justify-center shrink-0">
                      <svg
                        className="w-5 h-5 text-[#E85D04]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Annual checkup</h4>
                      <p className="text-body text-sm">
                        Once a year. We check the battery health, update
                        software, inspect brakes and tires. Takes about an hour.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#E85D04]/10 flex items-center justify-center shrink-0">
                      <svg
                        className="w-5 h-5 text-[#E85D04]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Brake inspection</h4>
                      <p className="text-body text-sm">
                        Every 6-12 months depending on your riding. Regenerative
                        braking means brake pads last longer than petrol bikes.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#E85D04]/10 flex items-center justify-center shrink-0">
                      <svg
                        className="w-5 h-5 text-[#E85D04]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Software updates</h4>
                      <p className="text-body text-sm">
                        Free, done during service visits. Sometimes improves
                        range or adds features. Your bike gets better over time.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-body mt-8">
                We'll reminder you when it's time for service. We never invent
                work that isn't needed. Honest service keeps customers for life.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Responsibilities Split */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            <AnimatedSection animation="left">
              <div>
                <SectionHeading title="What's on you as the owner." />
                <ul className="space-y-4">
                  {[
                    {
                      title: "Keep battery above 20%",
                      desc: "When possible. Deep discharges aren't great for battery health.",
                    },
                    {
                      title: "Don't leave it dead for weeks",
                      desc: "If storing for a long period, leave it at 50-60% charge.",
                    },
                    {
                      title: "Report issues early",
                      desc: "A small problem today is easier to fix than a big problem next month.",
                    },
                    {
                      title: "Basic maintenance",
                      desc: "Tire pressure checks. Cleaning. Things you'd do for any vehicle.",
                    },
                    {
                      title: "Annual service visits",
                      desc: "Even if everything seems fine. Prevention is cheaper than repair.",
                    },
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-[#E85D04] mt-0.5 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                      <div>
                        <span className="font-medium text-[#F5F5F5]">
                          {item.title}
                        </span>
                        <p className="text-body text-sm mt-1">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right">
              <div>
                <SectionHeading title="What's on us." />
                <ul className="space-y-4">
                  {[
                    {
                      title: "Warranty coordination",
                      desc: "We handle all communication with Oben. You don't chase paperwork.",
                    },
                    {
                      title: "Service scheduling",
                      desc: "When it's time for a checkup, we'll remind you and find a convenient slot.",
                    },
                    {
                      title: "Genuine parts sourcing",
                      desc: "No aftermarket shortcuts. Original Oben parts only.",
                    },
                    {
                      title: "Honest diagnosis",
                      desc: "We tell you what's actually wrong. We never upsell unnecessary work.",
                    },
                    {
                      title: "Post-sale support",
                      desc: "Questions after the purchase? Call us. We don't disappear.",
                    },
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
                      <div>
                        <span className="font-medium text-[#F5F5F5]">
                          {item.title}
                        </span>
                        <p className="text-body text-sm mt-1">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Post-Purchase Relationship */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <div className="max-w-3xl">
              <SectionHeading title="The sale is the start, not the end." />
              <p className="text-body-lg mb-8">
                We don't disappear after delivery. You're not a transaction
                number. You're a rider in Asansol who we'll see at the showroom,
                at the market, at the traffic light.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                  <h4 className="font-semibold mb-3">
                    Questions about charging?
                  </h4>
                  <p className="text-body text-sm">
                    Call us. We'll walk you through it.
                  </p>
                </div>

                <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                  <h4 className="font-semibold mb-3">Concern about a sound?</h4>
                  <p className="text-body text-sm">
                    WhatsApp a video. We'll tell you if it's normal.
                  </p>
                </div>

                <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                  <h4 className="font-semibold mb-3">
                    Confused about the app?
                  </h4>
                  <p className="text-body text-sm">
                    Walk in. We'll set it up together.
                  </p>
                </div>

                <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                  <h4 className="font-semibold mb-3">Just want to say hi?</h4>
                  <p className="text-body text-sm">
                    We're here. Coffee's available.
                  </p>
                </div>
              </div>

              <p className="text-body mt-8">
                We're not a call center. We're not reading from scripts. We're
                down the road, and we want you riding happy.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Emergency Roadside */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="left">
              <div>
                <SectionHeading title="What if you're stranded?" />
                <p className="text-body mb-6">
                  It's rare with proper charging habits. In over a year of
                  sales, we've had exactly two roadside calls — both from riders
                  who ignored the low battery warning.
                </p>
                <p className="text-body mb-6">
                  But if it happens — call us. We'll coordinate pickup or tow
                  within Asansol. For highway breakdowns beyond our area, Oben's
                  roadside assistance kicks in.
                </p>
                <p className="text-body">
                  The bike has emergency contact info stored in the app. You're
                  never truly stranded.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right">
              <div className="p-8 bg-[#1C1C1F] rounded-2xl border border-[#27272A]">
                <h3 className="text-lg font-semibold mb-6">
                  Emergency protocol:
                </h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#E85D04]/10 flex items-center justify-center shrink-0 text-[#E85D04] font-semibold">
                      1
                    </span>
                    <span className="text-[#A1A1AA]">
                      Call SR Motors — we're your first point of contact
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#E85D04]/10 flex items-center justify-center shrink-0 text-[#E85D04] font-semibold">
                      2
                    </span>
                    <span className="text-[#A1A1AA]">
                      Within Asansol: we coordinate pickup
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#E85D04]/10 flex items-center justify-center shrink-0 text-[#E85D04] font-semibold">
                      3
                    </span>
                    <span className="text-[#A1A1AA]">
                      Outside Asansol: Oben roadside assistance activates
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#E85D04]/10 flex items-center justify-center shrink-0 text-[#E85D04] font-semibold">
                      4
                    </span>
                    <span className="text-[#A1A1AA]">
                      We follow up to ensure you're sorted
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-h2 mb-4">
                Ownership starts with a conversation.
              </h2>
              <p className="text-body mx-auto mb-8">
                Come see the motorcycle. Ask about service. Meet the team. Once
                you're confident, we'll handle the paperwork and delivery.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact" className="btn btn-primary">
                  Schedule a Visit
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
                <CTA variant="whatsapp" text="Message on WhatsApp" />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
};

export default Ownership;

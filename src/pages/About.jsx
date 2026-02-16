import { Link } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import SectionHeading from "../components/ui/SectionHeading";
import CTA from "../components/ui/CTA";
import AnimatedSection from "../components/ui/AnimatedSection";

const About = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <div className="max-w-3xl">
              <span className="text-[#E85D04] text-sm font-medium uppercase tracking-wider">
                About Us
              </span>
              <h1 className="text-h1 mt-3 mb-6">
                We're not a franchise.
                <br />
                <span className="text-[#A1A1AA]">We're from here.</span>
              </h1>
              <p className="text-body-lg">
                SR Motors started because Asansol needed an electric option that
                wasn't a gamble. Not a satellite showroom managed from somewhere
                else. A local business with local stakes.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Oben Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection animation="left">
              <div>
                <SectionHeading title="Why we chose Oben." />
                <p className="text-body mb-6">
                  We evaluated multiple EV brands. Oben stood out — not for
                  marketing promises, but for engineering decisions. The battery
                  placement. The motor design. The focus on real-world
                  performance over paper specs.
                </p>
                <p className="text-body mb-6">
                  When a brand spends more time on durability testing than
                  launch events, you know they're building for riders, not
                  headlines.
                </p>
                <p className="text-body">
                  That's the kind of partner we wanted. That's why we're
                  exclusive to Oben.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right">
              <div className="relative">
                <div className="aspect-square bg-[#1C1C1F] rounded-2xl flex items-center justify-center border border-[#27272A]">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#E85D04]/10 flex items-center justify-center">
                      <svg
                        className="w-10 h-10 text-[#E85D04]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                        />
                      </svg>
                    </div>
                    <p className="text-[#F5F5F5] font-semibold">
                      Authorized Partner
                    </p>
                    <p className="text-[#E85D04] text-sm mt-1">Oben Electric</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* What We Actually Do Section */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <SectionHeading title="Sales. Service. Support. Nothing else." />
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection animation="up" delay={100}>
              <div className="p-8 bg-[#141416] rounded-xl border border-[#27272A] h-full">
                <div className="w-12 h-12 mb-6 rounded-lg bg-[#E85D04]/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-[#E85D04]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
                    />
                  </svg>
                </div>
                <h3 className="text-h3 mb-3">Helping You Decide</h3>
                <p className="text-body text-sm">
                  No pressure. We answer every question until you're confident.
                  If the bike isn't right for you, we'll say so.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="up" delay={200}>
              <div className="p-8 bg-[#141416] rounded-xl border border-[#27272A] h-full">
                <div className="w-12 h-12 mb-6 rounded-lg bg-[#E85D04]/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-[#E85D04]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                    />
                  </svg>
                </div>
                <h3 className="text-h3 mb-3">Delivering Your Motorcycle</h3>
                <p className="text-body text-sm">
                  Clean paperwork. Proper registration. A thorough handover
                  where we explain everything — not a rushed goodbye.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="up" delay={300}>
              <div className="p-8 bg-[#141416] rounded-xl border border-[#27272A] h-full">
                <div className="w-12 h-12 mb-6 rounded-lg bg-[#E85D04]/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-[#E85D04]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-h3 mb-3">Keeping It Running</h3>
                <p className="text-body text-sm">
                  Genuine parts. Honest service. We never invent work that isn't
                  needed. When something goes wrong, we fix it — properly.
                </p>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection animation="fade" delay={400}>
            <p className="text-body mt-10">
              We don't do accessories. We don't do modifications. We don't chase
              every revenue stream. Focus means saying no to almost everything.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Who We Serve Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <AnimatedSection animation="left">
              <div>
                <SectionHeading title="Riders who've done the math." />
                <p className="text-body mb-6">
                  Our customers aren't chasing discounts. They're tired of
                  monthly fuel calculations. They want a motorcycle that makes
                  sense for the next five years, not just the next festival
                  sale.
                </p>
                <p className="text-body">
                  They've compared the running costs. They've thought about
                  maintenance cycles. They're not impulsive — they're
                  intentional. And they expect the same from us.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right">
              <div>
                <SectionHeading title="Things we refuse to do." />
                <ul className="space-y-4">
                  {[
                    "Push you toward a quick decision",
                    "Hide costs in the fine print",
                    "Disappear after the sale",
                    "Pretend electric is perfect for everyone",
                    "Use high-pressure sales tactics",
                    "Make promises we can't keep",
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
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                      <span className="text-[#A1A1AA]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Local Context Section */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <div className="max-w-3xl">
              <SectionHeading title="Built for Asansol's roads." />
              <p className="text-body-lg mb-6">
                We ride these roads. We know the traffic at Burnpur Crossing. We
                understand the parking at Sentrum Mall. We've navigated the
                monsoon-damaged stretches near GT Road.
              </p>
              <p className="text-body mb-6">
                When we say this motorcycle works here, we're not guessing.
                We're not reading from a spec sheet written in another city.
                We've tested it in the conditions you'll actually face.
              </p>
              <p className="text-body">
                That local knowledge isn't a marketing point — it's why we can
                answer your questions with confidence instead of corporate
                talking points.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Team Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <SectionHeading
            title="The people behind the showroom."
            subtitle="Not a call center. Not a franchise template. Real people who chose to build this."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {/* Placeholder team cards */}
            {[
              {
                role: "Founder",
                desc: "Started SR Motors to bring serious EV options to Asansol.",
              },
              {
                role: "Technical Lead",
                desc: "Knows the Rorr EZ Sigma inside out. Handles all service diagnostics.",
              },
              {
                role: "Customer Experience",
                desc: "Your first point of contact. Answers questions, schedules visits.",
              },
            ].map((member, index) => (
              <div
                key={index}
                className="p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A] text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#27272A] flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-[#71717A]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold mb-1">{member.role}</h3>
                <p className="text-[#71717A] text-sm">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-h2 mb-4">Ready to talk?</h2>
              <p className="text-body mx-auto mb-8">
                Schedule a visit. Come see the motorcycle. Ask every question
                you have. No pressure. No commitment required.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact" className="btn btn-primary">
                  Plan your visit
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
                <CTA variant="phone" text="Call us now" />
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
};

export default About;

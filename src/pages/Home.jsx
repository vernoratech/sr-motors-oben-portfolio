import { Link } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import SectionHeading from "../components/ui/SectionHeading";
import Card from "../components/ui/Card";
import CTA from "../components/ui/CTA";
import AnimatedSection from "../components/ui/AnimatedSection";

const Home = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Hero Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{ backgroundImage: "url(/images/rorr/rorr-hero.png)" }}
        />

        {/* Background Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-[#0A0A0B]/90 via-[#141416]/80 to-[#0A0A0B]/90" />

        {/* Subtle Grid Pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(to right, #27272A 1px, transparent 1px),
                              linear-gradient(to bottom, #27272A 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Accent Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E85D04] opacity-[0.03] blur-[150px] rounded-full" />

        <div className="container relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            {/* Badge */}
            <AnimatedSection animation="fade" delay={0}>
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-[#141416] border border-[#27272A] rounded-full">
                <div className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse" />
                <span className="text-sm text-[#A1A1AA]">
                  Authorized Oben Electric Partner
                </span>
              </div>
            </AnimatedSection>

            {/* Main Heading */}
            <AnimatedSection animation="up" delay={100}>
              <h1 className="text-display mb-6">
                The only electric motorcycle
                <br />
                <span className="text-[#E85D04]">studio in Asansol.</span>
              </h1>
            </AnimatedSection>

            {/* Subheading */}
            <AnimatedSection animation="up" delay={200}>
              <p className="text-body-lg max-w-2xl mx-auto mb-10">
                One brand. One motorcycle. Complete focus. SR Motors is an
                authorized Oben Electric partner, built to serve riders who've
                outgrown petrol.
              </p>
            </AnimatedSection>

            {/* CTAs */}
            <AnimatedSection animation="up" delay={300}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/rorr-ez-sigma"
                  className="btn btn-primary px-8 py-4 text-base"
                >
                  Explore Rorr EZ Sigma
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
                <Link
                  to="/contact"
                  className="btn btn-ghost px-8 py-4 text-base"
                >
                  Schedule a Visit
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#71717A]">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-linear-to-b from-[#71717A] to-transparent" />
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection animation="left">
              <div>
                <SectionHeading
                  title="We chose depth over breadth."
                  subtitle="Most dealers carry everything. We carry one thing — and we know it cold."
                />
                <p className="text-body mb-6">
                  Every question answered. Every concern addressed. No switching
                  between tabs to find out "if we have it." When you specialize,
                  you accumulate knowledge. That knowledge transfers to you.
                </p>
                <p className="text-body">
                  We didn't stumble into electric. We chose it. After evaluating
                  multiple brands and dozens of models, we picked Oben — not for
                  their marketing, but for their engineering decisions.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="right">
              <div className="relative img-zoom">
                <div className="aspect-1/1 rounded-2xl overflow-hidden border border-[#27272A]">
                  <img
                    src="/images/showroom/showroom-interior.png"
                    alt="SR Motors Showroom Interior"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative accent */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#E85D04]/10 rounded-2xl -z-10" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Single Product Focus Section */}
      <section className="section">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <AnimatedSection animation="up">
              <SectionHeading
                title="Why we only sell the Rorr EZ Sigma."
                align="center"
              />
            </AnimatedSection>

            <div className="grid sm:grid-cols-3 gap-6 mt-12">
              <AnimatedSection animation="scale" delay={100}>
                <div className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-[#E85D04]/10 flex items-center justify-center">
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
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    Complete Mastery
                  </h3>
                  <p className="text-body text-sm">
                    We know every bolt, every feature, every quirk. No guessing.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="scale" delay={200}>
                <div className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-[#E85D04]/10 flex items-center justify-center">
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
                        d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    Focused Support
                  </h3>
                  <p className="text-body text-sm">
                    One motorcycle means our entire service team specializes in
                    yours.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection animation="scale" delay={300}>
                <div className="p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-[#E85D04]/10 flex items-center justify-center">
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
                  <h3 className="text-lg font-semibold mb-2">Honest Advice</h3>
                  <p className="text-body text-sm">
                    No upselling. If it's not right for you, we'll say so.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Motorcycle Preview Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image Side */}
            <AnimatedSection animation="left" className="order-2 lg:order-1">
              <div className="relative img-zoom">
                <div className="aspect-4/3 rounded-2xl overflow-hidden border border-[#27272A]">
                  <img
                    src="/images/rorr/rorr-front.png"
                    alt="Oben Rorr EZ Sigma Electric Motorcycle"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-[#E85D04] rounded-full z-10">
                  <span className="text-xs font-semibold text-white">
                    OBEN ELECTRIC
                  </span>
                </div>
              </div>
            </AnimatedSection>

            {/* Content Side */}
            <AnimatedSection animation="right" className="order-1 lg:order-2">
              <div>
                <span className="text-[#E85D04] text-sm font-medium uppercase tracking-wider">
                  The Motorcycle
                </span>
                <h2 className="text-h1 mt-3 mb-6">Rorr EZ Sigma</h2>
                <p className="text-body-lg mb-6">
                  Designed for Indian city roads. Built for daily reality. Not a
                  concept vehicle. Not a compromise.
                </p>
                <p className="text-body mb-8">
                  The motorcycle you'll actually ride. Every day. To work, to
                  the market, to that evening chai. Silent. Smooth. Sensible.
                </p>

                <Link
                  to="/rorr-ez-sigma"
                  className="inline-flex items-center gap-2 text-[#E85D04] font-medium hover:gap-3 transition-all"
                >
                  See the full story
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
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Electric Reality Check Section */}
      <section className="section relative overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url(/images/rorr/rorr-city-ride.png)" }}
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#0A0A0B] via-[#0A0A0B]/90 to-transparent" />

        <div className="container relative z-10">
          <div className="max-w-3xl">
            <AnimatedSection animation="left">
              <SectionHeading title="Electric isn't the future. It's already working in Asansol." />
              <p className="text-body-lg mb-8">
                Riders are putting in 50-70 km daily. Charging at home
                overnight. Skipping petrol queues. Spending less on maintenance.
              </p>
              <p className="text-body mb-8">
                This isn't theory — it's happening two lanes away from you. Real
                riders. Real savings. Real convenience. No dramatic lifestyle
                changes required.
              </p>
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 gap-6 mt-12">
              <AnimatedSection animation="up" delay={100}>
                <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                  <div className="text-3xl font-bold text-[#E85D04] mb-2">
                    ₹500
                  </div>
                  <p className="text-[#A1A1AA] text-sm">
                    Average monthly running cost vs ₹5,000+ for petrol
                  </p>
                </div>
              </AnimatedSection>
              <AnimatedSection animation="up" delay={200}>
                <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
                  <div className="text-3xl font-bold text-[#E85D04] mb-2">
                    2-3 Days
                  </div>
                  <p className="text-[#A1A1AA] text-sm">
                    Between charges for typical daily commutes
                  </p>
                </div>
              </AnimatedSection>
            </div>

            <Link
              to="/why-electric"
              className="inline-flex items-center gap-2 mt-10 text-[#E85D04] font-medium hover:gap-3 transition-all"
            >
              The complete picture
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
          </div>
        </div>
      </section>

      {/* Trust Markers Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <AnimatedSection animation="up">
            <SectionHeading
              title="Find us. Follow us."
              subtitle="SR Motors is a real place with real people. We're not hiding behind a website."
            />
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {/* Authorized Partner */}
            <AnimatedSection animation="scale" delay={100}>
              <div className="p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A] text-center h-full">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#E85D04]/10 flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-[#E85D04]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold mb-1">Authorized Partner</h3>
                <p className="text-[#71717A] text-sm">
                  Oben Electric certified
                </p>
              </div>
            </AnimatedSection>

            {/* Location */}
            <AnimatedSection animation="scale" delay={200}>
              <div className="p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A] text-center h-full">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#E85D04]/10 flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-[#E85D04]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold mb-1">Asansol, WB</h3>
                <p className="text-[#71717A] text-sm">Near City Center</p>
              </div>
            </AnimatedSection>

            {/* Instagram */}
            <AnimatedSection animation="scale" delay={300}>
              <a
                href="https://instagram.com/oben.electric_asansol"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A] text-center hover:border-[#E85D04] transition-colors h-full"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#E85D04]/10 flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-[#E85D04]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-1">@oben.electric_asansol</h3>
                <p className="text-[#71717A] text-sm">Follow for updates</p>
              </a>
            </AnimatedSection>

            {/* Hours */}
            <AnimatedSection animation="scale" delay={400}>
              <div className="p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A] text-center h-full">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#E85D04]/10 flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-[#E85D04]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold mb-1">Open Now</h3>
                <p className="text-[#71717A] text-sm">Mon–Sat: 10AM–7PM</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Navigation Block Section */}
      <section className="section">
        <div className="container">
          <AnimatedSection animation="up">
            <SectionHeading
              title="Go deeper."
              subtitle="Explore what matters to you."
              align="center"
            />
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <AnimatedSection animation="up" delay={100}>
              <Card
                to="/about"
                title="About SR Motors"
                description="Who we are. Why we chose electric. What we stand for."
                icon={
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                }
              />
            </AnimatedSection>

            <AnimatedSection animation="up" delay={200}>
              <Card
                to="/rorr-ez-sigma"
                title="Rorr EZ Sigma"
                description="The full story. Design, performance, ownership."
                icon={
                  <svg
                    className="w-6 h-6"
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
                }
              />
            </AnimatedSection>

            <AnimatedSection animation="up" delay={300}>
              <Card
                to="/why-electric"
                title="Why Electric"
                description="The Asansol-specific case for electric motorcycles."
                icon={
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                }
              />
            </AnimatedSection>

            <AnimatedSection animation="up" delay={400}>
              <Card
                to="/ownership"
                title="Ownership & Support"
                description="What happens after you buy. Service, support, reality."
                icon={
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                }
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-sm bg-[#141416] border-t border-[#27272A]">
        <div className="container text-center py-16">
          <AnimatedSection animation="up">
            <h2 className="text-h2 mb-4">Ready to see it for yourself?</h2>
            <p className="text-body max-w-xl mx-auto mb-8">
              The best way to understand the Rorr EZ Sigma is to sit on it.
              Start it. Feel how quiet it is. We're here to answer questions —
              not to pressure you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <CTA variant="phone" text="Call Now" />
              <CTA variant="whatsapp" text="WhatsApp Us" />
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
};

export default Home;

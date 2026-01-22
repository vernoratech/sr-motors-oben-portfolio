import { Link } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import SectionHeading from "../components/ui/SectionHeading";

const ElectricScooters = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="section">
        <div className="container">
          <div className="max-w-3xl">
            <span className="text-[#E85D04] text-sm font-medium uppercase tracking-wider">
              Our Position
            </span>
            <h1 className="text-h1 mt-3 mb-6">
              We only sell electric.
              <br />
              <span className="text-[#A1A1AA]">Period.</span>
            </h1>
            <p className="text-body-lg">
              SR Motors doesn't carry petrol vehicles. Not because we hate them
              — but because we've made a deliberate choice. Electric is where we
              put our expertise, our service infrastructure, and our belief.
            </p>
          </div>
        </div>
      </section>

      {/* Why Motorcycles First */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeading title="Scooters are coming. But not yet." />
              <p className="text-body mb-6">
                Oben Electric is expanding its lineup. When they release a
                scooter that meets our standards — range that works, build
                quality that lasts — we'll carry it.
              </p>
              <p className="text-body mb-6">
                Until then, we'd rather wait than offer something we can't fully
                support. Quality over variety. Depth over breadth.
              </p>
              <p className="text-body">
                This is the same reason we only carry one motorcycle. We believe
                in knowing our product completely, not carrying everything and
                mastering nothing.
              </p>
            </div>

            <div className="p-8 bg-[#1C1C1F] rounded-2xl border border-[#27272A]">
              <h3 className="text-lg font-semibold mb-6">
                What we're waiting for:
              </h3>
              <ul className="space-y-4">
                {[
                  {
                    check: true,
                    text: "Range that handles real Asansol commutes",
                  },
                  { check: true, text: "Build quality proven over time" },
                  { check: true, text: "Service parts readily available" },
                  { check: true, text: "Oben's direct support and warranty" },
                  { check: false, text: "Coming soon from Oben Electric" },
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    {item.check ? (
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
                    ) : (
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
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    )}
                    <span
                      className={
                        item.check ? "text-[#A1A1AA]" : "text-[#FBBF24]"
                      }
                    >
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Recommendation */}
      <section className="section">
        <div className="container">
          <div className="max-w-3xl">
            <SectionHeading title="If you need two wheels now, consider the Rorr." />
            <p className="text-body mb-6">
              Many scooter-seekers find the Rorr EZ Sigma fits their needs.
              Similar price point. Easy to ride. Safe for new riders.
            </p>
            <p className="text-body mb-8">
              The Rorr is automatic — no gears, no clutch. If you can ride a
              scooter, you can ride the Rorr. The only difference is the seating
              position.
            </p>

            <div className="p-6 bg-[#141416] rounded-xl border border-[#27272A]">
              <h4 className="font-semibold mb-4">
                Why scooter riders often choose the Rorr:
              </h4>
              <ul className="space-y-3 text-sm">
                {[
                  "Automatic transmission — twist and go",
                  "Lower seat height than typical motorcycles",
                  "Light enough for confident handling",
                  "Storage under the seat for bags",
                  "Same electric simplicity as scooters",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg
                      className="w-4 h-4 text-[#E85D04] mt-0.5 shrink-0"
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
                    <span className="text-[#A1A1AA]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/rorr-ez-sigma"
              className="inline-flex items-center gap-2 mt-8 text-[#E85D04] font-medium hover:gap-3 transition-all"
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
          </div>
        </div>
      </section>

      {/* Stay Informed */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <SectionHeading
              title="Want to know when scooters arrive?"
              align="center"
            />
            <p className="text-body mx-auto mb-8">
              Follow us on Instagram. When Oben launches something we believe
              in, we'll announce it there first. No spam contacts, no email
              lists — just a follow.
            </p>

            <a
              href="https://instagram.com/oben.electric_asansol"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-linear-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] rounded-lg font-medium text-white hover:opacity-90 transition-opacity"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
              </svg>
              Follow @oben.electric_asansol
            </a>
          </div>
        </div>
      </section>

      {/* Electric Commitment */}
      <section className="section">
        <div className="container">
          <div className="max-w-3xl">
            <SectionHeading title="Electric isn't a category for us. It's the whole business." />
            <p className="text-body-lg mb-6">
              When you buy from SR Motors, you're not buying from a dealer
              experimenting with EVs on the side. You're buying from a business
              that bet everything on electric — and knows it deeply.
            </p>
            <p className="text-body mb-6">
              Our entire service setup is for electric vehicles. Our entire
              knowledge base is electric. Our entire future is electric.
            </p>
            <p className="text-body">
              That focus is why we can support you properly. We're not splitting
              attention between petrol engines and electric motors. We're all
              in.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-sm bg-[#141416] border-t border-[#27272A]">
        <div className="container text-center py-16">
          <h2 className="text-h2 mb-4">Ready to explore what we do have?</h2>
          <p className="text-body max-w-xl mx-auto mb-8">
            The Rorr EZ Sigma might surprise you. Come see it, ride it, and
            decide if it fits your needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/rorr-ez-sigma" className="btn btn-primary">
              See the Rorr EZ Sigma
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
            <Link to="/contact" className="btn btn-ghost">
              Schedule a Visit
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ElectricScooters;

import PageLayout from "../components/layout/PageLayout";
import SectionHeading from "../components/ui/SectionHeading";
import CTA from "../components/ui/CTA";

const Contact = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="section">
        <div className="container">
          <div className="max-w-3xl">
            <span className="text-[#E85D04] text-sm font-medium uppercase tracking-wider">
              Visit Us
            </span>
            <h1 className="text-h1 mt-3 mb-6">Come see it for yourself.</h1>
            <p className="text-body-lg">
              The best way to understand the Rorr EZ Sigma is to sit on it.
              Start it. Feel how quiet it is. We're here to answer questions —
              not to pressure you into anything.
            </p>
          </div>
        </div>
      </section>

      {/* Location & Contact Grid */}
      <section className="section-sm bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Location Details */}
            <div>
              <SectionHeading title="Where to find us." />

              <div className="p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A] mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#E85D04]/10 flex items-center justify-center shrink-0">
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
                  <div>
                    <h3 className="font-semibold mb-2">SR Motors</h3>
                    <address className="not-italic text-[#A1A1AA] leading-relaxed">
                      Main Road, Asansol
                      <br />
                      West Bengal, India
                      <br />
                      <span className="text-[#71717A]">Near City Center</span>
                    </address>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="aspect-video bg-[#1C1C1F] rounded-xl border border-[#27272A] flex items-center justify-center">
                <div className="text-center">
                  <svg
                    className="w-12 h-12 mx-auto text-[#71717A] mb-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                  <p className="text-[#71717A] text-sm">Google Maps Embed</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E85D04] text-sm hover:underline mt-2 inline-block"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              {/* Parking Info */}
              <div className="mt-6 p-4 bg-[#1C1C1F] rounded-lg border border-[#27272A]">
                <div className="flex items-center gap-2 text-sm">
                  <svg
                    className="w-4 h-4 text-[#22C55E]"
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
                    Free parking available in front of showroom
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Methods */}
            <div>
              <SectionHeading title="Reach out." />

              <div className="space-y-4">
                {/* Phone */}
                <a
                  href="tel:+919876543210"
                  className="block p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A] hover:border-[#E85D04] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#E85D04] flex items-center justify-center shrink-0">
                      <svg
                        className="w-7 h-7 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Call us directly</h3>
                      <p className="text-[#E85D04] text-lg font-medium">
                        +91 98765 43210
                      </p>
                      <p className="text-[#71717A] text-sm mt-1">
                        Fastest way to get answers
                      </p>
                    </div>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A] hover:border-[#22C55E] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#22C55E] flex items-center justify-center shrink-0">
                      <svg
                        className="w-7 h-7 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">
                        Message on WhatsApp
                      </h3>
                      <p className="text-[#22C55E] font-medium">Chat with us</p>
                      <p className="text-[#71717A] text-sm mt-1">
                        Response within hours
                      </p>
                    </div>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com/oben.electric_asansol"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-6 bg-[#1C1C1F] rounded-xl border border-[#27272A] hover:border-[#E85D04] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-linear-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] flex items-center justify-center shrink-0">
                      <svg
                        className="w-7 h-7 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">
                        Follow on Instagram
                      </h3>
                      <p className="text-[#F5F5F5] font-medium">
                        @oben.electric_asansol
                      </p>
                      <p className="text-[#71717A] text-sm mt-1">
                        Updates, demos, community
                      </p>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Hours */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading title="When we're open." />

              <div className="space-y-4">
                <div className="flex justify-between items-center py-4 border-b border-[#27272A]">
                  <span className="text-[#A1A1AA]">Monday – Friday</span>
                  <span className="font-medium">10:00 AM – 7:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-4 border-b border-[#27272A]">
                  <span className="text-[#A1A1AA]">Saturday</span>
                  <span className="font-medium">10:00 AM – 7:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-4 border-b border-[#27272A]">
                  <span className="text-[#A1A1AA]">Sunday</span>
                  <span className="font-medium text-[#71717A]">
                    By appointment
                  </span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-[#141416] rounded-lg border border-[#27272A]">
                <div className="flex items-center gap-2 text-sm">
                  <svg
                    className="w-4 h-4 text-[#FBBF24]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-[#A1A1AA]">
                    <strong className="text-[#F5F5F5]">Tip:</strong> Weekday
                    mornings are usually quieter for detailed conversations.
                  </span>
                </div>
              </div>
            </div>

            <div>
              <SectionHeading title="What happens when you walk in." />
              <p className="text-body mb-6">
                No salesperson jumping at you. We'll greet you, ask what you're
                looking for, and then let you explore.
              </p>
              <p className="text-body mb-6">
                When you're ready to talk, we're here. When you're ready to
                ride, we'll hand you the key. No pressure. No clock ticking.
              </p>
              <p className="text-body">
                If you just want to look around without conversation, that's
                fine too. We understand browsing is part of the process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Test Ride Section */}
      <section className="section bg-[#141416]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading title="Test rides are encouraged." />
              <p className="text-body mb-6">
                Bring a valid license. We'll check you out on the controls, and
                then you ride — actually ride, not a parking lot loop.
              </p>
              <p className="text-body mb-6">
                Test it in real traffic. That's the only way to know. Feel the
                instant torque. Notice how quiet it is at the signal. Experience
                the regenerative braking.
              </p>
              <p className="text-body">
                Most people make their decision during the test ride. Not
                because we sell hard — but because the bike speaks for itself.
              </p>
            </div>

            <div className="p-8 bg-[#1C1C1F] rounded-2xl border border-[#27272A]">
              <h3 className="text-lg font-semibold mb-6">What to bring:</h3>
              <ul className="space-y-4">
                {[
                  {
                    item: "Valid driving license",
                    note: "Two-wheeler license required",
                  },
                  {
                    item: "15-20 minutes",
                    note: "For controls explanation + ride",
                  },
                  { item: "Questions", note: "The more specific, the better" },
                  {
                    item: "A curious mindset",
                    note: "First-timer? Great. We love explaining.",
                  },
                ].map((requirement, index) => (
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
                      <span className="text-[#F5F5F5]">{requirement.item}</span>
                      <p className="text-[#71717A] text-sm">
                        {requirement.note}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-h2 mb-4">Ready to visit?</h2>
            <p className="text-body mx-auto mb-10">
              Call ahead if you want us to have the bike ready for a test ride.
              Or just walk in — we're almost always ready.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <CTA variant="phone" text="Call Now" />
              <CTA variant="whatsapp" text="WhatsApp Us" />
            </div>

            {/* Quick Contact Bar */}
            <div className="inline-flex flex-wrap items-center justify-center gap-6 p-6 bg-[#141416] rounded-xl border border-[#27272A]">
              <div className="flex items-center gap-2 text-sm">
                <svg
                  className="w-4 h-4 text-[#E85D04]"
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
                </svg>
                <span className="text-[#A1A1AA]">Asansol, West Bengal</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <svg
                  className="w-4 h-4 text-[#E85D04]"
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
                <span className="text-[#A1A1AA]">Mon–Sat: 10AM–7PM</span>
              </div>
              <a
                href="https://instagram.com/oben.electric_asansol"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#E85D04] transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
                </svg>
                @oben.electric_asansol
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;

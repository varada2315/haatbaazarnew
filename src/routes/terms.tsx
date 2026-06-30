import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — The Haat Bazar" },
      { name: "description", content: "Terms of service governing the use of The Haat Bazar's website and services." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <section className="pt-32 pb-24 bg-[#0a0a0a] text-white/90 min-h-screen">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="label-eyebrow">Legal</div>
        <h1 className="mt-3 font-display text-5xl font-bold text-white">Terms of Service</h1>
        <p className="mt-3 text-white/60 text-sm">Last updated: June 2026</p>

        <div className="mt-10 space-y-8 text-white/70 leading-relaxed">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">1. Introduction</h2>
            <p className="mt-3">
              Welcome to The Haat Bazar. By accessing or using our website and visiting our retail store
              in Bijni, Assam, you agree to be bound by these Terms of Service. If you do not agree, please
              do not use our services.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-white">2. Use of Site</h2>
            <p className="mt-3">
              This website is provided to share information about our shop, products, and offers. You agree
              to use the site only for lawful purposes and in a way that does not infringe the rights of, or
              restrict or inhibit the use of, this site by any third party.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-white">3. Products & Pricing</h2>
            <p className="mt-3">
              We strive to display accurate product information and pricing. However, in-store availability
              and prices are final and may differ from time to time. All purchases are completed in person at
              our store.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-white">4. Intellectual Property</h2>
            <p className="mt-3">
              All content on this website, including text, logos, and images, is the property of The Haat
              Bazar or its licensors and is protected by applicable laws.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-white">5. Limitation of Liability</h2>
            <p className="mt-3">
              The Haat Bazar shall not be liable for any indirect, incidental, or consequential damages
              arising out of the use of this website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-white">6. Contact for Queries</h2>
            <p className="mt-3">
              For any questions regarding these terms, please reach out at{" "}
              <a className="text-[#e85c1a] hover:text-[#ff7a3d] font-semibold transition-colors" href="mailto:thehaatbazar@gmail.com">
                thehaatbazar@gmail.com
              </a>{" "}or call{" "}
              <a className="text-[#e85c1a] hover:text-[#ff7a3d] font-semibold transition-colors" href="tel:+917002211718">
                +91 70022 11718
              </a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

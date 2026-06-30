import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — The Haat Bazar" },
      { name: "description", content: "How The Haat Bazar handles and protects your personal information." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <section className="pt-32 pb-24 bg-[#0a0a0a] text-white/90 min-h-screen">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="label-eyebrow">Legal</div>
        <h1 className="mt-3 font-display text-5xl font-bold text-white">Privacy Policy</h1>
        <p className="mt-3 text-white/60 text-sm">Last updated: June 2026</p>

        <div className="mt-10 space-y-8 text-white/70 leading-relaxed">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">1. Introduction</h2>
            <p className="mt-3">
              The Haat Bazar respects your privacy. This policy explains what information we collect from
              you, how we use it, and the steps we take to keep it safe.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-white">2. Information We Collect</h2>
            <p className="mt-3">
              When you contact us via our website form, email, phone, or WhatsApp, we may collect your name,
              phone number, email address, and any details you share in your message.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-white">3. How We Use Your Data</h2>
            <p className="mt-3">
              Your information is used only to respond to your enquiries, share details about products and
              offers, and improve our service. We do not sell or rent your personal information to anyone.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-white">4. Privacy of Data</h2>
            <p className="mt-3">
              We take reasonable steps to protect your information from unauthorised access. However, no
              method of transmission over the internet is 100% secure, and we cannot guarantee absolute
              security.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-white">5. Third-Party Services</h2>
            <p className="mt-3">
              Our site may link to third-party services (Google Maps, WhatsApp, Instagram). Their use of
              your data is governed by their respective privacy policies.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-white">6. Contact for Queries</h2>
            <p className="mt-3">
              For privacy-related questions, please reach out at{" "}
              <a className="text-[#e85c1a] hover:text-[#ff7a3d] font-semibold transition-colors" href="mailto:thehaatbazar@gmail.com">
                thehaatbazar@gmail.com
              </a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

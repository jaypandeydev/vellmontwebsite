import React from 'react';
import { motion } from 'framer-motion';
import Nav from '@/components/redesign/Nav';
import Footer from '@/components/redesign/Footer';
import Seo from '@/components/redesign/Seo';
import { typography } from '@/components/redesign/tokens';

const LAST_UPDATED = 'December 2026';

function SectionLabel({ left, right }) {
  return (
    <div className="flex justify-between items-baseline mb-4">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8F8AA0]">
        {left}
      </div>
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8F8AA0]">
        {right}
      </div>
    </div>
  );
}

function Section({ id, label, count, title, children }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      className="px-5 md:px-10 lg:px-20 pb-8"
    >
      <SectionLabel left={label} right={count} />
      <h2 className={`${typography.sectionHeading} mb-3 text-[#1E1A3D]`}>
        {title}
      </h2>
      <div className="max-w-[760px] text-[14px] leading-[1.7] text-[#4B4762] space-y-3">
        {children}
      </div>
    </motion.section>
  );
}

const linkClass = 'underline underline-offset-4 text-[#5848F8] hover:text-[#3B2AD6] transition-colors';

const PrivacyPolicyPage = () => {
  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#1E1A3D] font-sans antialiased">
      <Seo
        title="Privacy Policy — Vellmont Services"
        description="How Vellmont Services collects, uses, and protects information from visitors and customers across our website and products."
        canonical="https://vellmontservices.com/privacy-policy"
        image="https://res.cloudinary.com/dzdaksuzp/image/upload/v1750354259/Vellmont_final_logo_Png_isk7ol.png"
      />
      <Nav />

      <section className="px-5 md:px-10 lg:px-20 pt-8 md:pt-12 pb-6">
        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B667E]">
          <span>PRIVACY POLICY</span>
          <span>LAST UPDATED · {LAST_UPDATED}</span>
        </div>
        <h1 className={`${typography.displayHeadline} max-w-[640px] mb-5 text-[#1E1A3D]`}>
          How we handle your{' '}
          <span className={typography.italicAccent}>data</span>
          <span className="text-[#1E1A3D]">.</span>
        </h1>
        <p className="text-[15px] leading-[1.6] text-[#4B4762] max-w-[680px]">
          This policy explains what information Vellmont Services collects, how
          we use it, who we share it with, and what control you have over it.
          It applies to vellmontservices.com and the products listed on the
          homepage.
        </p>
      </section>

      <Section id="who-we-are" label="── 01 · WHO WE ARE ────────" count="01/08 ──" title="Who we are">
        <p>
          Vellmont Services is operated by <strong>Vellmont Services Private
          Limited</strong> (registered in India, formerly Vellmont Services OPC
          Private Limited) and <strong>VELLMONT IT SERVICES
          L.L.C</strong> (registered in the UAE). When this policy refers to
          &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;, it refers to both entities collectively.
          Contact details are at the bottom of this page.
        </p>
      </Section>

      <Section id="what-we-collect" label="── 02 · DATA WE COLLECT ───" count="02/08 ──" title="What we collect">
        <p>We collect only what we need to run the site and respond to you:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>Information you give us:</strong> name, email, message
            content, and any other details you submit through our contact
            form, email, or phone.
          </li>
          <li>
            <strong>Job applications:</strong> if you apply through our
            careers page, the details you enter (name, contact details,
            location, role and brand preference, experience, skills, notice
            period, optional links and introduction), your CV, and the
            recruitment campaign that brought you to the page. Astrologer
            applicants may also share specialisations, consultation languages
            and availability. We do not ask for ID numbers, bank details or
            other sensitive documents.
          </li>
          <li>
            <strong>Information collected automatically:</strong> standard web
            server logs (IP address, user agent, referrer, timestamps) for
            security and debugging.
          </li>
          <li>
            <strong>Cookies:</strong> only essential cookies required for the
            site to function. We do not currently use third-party analytics
            or advertising cookies on vellmontservices.com.
          </li>
        </ul>
      </Section>

      <Section id="how-we-use" label="── 03 · HOW WE USE IT ─────" count="03/08 ──" title="How we use it">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>To respond to inquiries you send us.</li>
          <li>To deliver the services you request.</li>
          <li>
            To consider job applicants for current and future roles across
            Vellmont Services, Astropage and MedQuePMS, with your consent.
          </li>
          <li>To improve the site and our products.</li>
          <li>To meet legal, accounting, and regulatory obligations.</li>
        </ul>
      </Section>

      <Section id="third-parties" label="── 04 · THIRD PARTIES ─────" count="04/08 ──" title="Third-party services">
        <p>
          Some pages load resources from third-party providers, which may set
          cookies or log requests under their own terms:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Google Fonts — for typography (Fraunces, Inter, JetBrains Mono).</li>
          <li>Cloudinary — for hosting our logo and images.</li>
          <li>Caddy / our VPS host — for serving the site.</li>
          <li>Calendly — when you book a demo through our site.</li>
        </ul>
        <p>
          We do not sell your personal information to third parties.
        </p>
      </Section>

      <Section id="retention" label="── 05 · RETENTION ─────────" count="05/08 ──" title="How long we keep data">
        <p>
          We retain contact-form submissions and email correspondence for as
          long as needed to respond and for a reasonable record-keeping
          period afterward (typically up to 24 months). Server logs are
          rotated within 30 days unless retained for a specific security
          investigation. Job applications and CVs are kept while we consider
          you for current and future roles (typically up to 24 months) and
          are visible only to the hiring team; email{' '}
          <a href="mailto:support@vellmontservices.com" className={linkClass}>support@vellmontservices.com</a>{' '}
          with your application reference to have them deleted sooner.
        </p>
      </Section>

      <Section id="rights" label="── 06 · YOUR RIGHTS ───────" count="06/08 ──" title="Your rights">
        <p>
          Subject to applicable law (including India&rsquo;s Digital Personal Data
          Protection Act and the UAE PDPL, and where relevant the EU GDPR),
          you have the right to:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Access the personal data we hold about you.</li>
          <li>Correct inaccurate data.</li>
          <li>Request deletion of your data, subject to legal exceptions.</li>
          <li>Withdraw consent where processing is based on consent.</li>
          <li>Lodge a complaint with the relevant data-protection authority.</li>
        </ul>
        <p>
          To exercise any of these rights, email{' '}
          <a href="mailto:support@vellmontservices.com" className={linkClass}>support@vellmontservices.com</a>.
        </p>
      </Section>

      <Section id="security" label="── 07 · SECURITY ──────────" count="07/08 ──" title="Security">
        <p>
          We use HTTPS for all site traffic and follow industry-standard
          practices to protect the data we hold. No system is perfectly
          secure; if you believe your data has been affected, please contact
          us immediately.
        </p>
      </Section>

      <Section id="changes-and-contact" label="── 08 · CHANGES & CONTACT ─" count="08/08 ──" title="Changes to this policy & contact">
        <p>
          We may update this policy from time to time. The &ldquo;Last updated&rdquo;
          date at the top of the page reflects the most recent revision.
        </p>
        <p>
          Questions about this policy or our data practices? Reach us at:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            Email:{' '}
            <a href="mailto:support@vellmontservices.com" className={linkClass}>support@vellmontservices.com</a>
          </li>
          <li>India office: WeWork Rajapushpa Summit, Financial District, Hyderabad, Telangana 500032</li>
          <li>UAE office: Office 2203-154, 22nd Floor, The Court Tower, Al Mustaqbal Street, Business Bay, Dubai</li>
        </ul>
      </Section>

      <Footer />
    </main>
  );
};

export default PrivacyPolicyPage;

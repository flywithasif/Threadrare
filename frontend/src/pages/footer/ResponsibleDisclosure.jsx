import React from "react";

const reportingSteps = [
  {
    number: "01",
    title: "Identify the issue",
    description:
      "Observe a potential security weakness without accessing information that does not belong to you or disrupting any service.",
  },
  {
    number: "02",
    title: "Document your findings",
    description:
      "Record the affected URL, vulnerability type, steps to reproduce, potential impact and any relevant non-sensitive evidence.",
  },
  {
    number: "03",
    title: "Report it privately",
    description:
      "Send your findings to our designated contact channel. Please do not publish technical details or share them publicly before coordinating with us.",
  },
  {
    number: "04",
    title: "Allow us to review",
    description:
      "Our team will review the information, request clarification if needed and work towards understanding and addressing any confirmed issue.",
  },
];

const prohibited = [
  "Accessing, modifying, downloading or exposing another person's private information.",
  "Disrupting services, including denial-of-service testing or actions that affect availability.",
  "Using phishing, social engineering, impersonation or physical intrusion.",
  "Attempting to access accounts, systems or data without permission.",
  "Installing malware, maintaining unauthorized access or changing system data.",
  "Conducting automated scans or tests that create excessive traffic or affect other users.",
  "Publicly disclosing an unpatched vulnerability or sharing sensitive technical details without coordination.",
];

const reportDetails = [
  "Your name or preferred researcher identity and contact email.",
  "The affected website URL, page or service.",
  "A clear description of the suspected vulnerability.",
  "Steps required to reproduce the issue safely.",
  "Potential security impact and affected functionality.",
  "Screenshots or other relevant evidence with personal data redacted.",
  "Suggested remediation, if you have one.",
];

export default function ResponsibleDisclosure() {
  const email = "info@threadrare.com";
  const subject = encodeURIComponent("Confidential Security Vulnerability Report");

  return (
    <main className="bg-[#fbf9f6] text-[#24221f]">

      {/* HERO */}
      <section className="overflow-hidden border-b border-[#e9e3da]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-20 lg:py-28">

          <div className="max-w-[680px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#a1845f]">
              Security & trust
            </p>

            <h1 className="mt-7 font-serif text-[clamp(3.3rem,7vw,6.6rem)] leading-[0.98] tracking-[-0.055em]">
              Responsible
              <br />
              <span className="italic text-[#a1845f]">disclosure.</span>
            </h1>

            <p className="mt-8 max-w-[490px] text-sm leading-8 text-[#77716a] sm:text-[15px]">
              We appreciate the security community's role in helping make
              digital experiences safer. If you discover a potential
              vulnerability in THREADRARE, we encourage you to report it
              privately and responsibly.
            </p>

            <a
              href={`mailto:${email}?subject=${subject}`}
              className="mt-10 inline-flex items-center gap-8 bg-[#24221f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#a1845f]"
            >
              Report a vulnerability <span className="text-base">↗</span>
            </a>

            <p className="mt-5 text-[10px] uppercase tracking-[0.15em] text-[#9a938a]">
              PRIVATE REPORTING. RESPONSIBLE RESEARCH.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[550px]">
            <div className="absolute -right-4 -top-4 h-28 w-28 border border-[#c9b89f]" />
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e1d7]">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=85"
                alt="Digital security and technology"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#f1ece5] px-7 py-5">
              <p className="font-serif text-2xl italic text-[#8d7557]">
                Security through collaboration.
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#77716a]">
                The responsible approach
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              Our commitment
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              A safer experience starts with transparency.
            </h2>
          </div>

          <div className="max-w-[680px]">
            <p className="text-[15px] leading-8 text-[#716c65]">
              Protecting customer information and maintaining the integrity
              of our digital services are important responsibilities.
              Responsible disclosure gives security researchers a clear
              way to bring potential issues to our attention.
            </p>
            <p className="mt-6 text-[15px] leading-8 text-[#716c65]">
              This page explains how to report a suspected vulnerability,
              what information to include and the boundaries we ask
              researchers to respect while conducting security research.
            </p>
          </div>

        </div>
      </section>

      {/* REPORTING PROCESS */}
      <section className="bg-[#f1ede7]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-28">

          <div className="max-w-[650px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              The reporting process
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              How to report a security issue.
            </h2>
            <p className="mt-5 text-sm leading-8 text-[#77716a]">
              A clear, private and reproducible report helps us understand
              the issue and evaluate the appropriate next steps.
            </p>
          </div>

          <div className="mt-14 grid border-t border-[#d9d0c5] md:grid-cols-2">
            {reportingSteps.map((item) => (
              <article
                key={item.number}
                className="border-b border-[#d9d0c5] py-9 md:pr-12 md:odd:border-r md:odd:pr-12 md:even:pl-12"
              >
                <span className="text-[11px] tracking-[0.2em] text-[#a1845f]">
                  {item.number}
                </span>
                <h3 className="mt-6 font-serif text-2xl">{item.title}</h3>
                <p className="mt-4 max-w-[460px] text-[13px] leading-7 text-[#817a71]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* REPORT CONTENT */}
      <section className="mx-auto grid max-w-[1440px] gap-12 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:gap-24 lg:px-20 lg:py-32">

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
            Help us investigate
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
            What your report should include.
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#77716a]">
            Please provide enough information for our team to understand
            and safely reproduce the reported issue. Do not include
            passwords, payment details, personal customer information
            or other sensitive data in your report.
          </p>

          <a
            href={`mailto:${email}?subject=${subject}`}
            className="mt-9 inline-flex items-center gap-6 border border-[#24221f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:bg-[#24221f] hover:text-white"
          >
            Email security report <span>↗</span>
          </a>
        </div>

        <div className="border-t border-[#ded7cd]">
          {reportDetails.map((item, index) => (
            <div
              key={item}
              className="flex gap-5 border-b border-[#ded7cd] py-5"
            >
              <span className="pt-1 text-[10px] tracking-[0.15em] text-[#a1845f]">
                0{index + 1}
              </span>
              <p className="text-sm leading-7 text-[#716c65]">{item}</p>
            </div>
          ))}
        </div>

      </section>

      {/* TESTING BOUNDARIES */}
      <section className="bg-[#f1ede7]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-28">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
                Research boundaries
              </p>
              <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
                Keep testing safe and respectful.
              </h2>
              <p className="mt-6 text-sm leading-8 text-[#77716a]">
                Security research must not compromise customer privacy,
                system availability or the integrity of our services.
                Only perform testing that you are legally authorised to do.
              </p>
            </div>

            <div className="border-t border-[#d9d0c5]">
              {prohibited.map((item, index) => (
                <div
                  key={item}
                  className="flex gap-5 border-b border-[#d9d0c5] py-5"
                >
                  <span className="pt-1 text-[10px] tracking-[0.15em] text-[#a1845f]">
                    0{index + 1}
                  </span>
                  <p className="text-sm leading-7 text-[#716c65]">{item}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* COORDINATED DISCLOSURE */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              After submission
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Coordinated disclosure.
            </h2>
          </div>

          <div className="max-w-[680px] space-y-6 text-sm leading-8 text-[#77716a]">
            <p>
              We will review the report and may contact you if additional
              information is needed. Acknowledgement and investigation
              timelines may depend on the nature, severity and complexity
              of the issue.
            </p>
            <p>
              If a vulnerability is confirmed, we will assess its impact
              and consider appropriate remediation. We ask researchers
              to keep the report confidential while the issue is being
              investigated and addressed.
            </p>
            <p>
              Please coordinate any proposed public disclosure with
              THREADRARE first. We will discuss an appropriate disclosure
              approach after assessing the issue and any remediation.
            </p>
          </div>

        </div>
      </section>

      {/* REWARDS / SCOPE NOTICE */}
      <section className="px-6 pb-24 sm:px-10 lg:px-20 lg:pb-28">
        <div className="mx-auto max-w-[1200px] border border-[#ded7cd] bg-[#f8f5f0] p-7 sm:p-12">

          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
            Important information
          </p>

          <h2 className="mt-5 font-serif text-3xl sm:text-4xl">
            A responsible reporting channel, not a bug bounty programme.
          </h2>

          <p className="mt-5 max-w-[850px] text-sm leading-8 text-[#77716a]">
            This policy provides a channel for reporting potential
            vulnerabilities. It does not establish a paid bug bounty
            programme, promise financial rewards, grant permission to
            access systems or data, or create a contractual safe-harbour
            arrangement. Any testing must be independently authorised
            and comply with applicable laws.
          </p>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#24221f] px-6 py-24 text-center text-[#fbf9f6] sm:px-10 lg:py-32">

        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c1a47e]">
          Help us improve
        </p>

        <h2 className="mx-auto mt-6 max-w-[820px] font-serif text-4xl leading-tight sm:text-6xl">
          Found something that needs our attention?
        </h2>

        <p className="mx-auto mt-7 max-w-[490px] text-sm leading-8 text-[#bcb5ac]">
          Send a confidential report to our contact email with the
          information needed to understand your findings.
        </p>

        <a
          href={`mailto:${email}?subject=${subject}`}
          className="mt-10 inline-flex items-center gap-8 bg-[#c1a47e] px-8 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#24221f] transition hover:bg-[#e0c8a7]"
        >
          Report a vulnerability <span className="text-base">↗</span>
        </a>

        <p className="mt-6 text-xs text-[#a9a198]">{email}</p>
      </section>

    </main>
  );
}

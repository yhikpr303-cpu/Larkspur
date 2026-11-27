import { createFileRoute } from "@tanstack/react-router";
import heroBrief from "@/assets/hero-brief.jpg";
import { EnquiryForm } from "@/components/enquiry-form";
import {
  ActionLink,
  NumberedRow,
  ResultCard,
  Rule,
  Section,
  SectionLabel,
  SITE,
  TextLink,
} from "@/components/editorial";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Larkspur — Marketing that earns its keep" },
      {
        name: "description",
        content:
          "We help small and mid-size businesses reach the right people and turn that attention into revenue you can trace. Plain English, honest reporting.",
      },
      { property: "og:title", content: "Larkspur — Marketing that earns its keep" },
      {
        property: "og:description",
        content:
          "Strategy, search, ads, content and reporting for small and mid-size businesses — planned in plain English and measured monthly.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="shell grid grid-cols-12 gap-8 pb-16 pt-14 lg:pt-20">
        <div className="col-span-12 lg:col-span-7 lg:pr-10">
          <div className="rise eyebrow flex items-center gap-2 text-accent">
            <span>{SITE.tagline}</span>
            <span className="h-px w-10 bg-accent/40" />
          </div>
          <h1
            className="rise mt-5 font-display text-[clamp(44px,6vw,76px)] font-semibold leading-[0.98] tracking-tight text-balance"
            style={{ animationDelay: "60ms" }}
          >
            Marketing that earns its keep.
          </h1>
          <p
            className="rise mt-6 max-w-[46ch] text-[17px] leading-relaxed text-ink-soft text-pretty"
            style={{ animationDelay: "120ms" }}
          >
            We help small and mid-size businesses reach the right people, and turn that attention
            into revenue you can actually trace back to a decision.
          </p>
          <div
            className="rise mt-8 flex flex-wrap items-center gap-5"
            style={{ animationDelay: "180ms" }}
          >
            <ActionLink to="/contact">Book a short call</ActionLink>
            <TextLink to="/services">See how we work</TextLink>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-5">
          <img
            src={heroBrief}
            alt="A printed marketing brief, a notebook and a pen laid out on a light oak desk"
            width={1008}
            height={1200}
            className="h-[420px] w-full border border-hairline object-cover lg:h-full"
          />
        </div>
      </section>

      <Rule className="draw" />

      <Section index="01" eyebrow="Services" title="What we do">
        <NumberedRow
          index="01"
          title="Positioning"
          blurb="Find the one thing you can own, and say it the same way everywhere."
          to="/services"
        />
        <NumberedRow
          index="02"
          title="Content"
          blurb="A steady rhythm of writing, pages and posts that pull in the right people."
          to="/services"
        />
        <NumberedRow
          index="03"
          title="Paid & email"
          blurb="Ads and email you can measure, kept to a budget that makes sense."
          to="/services"
        />
      </Section>

      <Rule className="draw" />

      <Section index="02" eyebrow="Programmes" title="How we work together">
        <NumberedRow
          index="04"
          title="Launch Sprint"
          blurb="Eight weeks to take a new product or service from plan to first campaign."
          to="/programmes"
          meta="8 weeks"
        />
        <NumberedRow
          index="05"
          title="Growth Partner"
          blurb="Ongoing planning and hands-on delivery for teams that want a partner, not a vendor."
          to="/programmes"
          meta="Quarterly"
        />
        <NumberedRow
          index="06"
          title="In-House Build"
          blurb="Four weeks of workshops that leave your own team able to run marketing without us."
          to="/programmes"
          meta="4 weeks"
        />
      </Section>

      <Rule className="draw" />

      <Section index="03" eyebrow="Results" title="Success stories" bordered={false}>
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal>
            <ResultCard
              figure="+38%"
              caption="inbound leads · 6 months"
              to="/success-stories"
            >
              <span className="font-semibold">Vale &amp; Rowe</span> — a plumbing firm with no
              website worth reading. We rebuilt the pages, then ran a simple email list.
            </ResultCard>
          </Reveal>
          <Reveal delay={90}>
            <ResultCard
              figure="₹1.9 Cr"
              caption="pipeline generated · 12 months"
              to="/success-stories"
            >
              <span className="font-semibold">Northgate Legal</span> — a small firm competing with
              big names. We narrowed the message to one practice area and went deep.
            </ResultCard>
          </Reveal>
          <Reveal delay={180}>
            <ResultCard
              figure="2.4×"
              caption="repeat customers · 9 months"
              to="/success-stories"
            >
              <span className="font-semibold">Fern &amp; Field</span> — a garden studio that sold
              once and never again. We set up a follow-up rhythm that kept them top of mind.
            </ResultCard>
          </Reveal>
        </div>
      </Section>

      <Rule className="draw" />

      <section className="shell grid grid-cols-12 gap-10 py-16">
        <div className="col-span-12 lg:col-span-5">
          <SectionLabel index="04">Contact</SectionLabel>
          <h2 className="mt-3 font-display text-[34px] font-semibold tracking-tight text-balance">
            Tell us what you're trying to grow.
          </h2>
          <p className="mt-4 max-w-[38ch] text-[15px] leading-relaxed text-ink-soft">
            A short message is enough to start. We reply within one working day.
          </p>
          <div className="mt-8 space-y-1 border-t border-hairline pt-6 text-[14px] text-ink-soft">
            <p className="font-medium text-ink">{SITE.legalName}</p>
            {SITE.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>
              {SITE.email} · {SITE.phone}
            </p>
          </div>
        </div>
        <EnquiryForm className="rise col-span-12 lg:col-span-7" />
      </section>
    </>
  );
}

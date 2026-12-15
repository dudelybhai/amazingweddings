import {
  CTA,
  Eyebrow,
  FAQ,
  PageIntro,
  ServiceCards,
  pageMetadata,
} from "@/components/site";
import { otherEvents } from "@/content/site";
import Link from "next/link";
export const metadata = pageMetadata(
  "Wedding & event planning services",
  "Explore traditional, bespoke, luxury and destination wedding planning, engagements and other celebrations in Chennai.",
  "/services",
);
export default function Services() {
  return (
    <>
      <PageIntro
        label="CELEBRATIONS, IN EVERY FORM"
        title="Your day. Your way. Every detail."
        text="From time-honoured traditions to something wonderfully your own, we plan celebrations around you."
      />
      <section className="container section services-page">
        <ServiceCards />
      </section>
      <section className="other-events section">
        <div className="container">
          <Eyebrow>MORE REASONS TO CELEBRATE</Eyebrow>
          <h2>
            Life is full of
            <br />
            <em>beautiful occasions.</em>
          </h2>
          <p>
            We also bring our planning, decor and coordination to these
            celebrations.
          </p>
          <div className="event-tags">
            {otherEvents.map((e) => (
              <Link href={`/contact?event=${encodeURIComponent(e)}`} key={e}>
                {e}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FAQ />
      <CTA />
    </>
  );
}

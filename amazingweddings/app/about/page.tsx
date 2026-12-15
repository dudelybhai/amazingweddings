import {
  Approach,
  Button,
  CTA,
  Eyebrow,
  PageIntro,
  Photo,
  pageMetadata,
} from "@/components/site";
export const metadata = pageMetadata(
  "Our story",
  "Meet Amazing Weddings, a Chennai wedding planning team focused on personal celebrations, clear communication and thoughtful details.",
  "/about",
);
export default function About() {
  return (
    <>
      <PageIntro
        label="THE PEOPLE BEHIND YOUR DAY"
        title="A shared love for beautiful celebrations."
        text="Your ideas. Your traditions. A team that brings them together with care."
      />
      <section className="container story-grid section about-story">
        <Photo
          src="details.jpg"
          alt="Wedding tables set with flowers and thoughtful details"
          priority
        />
        <div>
          <Eyebrow>YOUR PARTNERS IN CELEBRATION</Eyebrow>
          <h2>
            We listen first.
            <br />
            <em>Then we bring it to life.</em>
          </h2>
          <p>
            Amazing Weddings is a wedding and event planning company based in
            Chennai. Our team brings creativity, careful organisation and a
            personal approach to celebrations of every kind.
          </p>
          <p>
            We believe good planning begins with open communication. We take the
            time to understand your ideas, family traditions and priorities,
            then shape a plan around the details that matter to you.
          </p>
          <p>
            From coordinating vendors to designing the setting and managing the
            day, we help you make decisions with clarity and enjoy the
            celebration with your loved ones.
          </p>
          <Button>Tell us your vision</Button>
        </div>
      </section>
      <section className="values container section">
        <div>
          <Eyebrow>OUR MISSION</Eyebrow>
          <h2>
            Personal celebrations.
            <br />
            <em>Thoughtfully delivered.</em>
          </h2>
          <p>
            To plan, design and coordinate weddings with care, creating
            celebrations that reflect each couple’s wishes, traditions and
            personality.
          </p>
        </div>
        <div>
          <Eyebrow>OUR VISION</Eyebrow>
          <h2>
            Every detail considered.
            <br />
            <em>Every moment valued.</em>
          </h2>
          <p>
            To bring a clear plan, attentive communication and considered design
            to each event, so families feel supported from the first
            conversation to the final celebration.
          </p>
        </div>
      </section>
      <Approach />
      <CTA />
    </>
  );
}

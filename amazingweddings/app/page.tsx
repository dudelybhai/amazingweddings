import Link from "next/link";
import {
  Approach,
  ArticleCards,
  Arrow,
  Button,
  CTA,
  Eyebrow,
  FAQ,
  Photo,
  ServiceCards,
} from "@/components/site";
import { testimonials } from "@/content/site";
export default function Home() {
  return (
    <>
      <section className="home-hero">
        <Photo
          className="hero-image"
          src="indian-wedding.jpg"
          alt="Indian bride in red wedding attire and traditional jewellery"
          priority
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <Eyebrow>WEDDING & EVENT PLANNERS · CHENNAI</Eyebrow>
          <h1>
            Your love story.
            <br />
            <em>Beautifully celebrated.</em>
          </h1>
          <p>
            Big dreams and the smallest details.
            <br />
            We bring them together, so you can be in the moment.
          </p>
          <Button light>Let’s create your day</Button>
        </div>
        <div className="hero-bottom container">
          <span>THOUGHTFULLY PLANNED. WHOLEHEARTEDLY CELEBRATED.</span>
          <a href="#our-story">
            DISCOVER OUR WORLD <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <div className="promise-bar">
        <span>Rooted in tradition</span>
        <span aria-hidden="true">✧</span>
        <span>Designed around you</span>
        <span aria-hidden="true">✧</span>
        <span>Celebrated with heart</span>
      </div>
      <section className="section container story-grid" id="our-story">
        <div className="story-photos">
          <Photo
            src="flowers.jpg"
            alt="A richly decorated floral wedding setting"
          />
          <Photo
            className="inset-photo"
            src="details.jpg"
            alt="Thoughtfully arranged table settings for wedding guests"
          />
          <span className="photo-caption">THE BEAUTY IS IN THE DETAILS</span>
        </div>
        <div className="story-copy">
          <Eyebrow>A LITTLE ABOUT US</Eyebrow>
          <h2>
            For the moments
            <br />
            that become
            <br />
            <em>your forever.</em>
          </h2>
          <p>
            Some days stay with you for a lifetime. We’re here to make yours
            feel every bit as special as you imagined.
          </p>
          <p>
            Based in Chennai, Amazing Weddings brings together thoughtful
            planning, personal design and a love for celebrations. From your
            first idea to the last goodbye, we take care of the details so you
            can enjoy the people and moments that matter.
          </p>
          <Link href="/about" className="text-link">
            Meet your planning partners <Arrow />
          </Link>
        </div>
      </section>
      <section className="section services-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>YOUR OCCASION, OUR HEART</Eyebrow>
              <h2>
                Every story deserves
                <br />
                <em>an amazing celebration.</em>
              </h2>
            </div>
            <Link className="text-link" href="/services">
              Explore our services <Arrow />
            </Link>
          </div>
          <ServiceCards limit={3} />
          <p className="services-footnote">
            From meaningful traditions to new beginnings. Weddings, engagements
            & life’s beautiful milestones.
          </p>
        </div>
      </section>
      <section className="quote-banner container">
        <span aria-hidden="true">✧</span>
        <h2>
          “It’s all about the <em>big dreams</em>
          <br />
          and the <em>small details.</em>”
        </h2>
        <p>THE AMAZING WEDDINGS PHILOSOPHY</p>
      </section>
      <Approach />
      <section className="section container testimonials">
        <div className="section-heading">
          <div>
            <Eyebrow>WORDS WE HOLD CLOSE</Eyebrow>
            <h2>
              Love notes,
              <br />
              <em>from our celebrations.</em>
            </h2>
          </div>
          <p>Shared by clients on our original website.</p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((t) => (
            <figure key={t.name}>
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">
                  {t.name.charAt(0)}
                </span>
                <div>
                  {t.name}
                  <small>{t.occasion}</small>
                </div>
                <span className="tiny-flower" aria-hidden="true">
                  ✧
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="journal-section section">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>THE WEDDING JOURNAL</Eyebrow>
              <h2>
                A little inspiration
                <br />
                <em>for your next chapter.</em>
              </h2>
            </div>
            <Link href="/blog" className="text-link">
              Visit the journal <Arrow />
            </Link>
          </div>
          <ArticleCards />
        </div>
      </section>
      <FAQ />
      <CTA />
    </>
  );
}

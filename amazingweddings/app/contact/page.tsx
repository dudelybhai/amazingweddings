import { Icon } from "@/components/icon";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow, PageIntro, pageMetadata } from "@/components/site";
import { site } from "@/content/site";
export const metadata = pageMetadata(
  "Contact us",
  "Start planning your celebration with Amazing Weddings in Chennai. Call +91 99626 24246 or email amazingweddingschennai@gmail.com.",
  "/contact",
);
export default function Contact() {
  return (
    <>
      <PageIntro
        label="LET’S MAKE SOMETHING BEAUTIFUL"
        title="It all starts with a conversation."
        text="An idea, a date or just a feeling. Wherever you are in your planning, we’d love to hear from you."
      />
      <section className="container contact-layout section">
        <div className="contact-info">
          <Eyebrow>GET IN TOUCH</Eyebrow>
          <h2>
            Your dreams.
            <br />
            <em>Let’s talk about them.</em>
          </h2>
          <p>
            Tell us what matters most to you, and we’ll explore the
            possibilities together.
          </p>
          <div>
            <h3>
              <Icon name="phone" />
              Give us a call
            </h3>
            <a href={`tel:${site.telephone}`}>{site.phone} ↗</a>
          </div>
          <div>
            <h3>
              <Icon name="mail" />
              Write to us
            </h3>
            <a className="email" href={`mailto:${site.email}`}>
              {site.email} ↗
            </a>
          </div>
          <div>
            <h3>
              <Icon name="pin" />
              Find us in Chennai
            </h3>
            <address>{site.address}</address>
            <a
              className="text-link"
              href="https://www.google.com/maps/search/?api=1&query=5%20Club%20Road%20Chetpet%20Chennai%20600031"
              target="_blank"
              rel="noopener noreferrer"
            >
              View area on Google Maps ↗
            </a>
          </div>
          <p className="small-note">Please call ahead to arrange a visit.</p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}

import Image from "next/image";
import { Icon, type IconName } from "@/components/icon";
import Link from "next/link";
import type { Metadata } from "next";
import { approach, articles, faqs, services, site } from "@/content/site";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Amazing Weddings`,
      description,
      url: path,
      images: [
        {
          url: "/images/indian-wedding.jpg",
          width: 1600,
          height: 2400,
          alt: "Indian bridal portrait",
        },
      ],
    },
  };
}
export function Arrow() {
  return <span aria-hidden="true">↗</span>;
}
export function Button({
  href = "/contact",
  children = "Let’s plan your celebration",
  light = false,
}: {
  href?: string;
  children?: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Link href={href} className={`button ${light ? "button-light" : ""}`}>
      {children}
      <Arrow />
    </Link>
  );
}
export function Photo({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`photo ${className}`}>
      <Image
        src={`/images/${src}`}
        alt={alt}
        fill
        sizes="(max-width: 700px) 100vw, 50vw"
        priority={priority}
      />
    </div>
  );
}
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span aria-hidden="true">✧</span> {children}
    </p>
  );
}
export function PageIntro({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-intro container">
      <Eyebrow>{label}</Eyebrow>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}
export function ServiceCards({ limit }: { limit?: number }) {
  return (
    <div className="service-grid">
      {services.slice(0, limit).map((service, index) => (
        <Link
          className="service-card"
          href={`/service/${service.slug}`}
          key={service.slug}
        >
          <Photo src={service.image} alt={service.alt} />
          <div className="card-meta">
            <span>{service.category}</span>
            <span>0{index + 1}</span>
          </div>
          <h3>
            {service.title}
            <Arrow />
          </h3>
          <p>{service.description}</p>
        </Link>
      ))}
    </div>
  );
}
const approachIcons: Record<string, IconName> = {
  "Dream It": "dream",
  "Plan It": "calendar",
  "Design It": "palette",
  "Execute It": "clipboard",
  "Celebrate It": "confetti",
  "Cherish It": "camera",
};

export function Approach() {
  return (
    <section className="approach section">
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow>FROM THE FIRST IDEA TO THE FINAL TOAST</Eyebrow>
            <h2>
              A little dreaming.
              <br />
              <em>A lot of thoughtful planning.</em>
            </h2>
          </div>
          <p>
            One shared vision. Every detail considered.
            <br />
            Here’s how we bring your celebration to life.
          </p>
        </div>
        <div className="steps">
          {approach.map(([title, description], i) => (
            <div key={title}>
              <span className="step-number">0{i + 1}</span>
              <span className="step-icon">
                <Icon name={approachIcons[title]} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FAQ() {
  return (
    <section className="section container faq-section">
      <div>
        <Eyebrow>A LITTLE CLARITY</Eyebrow>
        <h2>
          Before we
          <br />
          <em>begin together.</em>
        </h2>
        <p>A few things you might be wondering.</p>
        <Link className="text-link" href="/contact">
          Ask us anything <Arrow />
        </Link>
      </div>
      <div>
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <span className="ornament" aria-hidden="true">
          ✧
        </span>
        <Eyebrow>YOUR NEXT CHAPTER STARTS HERE</Eyebrow>
        <h2>
          Big dreams.
          <br />
          <em>Beautiful beginnings.</em>
        </h2>
        <p>
          Tell us what you’re imagining.
          <br />
          We’ll help you bring it to life, one thoughtful detail at a time.
        </p>
        <Button light />
      </div>
    </section>
  );
}
export function ArticleCards() {
  return (
    <div className="article-grid">
      {articles.map((article) => (
        <Link
          className="article-card"
          href={`/blog/${article.slug}`}
          key={article.slug}
        >
          <Photo src={article.image} alt="Illustrative wedding inspiration" />
          <p className="eyebrow">{article.category}</p>
          <h3>{article.title}</h3>
          <span className="text-link">
            Read the story <Arrow />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Link href="/" aria-label="Amazing Weddings home">
            <Image
              src="/logo.svg"
              alt="Amazing Weddings"
              width={180}
              height={82}
            />
          </Link>
          <p>
            Big dreams. Small details.
            <br />
            Celebrations with heart.
          </p>
          <span className="eyebrow">CHENNAI, INDIA</span>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/about">Our story</Link>
          <Link href="/services">Our services</Link>
          <Link href="/blog">The journal</Link>
          <Link href="/contact">Get in touch</Link>
        </div>
        <div>
          <h3>Celebrations</h3>
          {services.slice(0, 4).map((s) => (
            <Link href={`/service/${s.slug}`} key={s.slug}>
              {s.title}
            </Link>
          ))}
        </div>
        <div>
          <h3>Let’s talk</h3>
          <a href={`tel:${site.telephone}`}>{site.phone}</a>
          <a className="email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <address>{site.address}</address>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {2026} Amazing Weddings. All rights reserved.</span>
        <span>Made for moments that matter.</span>
      </div>
    </footer>
  );
}

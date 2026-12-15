import { notFound } from "next/navigation";
import { services } from "@/content/site";
import {
  Approach,
  Button,
  CTA,
  Eyebrow,
  FAQ,
  Photo,
  pageMetadata,
} from "@/components/site";
import Link from "next/link";
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return service
    ? pageMetadata(
        `${service.title} in Chennai`,
        service.description,
        `/service/${slug}`,
      )
    : {};
}
export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  return (
    <>
      <section className="container service-hero">
        <div>
          <Link className="breadcrumb" href="/services">
            ← All celebrations
          </Link>
          <Eyebrow>{service.category}</Eyebrow>
          <h1>
            {service.title}.<br />
            <em>Made personal.</em>
          </h1>
          <p>{service.description}</p>
          <Button>Let’s plan together</Button>
        </div>
        <Photo src={service.image} alt={service.alt} priority />
      </section>
      <section className="section container service-inclusions">
        <div>
          <Eyebrow>THOUGHTFUL, FROM START TO FINISH</Eyebrow>
          <h2>
            A little less to manage.
            <br />
            <em>A lot more to enjoy.</em>
          </h2>
          <p>
            We shape the scope of your celebration with you, based on your
            priorities, guest list, venue and budget.
          </p>
        </div>
        <div>
          {service.details.map((detail, i) => (
            <div className="inclusion" key={detail}>
              <span>0{i + 1}</span>
              <h3>{detail}</h3>
            </div>
          ))}
          <p>
            Ask us about venue selection, decor, catering, photography,
            entertainment and event-day coordination. Services are agreed as
            part of your personalised plan.
          </p>
        </div>
      </section>
      <Approach />
      <FAQ />
      <CTA />
    </>
  );
}

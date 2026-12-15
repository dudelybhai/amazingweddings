import { notFound } from "next/navigation";
import Link from "next/link";
import { articles } from "@/content/site";
import { CTA, Eyebrow, Photo, pageMetadata } from "@/components/site";
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  return a ? pageMetadata(a.title, a.intro, `/blog/${slug}`) : {};
}
export default async function Article({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  if (!a) notFound();
  return (
    <>
      <article className="container article-page">
        <Link className="breadcrumb" href="/blog">
          ← Back to the journal
        </Link>
        <Eyebrow>{a.category}</Eyebrow>
        <h1>{a.title}</h1>
        <p className="article-intro">{a.intro}</p>
        <Photo
          src={a.image}
          alt="Illustrative wedding details and inspiration"
          priority
        />
        <div className="article-body">
          {a.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            Ready to explore your ideas?{" "}
            <Link href="/contact">Let’s plan your celebration together.</Link>
          </p>
        </div>
      </article>
      <CTA />
    </>
  );
}

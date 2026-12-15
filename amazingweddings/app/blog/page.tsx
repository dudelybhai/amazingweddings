import { ArticleCards, CTA, PageIntro, pageMetadata } from "@/components/site";
export const metadata = pageMetadata(
  "The wedding journal",
  "Thoughtful planning notes and inspiration for your wedding and celebrations, from Amazing Weddings in Chennai.",
  "/blog",
);
export default function Blog() {
  return (
    <>
      <PageIntro
        label="THE WEDDING JOURNAL"
        title="Ideas for your beautiful beginning."
        text="A little inspiration, practical planning notes and thoughtful details for your celebration."
      />
      <section className="section container">
        <ArticleCards />
        <p className="editorial-note">
          Fresh planning notes from Amazing Weddings. Our previous article
          archive is being restored.
        </p>
      </section>
      <CTA />
    </>
  );
}

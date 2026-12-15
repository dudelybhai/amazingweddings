import { Button, PageIntro } from "@/components/site";
export default function NotFound() {
  return (
    <div className="not-found">
      <PageIntro
        label="A LITTLE DETOUR"
        title="This page isn’t part of the celebration."
        text="Let’s take you back to somewhere beautiful."
      />
      <Button href="/">Back to home</Button>
    </div>
  );
}

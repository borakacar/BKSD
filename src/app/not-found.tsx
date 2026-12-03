import Link from "next/link";
import { PageHeading } from "@/components/typography/page-heading";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center gap-6 px-gutter py-32 text-center">
      <PageHeading>Page Not Found</PageHeading>
      <p className="text-muted-foreground">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Button asChild variant="outline" size="lg">
        <Link href="/">Home page</Link>
      </Button>
    </section>
  );
}

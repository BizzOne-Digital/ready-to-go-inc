import Link from "next/link";
import { GoldRule } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page Not Found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="on-dark bg-black text-white">
      <div className="container-page flex min-h-[70svh] flex-col items-start justify-center py-20">
        <GoldRule className="mb-6" />
        <h1 className="display-1 max-w-[14ch]">This road ends here.</h1>
        <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-white/80">The page you requested does not exist or has moved.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild><Link href="/">Return to Home</Link></Button>
          <Button asChild variant="outline"><Link href="/fleet">Explore Our Fleet</Link></Button>
        </div>
      </div>
    </section>
  );
}

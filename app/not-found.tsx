import type { Metadata } from "next";
import { EmptyState } from "@/components/empty-state";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap pt-8 pb-14 md:pt-14 md:pb-24">
      <h1 className="sr-only">Page not found</h1>
      <EmptyState
        picture="rc-spider-robot"
        title="Yeh page kahin crawl kar gaya"
        text="This page does not exist or has moved. The toys are still here."
      />
    </div>
  );
}

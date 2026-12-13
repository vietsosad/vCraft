import { prisma } from "@/lib/db";
import { pageRequireRole } from "@/lib/auth/guards";
import { NewBatchForm, type WonQuoteOption } from "@/components/artisan/new-batch-form";

export const dynamic = "force-dynamic";

export default async function NewBatchPage({ searchParams }: { searchParams: Promise<{ quote?: string }> }) {
  const { quote } = await searchParams;
  const user = await pageRequireRole("/dashboard/artisan/batches/new", "ARTISAN");

  const wonBids = await prisma.quoteBid.findMany({
    where: {
      artisanId: user.artisanId!,
      status: "ACCEPTED",
      quoteRequest: { status: { in: ["BUYER_ACCEPTED", "IN_PRODUCTION"] } },
    },
    include: {
      quoteRequest: {
        select: { id: true, requestCode: true, title: true, organizationName: true, preferredGlaze: true },
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  const wonQuotes: WonQuoteOption[] = wonBids.map((b) => ({
    id: b.quoteRequest.id,
    requestCode: b.quoteRequest.requestCode,
    title: b.quoteRequest.title,
    organizationName: b.quoteRequest.organizationName,
    preferredGlaze: b.quoteRequest.preferredGlaze,
    allocatedQuantity: b.allocatedQuantity ?? b.committedQuantity,
  }));

  return <NewBatchForm wonQuotes={wonQuotes} initialQuoteCode={quote} />;
}

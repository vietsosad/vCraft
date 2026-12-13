import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { pageRequireRole } from "@/lib/auth/guards";
import { PrintButton } from "@/components/trace/print-button";

export const dynamic = "force-dynamic";

/** Trang in tem QR khổ A4: lưới tem 40×50 mm (20 tem/trang), hỗ trợ chọn số lượng tem cần in. */
export default async function LabelsPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ count?: string }>;
}) {
  const { code } = await params;
  const { count: rawCount } = await searchParams;
  const user = await pageRequireRole(`/dashboard/artisan/batches/${code}/labels`, "ARTISAN");
  const batch = await prisma.productBatch.findUnique({
    where: { batchCode: code },
    include: { artisan: { select: { workshopName: true } } },
  });
  if (!batch || batch.artisanId !== user.artisanId) notFound();

  const defaultCount = Math.min(batch.quantityProduced, 20);
  const parsed = rawCount ? Number.parseInt(rawCount, 10) : Number.NaN;
  const count = Number.isFinite(parsed) && parsed >= 1 ? Math.min(parsed, 100) : defaultCount;
  const pages = Math.ceil(count / 20);
  const presets = [
    { label: "1 trang (20 tem)", value: 20 },
    { label: "2 trang (40 tem)", value: 40 },
    ...(batch.quantityProduced > 20 ? [{ label: `Theo lô (${Math.min(batch.quantityProduced, 100)} tem)`, value: Math.min(batch.quantityProduced, 100) }] : []),
  ];

  return (
    <div>
      <div className="no-print mb-6 space-y-3 rounded-[var(--radius-tile)] border border-vua bg-su/80 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              href={`/dashboard/artisan/batches/${batch.batchCode}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-datnung hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden /> Quay lại nhật ký lô {batch.batchCode}
            </Link>
            <p className="mt-1 text-sm text-tro">
              Đang hiển thị <strong>{count}</strong> tem ({pages} trang A4 · 20 tem/trang). Dùng giấy decal A4, in tỷ lệ 100%.
            </p>
          </div>
          <PrintButton label={`In ${count} tem A4`} />
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-vua pt-3">
          <span className="text-xs font-medium text-tro">Chọn nhanh:</span>
          {presets.map((p) => (
            <Link
              key={p.value}
              href={`/dashboard/artisan/batches/${batch.batchCode}/labels?count=${p.value}`}
              className="rounded-[4px] border border-vua bg-nga px-2.5 py-1 text-xs font-medium hover:border-datnung/50"
            >
              {p.label}
            </Link>
          ))}
          <form method="get" className="ml-auto flex items-center gap-2">
            <label htmlFor="label-count" className="text-xs text-tro">
              Số tem (1–100):
            </label>
            <input
              id="label-count"
              name="count"
              type="number"
              min={1}
              max={100}
              defaultValue={count}
              className="h-8 w-20 rounded-[4px] border border-vua bg-nga px-2 text-center text-xs tabular"
            />
            <button
              type="submit"
              className="h-8 rounded-[4px] border border-datnung/40 bg-datnung-nhat px-3 text-xs font-semibold text-datnung hover:bg-datnung/15"
            >
              Cập nhật
            </button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-[4mm] bg-su p-[8mm]" style={{ width: "210mm" }}>
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center border border-dashed border-muc/30 p-[2mm] text-center"
            style={{ width: "40mm", height: "50mm", breakInside: "avoid" }}
          >
            <Image src={batch.qrCodeDataUrl} alt="" width={110} height={110} unoptimized style={{ width: "30mm", height: "30mm" }} />
            <p className="mt-[1mm] font-mono text-[7pt] leading-tight">{batch.batchCode}</p>
            <p className="text-[6.5pt] leading-tight">{batch.artisan.workshopName}</p>
            <p className="mt-[0.5mm] border border-datnung px-[1mm] font-mono text-[5.5pt] uppercase text-datnung">BQL Bát Tràng xác thực</p>
          </div>
        ))}
      </div>
    </div>
  );
}

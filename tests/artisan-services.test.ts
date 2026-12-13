import { beforeEach, describe, expect, it, vi } from "vitest";
import { REQUIRED_STAGE_KEYS } from "@/lib/constants";
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from "@/lib/errors";

const mockPrisma = vi.hoisted(() => ({
  productBatch: {
    findUnique: vi.fn(),
    updateMany: vi.fn(),
    create: vi.fn(),
  },
  quoteBid: {
    findFirst: vi.fn(),
  },
  quoteRequest: {
    findUnique: vi.fn(),
  },
  product: {
    findUnique: vi.fn(),
    findFirst: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
  },
  artisanProfile: {
    findUniqueOrThrow: vi.fn(),
  },
  $transaction: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("@/lib/db", () => ({ prisma: mockPrisma }));
vi.mock("@/lib/services/codes", () => ({ nextBatchCode: vi.fn().mockResolvedValue("BT-2026-LAM-099") }));
vi.mock("@/lib/services/qr", () => ({ qrDataUrl: vi.fn().mockResolvedValue("data:image/png;base64,qr") }));
vi.mock("@/lib/services/quotation-service", () => ({ autoStartProductionFromBatch: vi.fn().mockResolvedValue(undefined) }));
vi.mock("@/lib/services/notification-service", () => ({ notify: vi.fn().mockResolvedValue(undefined) }));

import { addStage, completeBatch, createBatch, removeStage } from "@/lib/services/batch-service";
import { createProduct, setProductPublished } from "@/lib/services/product-service";

describe("batch-service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPrisma.$transaction.mockImplementation(async (cb: (tx: typeof mockPrisma) => Promise<unknown>) => cb(mockPrisma));
  });

  it("chặn mở lô gắn đơn sỉ nếu xưởng chưa trúng thầu đơn đó", async () => {
    mockPrisma.quoteBid.findFirst.mockResolvedValue(null);

    await expect(
      createBatch("artisan-1", {
        batchTitle: "Bình men lam đặt riêng",
        glazeType: "MEN_LAM_CO",
        quantityProduced: 100,
        clayOrigin: "Đất sét Trúc Thôn",
        kilnType: "Lò gas",
        peakTempC: 1300,
        firingDurationHr: 18,
        quoteRequestId: "quote-other",
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    expect(mockPrisma.productBatch.create).not.toHaveBeenCalled();
  });

  it("tạo lô gắn đơn sỉ khi xưởng có chào giá ACCEPTED", async () => {
    mockPrisma.quoteBid.findFirst.mockResolvedValue({ id: "bid-1" });
    mockPrisma.productBatch.create.mockResolvedValue({ id: "batch-1", batchCode: "BT-2026-LAM-099" });

    const created = await createBatch("artisan-1", {
      batchTitle: "Cốc gốm đơn sỉ UET",
      glazeType: "MEN_LAM_CO",
      quantityProduced: 500,
      clayOrigin: "Đất sét Trúc Thôn",
      kilnType: "Lò gas",
      peakTempC: 1300,
      firingDurationHr: 18,
      quoteRequestId: "quote-1",
    });

    expect(created.batchCode).toBe("BT-2026-LAM-099");
    expect(mockPrisma.productBatch.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ quoteRequestId: "quote-1", artisanId: "artisan-1" }),
      }),
    );
  });

  it("chặn xóa mốc khi lô đã khóa (409 BATCH_LOCKED) và chống IDOR khác xưởng", async () => {
    mockPrisma.productBatch.findUnique.mockResolvedValue({
      id: "b1",
      batchCode: "BT-2026-LAM-001",
      artisanId: "artisan-other",
      lockedAt: null,
      productionStages: [],
    });
    await expect(removeStage("artisan-1", "BT-2026-LAM-001", "s1")).rejects.toBeInstanceOf(NotFoundError);

    mockPrisma.productBatch.findUnique.mockResolvedValue({
      id: "b1",
      batchCode: "BT-2026-LAM-001",
      artisanId: "artisan-1",
      lockedAt: new Date(),
      productionStages: [{ id: "s1" }],
    });
    await expect(removeStage("artisan-1", "BT-2026-LAM-001", "s1")).rejects.toMatchObject({
      status: 409,
      code: "BATCH_LOCKED",
    });
  });

  it("đánh dấu ghi chú bổ sung (isAddendum) khi thêm mốc vào lô đã hoàn tất", async () => {
    mockPrisma.productBatch.findUnique.mockResolvedValue({
      id: "b1",
      batchCode: "BT-2026-LAM-001",
      artisanId: "artisan-1",
      status: "COMPLETED",
      updatedAt: new Date("2026-12-01T00:00:00Z"),
      quoteRequestId: null,
      productionStages: [],
    });
    mockPrisma.productBatch.updateMany.mockResolvedValue({ count: 1 });

    const stage = await addStage("artisan-1", "user-1", "BT-2026-LAM-001", {
      title: "Kiểm tra lại trước giao",
      description: "Đóng thùng xốp chống sốc cho lô hàng",
      occurredAt: "2026-12-10T08:00:00.000Z",
      temperatureC: null,
      images: [{ src: "/media/a.webp", thumb: "/media/a-thumb.webp", blurDataURL: "data:image/webp;base64,x", alt: "Ảnh", width: 800, height: 800 }],
    });

    expect(stage.isAddendum).toBe(true);
    expect(stage.title).toContain("Ghi chú bổ sung:");
  });

  it("báo ConflictError BATCH_CHANGED nếu nhật ký vừa thay đổi đồng thời", async () => {
    mockPrisma.productBatch.findUnique.mockResolvedValue({
      id: "b1",
      batchCode: "BT-2026-LAM-001",
      artisanId: "artisan-1",
      status: "IN_PROGRESS",
      updatedAt: new Date("2026-12-01T00:00:00Z"),
      quoteRequestId: null,
      productionStages: [],
    });
    mockPrisma.productBatch.updateMany.mockResolvedValue({ count: 0 });

    await expect(
      addStage("artisan-1", "user-1", "BT-2026-LAM-001", {
        title: "Chuốt tạo hình",
        description: "Chuốt thân bình trên bàn xoay thủ công",
        occurredAt: "2026-12-10T08:00:00.000Z",
        temperatureC: null,
        images: [{ src: "/media/a.webp", thumb: "/media/a-thumb.webp", blurDataURL: "data:image/webp;base64,x", alt: "Ảnh", width: 800, height: 800 }],
      }),
    ).rejects.toBeInstanceOf(ConflictError);
  });

  it("chỉ cho phép hoàn tất & khóa lô khi đủ hai mốc bắt buộc", async () => {
    const makeStage = (key: string, idx: number) => ({
      id: `stage-${idx}`,
      key,
      title: key,
      description: "Mô tả công đoạn đạt chuẩn",
      occurredAt: "2026-12-10T08:00:00.000Z",
      images: [],
    });

    mockPrisma.productBatch.findUnique.mockResolvedValue({
      id: "b1",
      batchCode: "BT-2026-LAM-001",
      artisanId: "artisan-1",
      status: "IN_PROGRESS",
      productionStages: [makeStage(REQUIRED_STAGE_KEYS[0], 1)],
    });

    await expect(completeBatch("artisan-1", "BT-2026-LAM-001")).rejects.toMatchObject({
      code: "STAGES_INCOMPLETE",
    });

    mockPrisma.productBatch.findUnique.mockResolvedValue({
      id: "b1",
      batchCode: "BT-2026-LAM-001",
      artisanId: "artisan-1",
      status: "IN_PROGRESS",
      productionStages: REQUIRED_STAGE_KEYS.map((key, idx) => makeStage(key, idx)),
    });
    mockPrisma.productBatch.updateMany.mockResolvedValue({ count: 1 });

    await completeBatch("artisan-1", "BT-2026-LAM-001");
    expect(mockPrisma.productBatch.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ status: "COMPLETED" }),
      }),
    );
  });
});

describe("product-service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const baseInput = {
    name: "Bình hoa sen men lam",
    category: "binh-lo-hoa" as const,
    glazeType: "MEN_LAM_CO",
    priceVnd: 1200000,
    dimensions: "Cao 35cm",
    firingTempC: 1300,
    glazeThickness: "0.3mm",
    story: "Bình gốm vẽ sen thủ công trên nền men lam cổ Bát Tràng.",
    images: [{ src: "/media/p.webp", thumb: "/media/p-thumb.webp", blurDataURL: "data:image/webp;base64,x", alt: "Bình", width: 800, height: 800 }],
    isUniquePiece: false,
    stock: 5,
    isPublished: true,
    currentBatchId: null,
  };

  const makeUser = (artisanVerified: boolean) => ({
    id: "u1",
    email: "a@test",
    name: "A",
    role: "ARTISAN" as const,
    status: "ACTIVE" as const,
    organization: null,
    artisanId: "artisan-1",
    artisanSlug: "xuong-moi",
    artisanVerified,
  });

  it("ép sản phẩm về bản nháp nếu xưởng chưa được Ban quản lý duyệt", async () => {
    mockPrisma.artisanProfile.findUniqueOrThrow.mockResolvedValue({ workshopName: "Xưởng Mới" });
    mockPrisma.product.findUnique.mockResolvedValue(null);
    mockPrisma.product.create.mockImplementation(async ({ data }: { data: Record<string, unknown> }) => data);

    const created = await createProduct(makeUser(false), baseInput);

    expect(created.isPublished).toBe(false);
  });

  it("chặn bật công khai nhanh nếu chưa duyệt xưởng và chống IDOR sản phẩm xưởng khác", async () => {
    mockPrisma.product.findFirst.mockResolvedValue(null);
    await expect(setProductPublished(makeUser(true), "prod-other", true)).rejects.toBeInstanceOf(NotFoundError);

    mockPrisma.product.findFirst.mockResolvedValue({ id: "prod-1", artisanId: "artisan-1" });
    await expect(setProductPublished(makeUser(false), "prod-1", true)).rejects.toBeInstanceOf(ForbiddenError);

    mockPrisma.product.update.mockResolvedValue({ id: "prod-1", isPublished: true });
    const res = await setProductPublished(makeUser(true), "prod-1", true);
    expect(res.isPublished).toBe(true);
  });
});

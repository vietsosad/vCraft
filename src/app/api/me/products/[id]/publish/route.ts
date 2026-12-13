import { z } from "zod";
import { withApi, ok, parseBody, assertSameOrigin } from "@/lib/http";
import { requireArtisan } from "@/lib/auth/guards";
import { setProductPublished } from "@/lib/services/product-service";

type Ctx = { params: Promise<{ id: string }> };

/** PATCH /api/me/products/:id/publish – bật/tắt nhanh trạng thái công khai của sản phẩm thuộc xưởng mình. */
export const PATCH = withApi<Ctx>(async (req, { params }) => {
  assertSameOrigin(req);
  const user = await requireArtisan();
  const { isPublished } = await parseBody(req, z.object({ isPublished: z.boolean() }));
  return ok(await setProductPublished(user, (await params).id, isPublished));
});

#!/usr/bin/env node
/**
 * Chạy thử sau khi build: gọi các trang chính của một máy chủ vCraft đang chạy, đăng nhập bằng ba vai demo và
 * báo lỗi nếu có trang hỏng hoặc phòng báo giá mất phần đề bài yêu cầu (huy hiệu Optimistic Lock, sáu trạng thái).
 *
 * Dùng trong CI (.github/workflows/ci.yml); chạy tay được trên mọi máy có Node 18+:
 *   npm run build && npm run start          # cửa sổ 1
 *   node scripts/smoke.mjs                  # cửa sổ 2 (mặc định http://localhost:3000)
 * Cần dữ liệu mẫu (npm run db:seed) và DEMO_MODE="true" để đăng nhập nhanh bằng vai demo.
 */
const BASE = (process.argv[2] ?? process.env.SMOKE_BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const READY_TIMEOUT_MS = Number(process.env.SMOKE_READY_TIMEOUT_MS ?? 90_000);

/** Sáu trạng thái của luồng báo giá – trùng nhãn trong QUOTE_STATUS (src/lib/constants.ts). Đề bài yêu cầu luôn hiện. */
const SAU_TRANG_THAI = ["Bản nháp", "Đã gửi các xưởng", "Đang nhận chào giá", "Đã chốt phân bổ", "Đang sản xuất", "Đã giao hàng"];

const PUBLIC_PAGES = [
  "/",
  "/products",
  "/artisans",
  "/artisans/xuong-gom-ong-tu",
  "/map",
  "/news",
  "/b2b-quotes",
  "/scan",
  "/trace/BT-2026-LAM-004",
  "/san-pham", // đường dẫn tiếng Việt viết lại về /products
  "/login",
  "/login/artisan",
  "/login/admin",
  "/register",
  "/register/artisan",
  "/forgot-password",
];

const loi = [];
let dat = 0;

function ghi(ok, nhan, chiTiet = "") {
  if (ok) dat++;
  else loi.push(chiTiet ? `${nhan} – ${chiTiet}` : nhan);
  console.log(`${ok ? "✓" : "✗"} ${nhan}${chiTiet ? `  (${chiTiet})` : ""}`);
}

const ngu = (ms) => new Promise((r) => setTimeout(r, ms));

async function choMayChu() {
  const batDau = Date.now();
  while (Date.now() - batDau < READY_TIMEOUT_MS) {
    try {
      const res = await fetch(`${BASE}/login`, { redirect: "manual" });
      if (res.status === 200) return;
    } catch {
      // máy chủ chưa mở cổng
    }
    await ngu(1000);
  }
  throw new Error(`Máy chủ ${BASE} chưa sẵn sàng sau ${READY_TIMEOUT_MS / 1000} giây.`);
}

/** GET không tự theo chuyển hướng, để kiểm tra đúng mã trạng thái và nơi chuyển tới. */
async function lay(path, cookie) {
  const res = await fetch(BASE + path, { redirect: "manual", headers: cookie ? { cookie } : {} });
  const body = await res.text();
  return { status: res.status, location: res.headers.get("location") ?? "", body };
}

async function dangNhapDemo(persona) {
  const res = await fetch(`${BASE}/api/auth/demo-login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ persona }),
  });
  const cookie = res.headers
    .getSetCookie()
    .map((c) => c.split(";")[0])
    .find((c) => c.startsWith("vcraft_session="));
  ghi(res.status === 200 && !!cookie, `Đăng nhập demo: ${persona}`, res.status === 200 ? "" : `HTTP ${res.status}`);
  return cookie;
}

async function main() {
  console.log(`Chạy thử ${BASE}\n`);
  await choMayChu();

  console.log("Trang công khai");
  for (const path of PUBLIC_PAGES) {
    const { status } = await lay(path);
    ghi(status === 200, `GET ${path}`, status === 200 ? "" : `HTTP ${status}`);
  }
  {
    const { status, location } = await lay("/dang-nhap");
    ghi(status === 308 && location.endsWith("/login"), "GET /dang-nhap chuyển hẳn về /login", `HTTP ${status} → ${location}`);
  }
  {
    const { status } = await lay("/khong-co-trang-nay");
    ghi(status === 404, "GET trang không tồn tại trả 404", `HTTP ${status}`);
  }

  console.log("\nKhu cần đăng nhập");
  for (const [path, cong] of [["/account", "/login"], ["/dashboard/artisan", "/login/artisan"], ["/dashboard/admin", "/login/admin"]]) {
    const { status, location } = await lay(path);
    const dung = status === 307 && new URL(location, BASE).pathname === cong;
    ghi(dung, `Chưa đăng nhập: ${path} chuyển về ${cong}`, `HTTP ${status} → ${location}`);
  }

  console.log("\nKhách hàng");
  const khach = await dangNhapDemo("buyer");
  if (khach) {
    for (const path of ["/account", "/account/quotes", "/account/bookings", "/account/favorites", "/account/traces", "/account/profile"]) {
      const { status } = await lay(path, khach);
      ghi(status === 200, `GET ${path}`, status === 200 ? "" : `HTTP ${status}`);
    }
    const phong = await lay("/account/quotes/RFQ-UET-2026-5000", khach);
    ghi(phong.status === 200, "Phòng báo giá RFQ-UET-2026-5000", `HTTP ${phong.status}`);
    ghi(phong.body.includes("Optimistic Lock"), "Phòng báo giá có huy hiệu Record vN · Optimistic Lock");
    const thieu = SAU_TRANG_THAI.filter((t) => !phong.body.includes(t));
    ghi(thieu.length === 0, "Phòng báo giá hiện đủ sáu trạng thái", thieu.length ? `thiếu: ${thieu.join(", ")}` : "");
  }

  console.log("\nNghệ nhân và Ban quản lý");
  const ngheNhan = await dangNhapDemo("artisan");
  if (ngheNhan) {
    const artisanPages = [
      "/dashboard/artisan",
      "/dashboard/artisan/batches",
      "/dashboard/artisan/batches/new",
      "/dashboard/artisan/products",
      "/dashboard/artisan/products/new",
      "/dashboard/artisan/quotes",
      "/dashboard/artisan/bookings",
      "/dashboard/artisan/reviews",
      "/dashboard/artisan/stats",
      "/dashboard/artisan/profile",
      "/dashboard/artisan/account",
      "/dashboard/artisan/notifications",
    ];
    for (const path of artisanPages) {
      const { status } = await lay(path, ngheNhan);
      ghi(status === 200, `GET ${path}`, status === 200 ? "" : `HTTP ${status}`);
    }
    for (const apiPath of ["/api/me/batches", "/api/me/products", "/api/me/workshop"]) {
      const { status } = await lay(apiPath, ngheNhan);
      ghi(status === 200, `GET ${apiPath}`, status === 200 ? "" : `HTTP ${status}`);
    }
    const adminPage = await lay("/dashboard/admin", ngheNhan);
    ghi(adminPage.status === 307 && adminPage.location.includes("/forbidden"), "RBAC: Nghệ nhân vào /dashboard/admin bị chặn", `HTTP ${adminPage.status} → ${adminPage.location}`);
    const adminApi = await lay("/api/admin/stats", ngheNhan);
    ghi(adminApi.status === 403, "RBAC: Nghệ nhân gọi /api/admin/stats nhận 403", `HTTP ${adminApi.status}`);
  }

  const admin = await dangNhapDemo("admin");
  if (admin) {
    const { status } = await lay("/dashboard/admin", admin);
    ghi(status === 200, "GET /dashboard/admin", status === 200 ? "" : `HTTP ${status}`);
  }

  console.log(`\n${dat} mục đạt, ${loi.length} mục lỗi.`);
  if (loi.length) {
    console.error(`\nCác mục lỗi:\n- ${loi.join("\n- ")}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

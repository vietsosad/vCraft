import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { VImage } from "@/components/ui/vimage";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/motion/theme-toggle";
import { cn } from "@/lib/cn";
import manifest from "../../../public/seed/manifest.json";
import { CanhCong } from "./canh-cong";

export type Portal = "customer" | "artisan" | "admin";

const PORTAL_STYLE: Record<Portal, { tile: string; name: string; tone: "lam" | "datnung" | "ngoc"; text: string; pattern: string }> = {
  customer: { tile: "tile-lam", name: "Cổng khách hàng", tone: "lam", text: "text-lam", pattern: "tile-hoavan" },
  artisan: { tile: "tile-dat", name: "Cổng nghệ nhân", tone: "datnung", text: "text-datnung", pattern: "tile-ran" },
  admin: { tile: "tile-ngoc", name: "Cổng Ban quản lý", tone: "ngoc", text: "text-ngoc", pattern: "tile-hoavan" },
};

/** Viên hoa văn trống đồng (vòng tròn men ngọc trên sứ) cho cổng Ban quản lý. */
function VanTrong() {
  return (
    <svg width="100%" height="100%" aria-hidden className="block bg-su">
      <defs>
        <pattern id="van-trong" width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" className="stroke-ngoc">
            <circle cx="28" cy="28" r="22" strokeWidth="2" opacity=".7" />
            <circle cx="28" cy="28" r="14" strokeWidth="1.5" strokeDasharray="3 4" opacity=".6" />
            <circle cx="28" cy="28" r="5" strokeWidth="2" opacity=".8" />
            <circle cx="0" cy="0" r="6" strokeWidth="1.5" opacity=".45" />
            <circle cx="56" cy="0" r="6" strokeWidth="1.5" opacity=".45" />
            <circle cx="0" cy="56" r="6" strokeWidth="1.5" opacity=".45" />
            <circle cx="56" cy="56" r="6" strokeWidth="1.5" opacity=".45" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#van-trong)" />
    </svg>
  );
}

/**
 * Bố cục trang xác thực: biểu mẫu là phần chính (bên phải, cột rộng hơn); bên trái là một bức ghép gọn
 * gồm ảnh thật, một viên hoa văn và viên men mang tên cổng – mỗi cổng giữ màu men của khu nó dẫn tới.
 *
 * `login`: biến thể của ba trang đăng nhập ("Ba cổng vào làng") – trong bức ghép, ảnh tĩnh thay bằng cảnh sống của
 * cổng (bến sông / xưởng với lò bậc thang / hiên đình, xem canh-cong.tsx); trên điện thoại là dải cảnh thấp phía trên
 * dấu vCraft. Mỗi họ chữ một vai (cong.css): tên cổng là biển hoành phi gốm Phudu chữ hoa thếp chỉ vàng (viên men
 * trong bức ghép, biển nhỏ treo trên dải cảnh ở điện thoại) và chỉ xuất hiện ở đó; lời chào là Alegreya viết bằng
 * mực men của cổng; câu dẫn là giọng kể Alegreya; biểu mẫu là Be Vietnam Pro. Tỷ lệ 44/56, khung biểu mẫu 29rem,
 * chỉ căn giữa theo chiều dọc khi cửa sổ đủ cao; biển cổng và lớp cảnh vào trong khoảng 240ms (tiêu đề và biểu mẫu
 * sẵn sàng từ khung hình đầu). Các trang đăng ký và mật khẩu giữ bố cục mặc định với ảnh thật.
 */
export function AuthShell({
  title,
  subtitle,
  children,
  image = "artisan-paint",
  portal = "customer",
  aside,
  wide = false,
  login = false,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  image?: keyof typeof manifest;
  portal?: Portal;
  aside?: ReactNode;
  wide?: boolean;
  login?: boolean;
}) {
  const style = PORTAL_STYLE[portal];
  return (
    <div className={cn("grid min-h-dvh", login ? "cong lg:grid-cols-[minmax(0,44fr)_minmax(0,56fr)]" : "lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1fr)]")}>
      <div className="grout relative hidden p-6 lg:block">
        <div className="mosaic sticky top-[calc(var(--demo-h)+1.5rem)] h-[calc(100dvh-3rem-var(--demo-h))] grid-cols-4 grid-rows-6">
          {login ? (
            <>
              <div className="tile cong-anh col-span-4 row-span-5 overflow-hidden">
                <CanhCong portal={portal} idp="ghep" />
              </div>
              {portal === "admin" ? (
                <div className="tile col-span-1 row-span-1 overflow-hidden" aria-hidden><VanTrong /></div>
              ) : (
                <div className={cn("tile col-span-1 row-span-1", style.pattern)} aria-hidden />
              )}
              <div className={cn("tile cong-men bien-cong bien-cong-lon col-span-3 row-span-1", style.tile)}>
                <p className="bien-cong-chu dau-hieu font-display">{style.name}</p>
              </div>
            </>
          ) : (
            <>
              <div className="tile col-span-4 row-span-5 bg-nga-sau">
                <VImage image={manifest[image]} ratio="auto" sizes="34vw" priority className="h-full" imgClassName="h-full object-cover" />
              </div>
              <div className={cn("tile col-span-1 row-span-1", style.pattern)} aria-hidden />
              <div className={cn("tile col-span-3 row-span-1 flex items-end p-3 text-giay", style.tile)}>
                <p className="dau-hieu font-display text-lg leading-none">{style.name}</p>
              </div>
            </>
          )}
        </div>
      </div>
      <div className={cn("flex flex-col px-4 md:px-10", login ? "py-4 sm:py-6" : "py-6")}>
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-tile)] px-2 text-sm text-tro transition-colors duration-150 hover:text-muc">
            <ArrowLeft className="size-4" aria-hidden /> Trang triển lãm
          </Link>
          <ThemeToggle />
        </div>
        {login && (
          <div className="cong-anh relative mx-auto mt-2 aspect-[12/5] w-full max-w-[29rem] overflow-hidden rounded-[10px] shadow-[inset_0_1px_0_rgb(255_255_255/0.28),inset_0_-2px_0_rgb(0_0_0/0.08),var(--shadow-soft)] lg:hidden">
            <CanhCong portal={portal} idp="dai" day />
            <p className={cn("tile cong-men bien-cong bien-cong-nho absolute left-1/2 top-3 -translate-x-1/2", style.tile)}>
              <span className="bien-cong-chu dau-hieu font-display">{style.name}</span>
            </p>
          </div>
        )}
        {login ? (
          <div className="mx-auto flex w-full max-w-[29rem] flex-1 flex-col py-8 [@media(min-height:860px)]:justify-center">
            <Logo tone={style.tone} className="mb-7 self-start md:mb-10" />
            <h1 className={cn("giong-ke cong-chao", style.text)}>{title}</h1>
            <p className="giong-ke cong-dan mb-8 mt-3">{subtitle}</p>
            {children}
            {aside && <div className="mt-12">{aside}</div>}
          </div>
        ) : (
          <div className={cn("mx-auto flex w-full flex-1 flex-col justify-center py-10", wide ? "max-w-2xl" : "max-w-md")}>
            <Logo tone={style.tone} sub={style.name} className="mb-8" />
            <h1>{title}</h1>
            <p className="mb-7 mt-2 text-tro">{subtitle}</p>
            {children}
            {aside && <div className="mt-10">{aside}</div>}
          </div>
        )}
      </div>
    </div>
  );
}

/** Ba cổng ở cuối trang đăng nhập – cho người vào nhầm cửa. Mục đang mở: phủ men của cổng, chữ đậm, nổi lên một lớp. */
export function PortalSwitch({ current }: { current: Portal }) {
  const items: { key: Portal; href: string; label: string }[] = [
    { key: "customer", href: "/login", label: "Khách hàng" },
    { key: "artisan", href: "/login/artisan", label: "Nghệ nhân" },
    { key: "admin", href: "/login/admin", label: "Ban quản lý" },
  ];
  return (
    <nav aria-labelledby="chon-cong">
      <p id="chon-cong" className="mb-2 text-sm text-tro">Đăng nhập với vai trò khác</p>
      <ul className="grid grid-cols-3 gap-1 rounded-[10px] bg-vua p-1 text-center text-sm">
        {items.map((i) => (
          <li key={i.key}>
            <Link
              href={i.href}
              aria-current={i.key === current ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center justify-center rounded-[7px] px-2 py-2 leading-tight transition-[background-color,color,box-shadow] duration-150",
                i.key === current ? cn(PORTAL_STYLE[i.key].tile, "font-semibold text-giay shadow-soft") : "bg-su font-medium text-tro hover:bg-nga-dam hover:text-muc",
              )}
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

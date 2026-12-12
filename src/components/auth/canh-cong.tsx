import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import type { Portal } from "./auth-shell";

/**
 * Cảnh của ba cổng đăng nhập (thiết kế "Ba cổng vào làng", duyệt 29/11/2026): SVG tự vẽ, màu theo biến của
 * src/styles/cong.css nên tự đổi ngày/đêm theo giao diện; đồ gốm là ảnh tách nền thật trong /seed/cutout.
 * - Khách hàng: bến sông Đường làng, thuyền chở hũ và bát men ngọc cập bến.
 * - Nghệ nhân: lò bậc thang năm khoang đỏ lửa, bàn xoay với bình mộc, kệ gỗ bày gốm men lam.
 * - Ban quản lý: từ hiên đình nhìn ra bản đồ làng (xưởng đang mở, triện xác thực, đường điều phối đơn sỉ).
 *
 * `idp`: tiền tố id riêng cho mỗi lần vẽ (bức ghép máy tính và dải cảnh điện thoại cùng nằm trên một trang).
 * `day`: dải cảnh thấp trên điện thoại, giữ phần đáy của cảnh (thuyền, bàn xoay, trống đình).
 */
const LOP: Record<Portal, string> = { customer: "canh-khach", artisan: "canh-nghenhan", admin: "canh-bql" };

export function CanhCong({ portal, idp, day = false }: { portal: Portal; idp: string; day?: boolean }) {
  const p = `${idp}-`;
  const khung = day ? "xMidYMax slice" : "xMidYMid slice";
  return (
    <div className={cn("canh", LOP[portal])}>
      {portal === "customer" ? <CanhKhach p={p} khung={khung} /> : portal === "artisan" ? <CanhNgheNhan p={p} khung={khung} /> : <CanhBql p={p} khung={khung} />}
    </div>
  );
}

/** Bến sông lúc bình minh (tối: đêm hội đèn). */
function CanhKhach({ p, khung }: { p: string; khung: string }) {
  return (
    <svg viewBox="0 0 640 860" preserveAspectRatio={khung} role="img" aria-label="Bến sông làng gốm Bát Tràng: thuyền chở hũ và bát men ngọc cập bến, sau lưng là nhà ngói, đình và lò bầu tỏa khói">
      <defs>
        <linearGradient id={`${p}k-troi`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--t1)" }} />
          <stop offset=".6" style={{ stopColor: "var(--t2)" }} />
          <stop offset="1" style={{ stopColor: "var(--t3)" }} />
        </linearGradient>
        <radialGradient id={`${p}k-quang`}>
          <stop offset="0" style={{ stopColor: "var(--quang)" }} stopOpacity=".95" />
          <stop offset="1" style={{ stopColor: "var(--quang)" }} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}k-song`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--s1)" }} />
          <stop offset="1" style={{ stopColor: "var(--s2)" }} />
        </linearGradient>
        <pattern id={`${p}k-may`} width="60" height="26" patternUnits="userSpaceOnUse">
          <path d="M0 16 Q15 4 30 16 T60 16" fill="none" strokeWidth="1.6" opacity=".5" style={{ stroke: "var(--van)" }} />
          <path d="M14 23 q6 -5 12 0" fill="none" strokeWidth="1.2" opacity=".35" style={{ stroke: "var(--van)" }} />
        </pattern>
      </defs>

      <rect width="640" height="860" fill={`url(#${p}k-troi)`} />

      <g className="lop-sao" fill="#fffdf8">
        <circle className="c-sao" cx="70" cy="90" r="1.6" />
        <circle className="c-sao" cx="180" cy="150" r="1.2" style={{ animationDelay: ".8s" }} />
        <circle className="c-sao" cx="250" cy="60" r="1.8" style={{ animationDelay: "1.6s" }} />
        <circle className="c-sao" cx="330" cy="120" r="1.2" style={{ animationDelay: ".4s" }} />
        <circle className="c-sao" cx="590" cy="90" r="1.5" style={{ animationDelay: "2.2s" }} />
        <circle className="c-sao" cx="560" cy="360" r="1.1" style={{ animationDelay: "1.1s" }} />
        <circle className="c-sao" cx="120" cy="330" r="1.3" style={{ animationDelay: "2.6s" }} />
        <circle className="c-sao" cx="300" cy="300" r="1.1" style={{ animationDelay: "1.9s" }} />
      </g>

      <circle cx="448" cy="236" r="176" fill={`url(#${p}k-quang)`} />
      <g className="c-trong">
        <circle cx="448" cy="236" r="70" style={{ fill: "var(--mt)" }} />
        <circle cx="448" cy="236" r="60" fill="none" strokeWidth="3" style={{ stroke: "var(--vanh)" }} />
        <circle cx="448" cy="236" r="47" fill="none" strokeWidth="2" strokeDasharray="4 5" style={{ stroke: "var(--vanh)" }} />
        <circle cx="448" cy="236" r="34" fill="none" strokeWidth="1.5" style={{ stroke: "var(--vanh)" }} />
        <polygon points="448.0,210.0 450.6,226.3 461.0,213.5 455.1,228.9 470.5,223.0 457.7,233.4 474.0,236.0 457.7,238.6 470.5,249.0 455.1,243.1 461.0,258.5 450.6,245.7 448.0,262.0 445.4,245.7 435.0,258.5 440.9,243.1 425.5,249.0 438.3,238.6 422.0,236.0 438.3,233.4 425.5,223.0 440.9,228.9 435.0,213.5 445.4,226.3" style={{ fill: "var(--vanh)" }} />
      </g>

      <g className="c-chim" fill="none" strokeWidth="2" strokeLinecap="round" style={{ stroke: "var(--mai2)" }} opacity=".55">
        <path d="M40 170 q8 -7 15 0 q7 -7 15 0" />
        <path d="M84 150 q6 -5 11 0 q5 -5 11 0" />
        <path d="M70 196 q5 -4 9 0 q4 -4 9 0" />
      </g>

      <path d="M0 528 C 110 500 230 512 340 502 C 450 492 560 506 640 494 V 600 H0 Z" style={{ fill: "var(--doi1)" }} />
      <path d="M0 572 C 150 556 320 566 640 552 V 610 H 0 Z" style={{ fill: "var(--doi2)" }} />

      <g>
        <path d="M52 594 V556 C52 545 61 538 68 534 V500 H80 V534 C87 538 96 545 96 556 V594 Z" style={{ fill: "var(--mai)" }} />
        <path className="c-lua" d="M66 594 V583 a8 8 0 0 1 16 0 V594 Z" style={{ fill: "var(--lua)" }} />
        <circle className="c-khoi" cx="74" cy="492" r="7" style={{ fill: "var(--khoi)" }} />
        <circle className="c-khoi" cx="74" cy="492" r="8" style={{ fill: "var(--khoi)", animationDelay: "2.4s" }} />
        <circle className="c-khoi" cx="74" cy="492" r="6" style={{ fill: "var(--khoi)", animationDelay: "4.7s" }} />

        <rect x="116" y="566" width="74" height="28" style={{ fill: "var(--tuong)" }} />
        <path d="M104 570 L124 546 H182 L202 570 Q153 563 104 570 Z" style={{ fill: "var(--mai)" }} />
        <rect x="146" y="576" width="14" height="18" style={{ fill: "var(--cua)" }} />
        <rect x="124" y="574" width="12" height="8" style={{ fill: "var(--cua)" }} />
        <rect x="170" y="574" width="12" height="8" style={{ fill: "var(--cua)" }} />

        <rect x="238" y="560" width="140" height="34" style={{ fill: "var(--tuong)" }} />
        <path d="M212 566 Q224 562 230 550 L256 526 H360 L386 550 Q392 562 404 566 Q308 556 212 566 Z" style={{ fill: "var(--mai)" }} />
        <path d="M262 528 L280 510 H336 L354 528 Z" style={{ fill: "var(--mai2)" }} />
        <path d="M212 566 q-6 -10 2 -16 M404 566 q6 -10 -2 -16" fill="none" strokeWidth="3" strokeLinecap="round" style={{ stroke: "var(--mai2)" }} />
        <rect x="296" y="572" width="24" height="22" style={{ fill: "var(--cua)" }} />
        <rect x="254" y="572" width="14" height="10" style={{ fill: "var(--cua)" }} />
        <rect x="348" y="572" width="14" height="10" style={{ fill: "var(--cua)" }} />
        <g className="lop-den">
          <ellipse cx="270" cy="586" rx="4" ry="5.5" fill="#d9502e" /><circle cx="270" cy="586" r="12" fill="#ffb56b" opacity=".3" />
          <ellipse cx="346" cy="586" rx="4" ry="5.5" fill="#d9502e" /><circle cx="346" cy="586" r="12" fill="#ffb56b" opacity=".3" />
        </g>

        <path d="M404 594 V552 C404 540 414 532 422 528 V488 H436 V528 C444 532 454 540 454 552 V594 Z" style={{ fill: "var(--mai)" }} />
        <path className="c-lua" d="M420 594 V582 a9 9 0 0 1 18 0 V594 Z" style={{ fill: "var(--lua)", animationDelay: ".5s" }} />
        <circle className="c-khoi" cx="429" cy="480" r="7" style={{ fill: "var(--khoi)", animationDelay: "1.2s" }} />
        <circle className="c-khoi" cx="429" cy="480" r="9" style={{ fill: "var(--khoi)", animationDelay: "3.6s" }} />
        <circle className="c-khoi" cx="429" cy="480" r="6" style={{ fill: "var(--khoi)", animationDelay: "6s" }} />

        <rect x="480" y="568" width="84" height="26" style={{ fill: "var(--tuong)" }} />
        <path d="M466 572 L488 548 H556 L578 572 Q522 565 466 572 Z" style={{ fill: "var(--mai)" }} />
        <rect x="512" y="576" width="14" height="18" style={{ fill: "var(--cua)" }} />
        <rect x="490" y="575" width="12" height="8" style={{ fill: "var(--cua)" }} />
        <rect x="538" y="575" width="12" height="8" style={{ fill: "var(--cua)" }} />
      </g>

      <g className="c-tre" fill="none" strokeLinecap="round" style={{ stroke: "var(--tre)" }}>
        <path d="M612 600 C 606 520 604 460 596 380" strokeWidth="4" />
        <path d="M626 600 C 624 520 628 470 636 400" strokeWidth="3.5" />
        <path d="M598 420 q-18 -2 -30 8 M600 470 q-20 0 -30 10 M632 430 q14 -6 22 -2 M630 480 q12 -4 20 0 M604 520 q-16 2 -26 12" strokeWidth="3" />
      </g>

      <rect x="0" y="594" width="640" height="266" fill={`url(#${p}k-song)`} />
      <g className="c-song"><rect x="0" y="606" width="700" height="254" fill={`url(#${p}k-may)`} /></g>
      <g className="c-song-2" opacity=".45"><rect x="-30" y="619" width="730" height="241" fill={`url(#${p}k-may)`} /></g>

      <g className="c-thuyen-xa" opacity=".5">
        <path d="M0 640 Q24 648 50 640 L46 646 Q24 652 4 646 Z" style={{ fill: "var(--mai2)" }} />
        <path d="M18 640 Q24 628 32 640 Z" style={{ fill: "var(--mai2)" }} />
      </g>

      <g>
        <path d="M0 676 H168 L214 744 V760 H0 Z" style={{ fill: "var(--ben)" }} />
        <path d="M0 694 H180 M0 712 H192 M0 730 H204" fill="none" strokeWidth="2" style={{ stroke: "var(--ben2)" }} />
        <rect x="28" y="744" width="10" height="70" style={{ fill: "var(--ben2)" }} />
        <rect x="104" y="744" width="10" height="64" style={{ fill: "var(--ben2)" }} />
        <rect x="190" y="756" width="10" height="56" style={{ fill: "var(--ben2)" }} />
        <path d="M40 676 C30 664 32 650 42 642 C44 636 42 630 44 626 H60 C62 630 60 636 62 642 C72 650 74 664 64 676 Z" fill="#1f4e9a" />
        <path d="M36 656 H68" stroke="#fffdf8" strokeWidth="2" opacity=".55" />
        <path d="M84 676 C78 662 82 646 96 640 H112 C126 646 130 662 124 676 Z" fill="#a34a23" />
        <path d="M138 676 C134 668 136 660 142 656 V650 H154 V656 C160 660 162 668 158 676 Z" fill="#5e8f7b" />
      </g>

      <g className="c-thuyen">
        <path d="M200 742 Q330 772 470 740 L452 762 Q330 790 220 762 Z" style={{ fill: "var(--mai2)" }} />
        <path d="M206 744 Q330 772 464 742" fill="none" stroke="#8a5a3a" strokeWidth="3" />
        <path d="M446 744 L506 606" strokeWidth="4" strokeLinecap="round" style={{ stroke: "var(--mai)" }} />
        <image href="/seed/cutout/ngoc-jar.webp" x="284" y="660" width="76" height="88" preserveAspectRatio="xMidYMax meet" />
        <image href="/seed/cutout/ngoc-bowl.webp" x="366" y="702" width="72" height="48" preserveAspectRatio="xMidYMax meet" />
        <path d="M228 748 L231 716 H243 L246 748 Z" fill="#1f4e9a" />
        <circle cx="237" cy="709" r="6" fill="#e9c9a6" />
        <path d="M221 708 L237 690 L253 708 Q237 712 221 708 Z" fill="#c8962e" stroke="#84600f" strokeWidth="1" />
      </g>
      <path d="M232 800 h46 M300 806 h60 M380 798 h40" stroke="#fffdf8" strokeWidth="2" strokeLinecap="round" opacity=".35" />

      <g className="lop-den">
        <g><path d="M96 812 q8 -8 16 0 q-8 6 -16 0 Z" fill="#ee8a43" /><circle cx="104" cy="808" r="12" fill="#ffb56b" opacity=".35" /></g>
        <g><path d="M520 790 q8 -8 16 0 q-8 6 -16 0 Z" fill="#ee8a43" /><circle cx="528" cy="786" r="12" fill="#ffb56b" opacity=".35" /></g>
        <g><path d="M580 836 q7 -7 14 0 q-7 5 -14 0 Z" fill="#ee8a43" /><circle cx="587" cy="832" r="10" fill="#ffb56b" opacity=".35" /></g>
      </g>
    </svg>
  );
}

/** Trong xưởng: lò bậc thang, bàn xoay, kệ gốm (tối: ca đêm canh lò). */
function CanhNgheNhan({ p, khung }: { p: string; khung: string }) {
  return (
    <svg viewBox="0 0 640 860" preserveAspectRatio={khung} role="img" aria-label="Trong xưởng gốm: lò bậc thang năm khoang đang đỏ lửa, bàn xoay với chiếc bình mộc đang vuốt, kệ gỗ bày bình men lam và chén men lam thật">
      <defs>
        <linearGradient id={`${p}n-tuong`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--w1)" }} />
          <stop offset="1" style={{ stopColor: "var(--w2)" }} />
        </linearGradient>
        <pattern id={`${p}n-gach`} width="64" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 .75 H64 M0 20.75 H64 M16 0 V20 M48 20 V40" fill="none" strokeWidth="1.5" opacity=".55" style={{ stroke: "var(--gach)" }} />
        </pattern>
        <radialGradient id={`${p}n-lua`} cx=".5" cy="1" r=".95">
          <stop offset="0" style={{ stopColor: "var(--l1)" }} />
          <stop offset=".45" style={{ stopColor: "var(--l2)" }} />
          <stop offset=".9" style={{ stopColor: "var(--l3)" }} />
        </radialGradient>
        <linearGradient id={`${p}n-bong`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".28" />
          <stop offset=".3" stopColor="#fff" stopOpacity=".3" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".32" />
        </linearGradient>
        <clipPath id={`${p}n-vo`}><path d="M226 790 C 210 774 206 748 216 728 C 222 716 234 710 236 698 C 237 690 233 684 231 678 L269 678 C267 684 263 690 264 698 C266 710 278 716 284 728 C294 748 290 774 274 790 Z" /></clipPath>
      </defs>

      <rect width="640" height="860" fill={`url(#${p}n-tuong)`} />
      <rect width="640" height="740" fill={`url(#${p}n-gach)`} />

      <path d="M64 214 L178 214 L360 736 L150 736 Z" opacity=".28" style={{ fill: "var(--sang)" }} />
      <rect x="58" y="86" width="126" height="132" rx="6" style={{ fill: "var(--go2)" }} />
      <rect x="68" y="96" width="106" height="112" rx="3" style={{ fill: "var(--sang)" }} />
      <path d="M121 96 V208 M68 152 H174" strokeWidth="6" style={{ stroke: "var(--go2)" }} />

      <path d="M16 736 V700 H136 V616 H248 V532 H360 V448 H472 V364 H604 V400 H508 V484 H396 V568 H284 V652 H172 V736 Z" style={{ fill: "var(--lo2)" }} />
      <path d="M16 736 V700 H136 V616 H248 V532 H360 V448 H472 V364 H604 V400 H508 V484 H396 V568 H284 V652 H172 V736 Z" fill={`url(#${p}n-gach)`} opacity=".7" />

      <rect x="586" y="146" width="32" height="222" style={{ fill: "var(--lo2)" }} />
      <rect x="580" y="140" width="44" height="12" rx="2" style={{ fill: "var(--lo)" }} />
      <circle className="c-khoi" cx="602" cy="130" r="8" style={{ fill: "var(--khoi)" }} />
      <circle className="c-khoi" cx="602" cy="130" r="10" style={{ fill: "var(--khoi)", animationDelay: "2.3s" }} />
      <circle className="c-khoi" cx="602" cy="130" r="7" style={{ fill: "var(--khoi)", animationDelay: "4.6s" }} />

      <g>
        <path d="M472 364 V318 Q472 260 536 260 Q600 260 600 318 V364 Z" style={{ fill: "var(--lo)" }} />
        <path d="M484 324 Q484 272 536 272 Q588 272 588 324 M498 330 Q498 286 536 286 Q574 286 574 330" fill="none" strokeWidth="2" opacity=".55" style={{ stroke: "var(--lovien)" }} />
        <ellipse cx="512" cy="278" rx="5" ry="3" style={{ fill: "var(--mieng)" }} /><ellipse cx="560" cy="278" rx="5" ry="3" style={{ fill: "var(--mieng)" }} />
        <circle cx="536" cy="352" r="30" fill="#ee8a43" opacity=".22" className="c-lua" style={{ animationDelay: "1.40s" }} />
        <path d="M518 364 V342 a18 18 0 0 1 36 0 V364 Z" style={{ fill: "var(--mieng)" }} />
        <path className="c-lua" d="M518 364 V342 a18 18 0 0 1 36 0 V364 Z" fill={`url(#${p}n-lua)`} style={{ animationDelay: "1.40s" }} />
        <circle className="c-tan" cx="530" cy="340" r="2" fill="#ffd28a" style={{ animationDelay: "2.4s", "--dx": "10px" } as CSSProperties} />
        <circle className="c-tan" cx="540" cy="340" r="2" fill="#ffd28a" style={{ animationDelay: "3.9s", "--dx": "-12px" } as CSSProperties} />
        <circle className="c-tan" cx="546" cy="340" r="2" fill="#ffd28a" style={{ animationDelay: "5.4s", "--dx": "16px" } as CSSProperties} />
        <path d="M360 448 V402 Q360 344 424 344 Q488 344 488 402 V448 Z" style={{ fill: "var(--lo)" }} />
        <path d="M372 408 Q372 356 424 356 Q476 356 476 408 M386 414 Q386 370 424 370 Q462 370 462 414" fill="none" strokeWidth="2" opacity=".55" style={{ stroke: "var(--lovien)" }} />
        <ellipse cx="400" cy="362" rx="5" ry="3" style={{ fill: "var(--mieng)" }} /><ellipse cx="448" cy="362" rx="5" ry="3" style={{ fill: "var(--mieng)" }} />
        <circle cx="424" cy="436" r="30" fill="#ee8a43" opacity=".22" className="c-lua" style={{ animationDelay: "1.05s" }} />
        <path d="M406 448 V426 a18 18 0 0 1 36 0 V448 Z" style={{ fill: "var(--mieng)" }} />
        <path className="c-lua" d="M406 448 V426 a18 18 0 0 1 36 0 V448 Z" fill={`url(#${p}n-lua)`} style={{ animationDelay: "1.05s" }} />
        <circle className="c-tan" cx="418" cy="424" r="2" fill="#ffd28a" style={{ animationDelay: "1.8s", "--dx": "10px" } as CSSProperties} />
        <circle className="c-tan" cx="428" cy="424" r="2" fill="#ffd28a" style={{ animationDelay: "3.3s", "--dx": "-12px" } as CSSProperties} />
        <circle className="c-tan" cx="434" cy="424" r="2" fill="#ffd28a" style={{ animationDelay: "4.8s", "--dx": "16px" } as CSSProperties} />
        <path d="M248 532 V486 Q248 428 312 428 Q376 428 376 486 V532 Z" style={{ fill: "var(--lo)" }} />
        <path d="M260 492 Q260 440 312 440 Q364 440 364 492 M274 498 Q274 454 312 454 Q350 454 350 498" fill="none" strokeWidth="2" opacity=".55" style={{ stroke: "var(--lovien)" }} />
        <ellipse cx="288" cy="446" rx="5" ry="3" style={{ fill: "var(--mieng)" }} /><ellipse cx="336" cy="446" rx="5" ry="3" style={{ fill: "var(--mieng)" }} />
        <circle cx="312" cy="520" r="30" fill="#ee8a43" opacity=".22" className="c-lua" style={{ animationDelay: "0.70s" }} />
        <path d="M294 532 V510 a18 18 0 0 1 36 0 V532 Z" style={{ fill: "var(--mieng)" }} />
        <path className="c-lua" d="M294 532 V510 a18 18 0 0 1 36 0 V532 Z" fill={`url(#${p}n-lua)`} style={{ animationDelay: "0.70s" }} />
        <circle className="c-tan" cx="306" cy="508" r="2" fill="#ffd28a" style={{ animationDelay: "1.2s", "--dx": "10px" } as CSSProperties} />
        <circle className="c-tan" cx="316" cy="508" r="2" fill="#ffd28a" style={{ animationDelay: "2.7s", "--dx": "-12px" } as CSSProperties} />
        <circle className="c-tan" cx="322" cy="508" r="2" fill="#ffd28a" style={{ animationDelay: "4.2s", "--dx": "16px" } as CSSProperties} />
        <path d="M136 616 V570 Q136 512 200 512 Q264 512 264 570 V616 Z" style={{ fill: "var(--lo)" }} />
        <path d="M148 576 Q148 524 200 524 Q252 524 252 576 M162 582 Q162 538 200 538 Q238 538 238 582" fill="none" strokeWidth="2" opacity=".55" style={{ stroke: "var(--lovien)" }} />
        <ellipse cx="176" cy="530" rx="5" ry="3" style={{ fill: "var(--mieng)" }} /><ellipse cx="224" cy="530" rx="5" ry="3" style={{ fill: "var(--mieng)" }} />
        <circle cx="200" cy="604" r="30" fill="#ee8a43" opacity=".22" className="c-lua" style={{ animationDelay: "0.35s" }} />
        <path d="M182 616 V594 a18 18 0 0 1 36 0 V616 Z" style={{ fill: "var(--mieng)" }} />
        <path className="c-lua" d="M182 616 V594 a18 18 0 0 1 36 0 V616 Z" fill={`url(#${p}n-lua)`} style={{ animationDelay: "0.35s" }} />
        <circle className="c-tan" cx="194" cy="592" r="2" fill="#ffd28a" style={{ animationDelay: "0.6s", "--dx": "10px" } as CSSProperties} />
        <circle className="c-tan" cx="204" cy="592" r="2" fill="#ffd28a" style={{ animationDelay: "2.1s", "--dx": "-12px" } as CSSProperties} />
        <circle className="c-tan" cx="210" cy="592" r="2" fill="#ffd28a" style={{ animationDelay: "3.6s", "--dx": "16px" } as CSSProperties} />
        <path d="M24 700 V654 Q24 596 88 596 Q152 596 152 654 V700 Z" style={{ fill: "var(--lo)" }} />
        <path d="M36 660 Q36 608 88 608 Q140 608 140 660 M50 666 Q50 622 88 622 Q126 622 126 666" fill="none" strokeWidth="2" opacity=".55" style={{ stroke: "var(--lovien)" }} />
        <ellipse cx="64" cy="614" rx="5" ry="3" style={{ fill: "var(--mieng)" }} /><ellipse cx="112" cy="614" rx="5" ry="3" style={{ fill: "var(--mieng)" }} />
        <circle cx="88" cy="688" r="30" fill="#ee8a43" opacity=".22" className="c-lua" style={{ animationDelay: "0.00s" }} />
        <path d="M70 700 V678 a18 18 0 0 1 36 0 V700 Z" style={{ fill: "var(--mieng)" }} />
        <path className="c-lua" d="M70 700 V678 a18 18 0 0 1 36 0 V700 Z" fill={`url(#${p}n-lua)`} style={{ animationDelay: "0.00s" }} />
        <circle className="c-tan" cx="82" cy="676" r="2" fill="#ffd28a" style={{ animationDelay: "0.0s", "--dx": "10px" } as CSSProperties} />
        <circle className="c-tan" cx="92" cy="676" r="2" fill="#ffd28a" style={{ animationDelay: "1.5s", "--dx": "-12px" } as CSSProperties} />
        <circle className="c-tan" cx="98" cy="676" r="2" fill="#ffd28a" style={{ animationDelay: "3.0s", "--dx": "16px" } as CSSProperties} />
      </g>

      <rect x="0" y="736" width="640" height="124" style={{ fill: "var(--nen)" }} />
      <path d="M0 760 H640 M0 796 H640 M0 836 H640" fill="none" strokeWidth="2" opacity=".6" style={{ stroke: "var(--nen2)" }} />

      <g>
        <rect x="388" y="600" width="10" height="260" style={{ fill: "var(--go2)" }} />
        <rect x="616" y="600" width="10" height="260" style={{ fill: "var(--go2)" }} />
        <rect x="376" y="640" width="262" height="12" rx="2" style={{ fill: "var(--go)" }} />
        <rect x="376" y="760" width="262" height="12" rx="2" style={{ fill: "var(--go)" }} />
        <path d="M414 640 C 404 626 408 610 420 604 H440 C452 610 456 626 446 640 Z" style={{ fill: "var(--moc)" }} />
        <path d="M470 640 C 462 632 462 622 468 618 H508 C514 622 514 632 506 640 Z" style={{ fill: "var(--moc)" }} />
        <path d="M538 640 C 526 624 530 598 546 588 V578 H560 V588 C576 598 580 624 568 640 Z" style={{ fill: "var(--moc)" }} />
        <path d="M414 640 C 404 626 408 610 420 604 H440 M538 640 C 526 624 530 598 546 588" fill="none" strokeWidth="2" opacity=".45" style={{ stroke: "var(--mocb)" }} />
        <image href="/seed/cutout/chu-dau-jar.webp" x="404" y="650" width="96" height="112" preserveAspectRatio="xMidYMax meet" />
        <image href="/seed/cutout/lam-tea-bowl-2.webp" x="512" y="710" width="84" height="52" preserveAspectRatio="xMidYMax meet" />
      </g>

      <ellipse cx="250" cy="842" rx="104" ry="12" fill="#1c1a17" opacity=".16" />
      <rect x="232" y="796" width="36" height="48" rx="3" style={{ fill: "var(--go2)" }} />
      <g transform="translate(250 794) scale(1 .24)">
        <g className="c-quay-nhanh">
          <circle r="96" style={{ fill: "var(--banx)" }} />
          <circle r="82" fill="none" strokeWidth="5" style={{ stroke: "var(--banx2)" }} />
          <path d="M0 -94 V94 M-94 0 H94 M-66 -66 L66 66 M-66 66 L66 -66" stroke="#ecdfc6" strokeWidth="5" opacity=".55" />
        </g>
      </g>
      <g clipPath={`url(#${p}n-vo)`}>
        <rect x="200" y="672" width="100" height="124" style={{ fill: "var(--moc)" }} />
        <g className="c-vuot">
          <path d="M196 700 h132 M196 716 h132 M196 734 h132 M196 752 h132 M196 770 h132" fill="none" strokeWidth="2" strokeDasharray="10 14" opacity=".55" style={{ stroke: "var(--mocb)" }} />
        </g>
        <rect x="200" y="672" width="100" height="124" fill={`url(#${p}n-bong)`} />
      </g>
      <ellipse cx="250" cy="679" rx="19" ry="4" opacity=".55" style={{ fill: "var(--mocb)" }} />
    </svg>
  );
}

/** Hiên đình nhìn ra làng (tối: đêm có đèn lồng). */
function CanhBql({ p, khung }: { p: string; khung: string }) {
  return (
    <svg viewBox="0 0 640 860" preserveAspectRatio={khung} role="img" aria-label="Từ hiên đình làng nhìn ra cả làng: dòng sông, những con ngõ, các xưởng đang mở cửa sáng chấm ngọc, một xưởng mang triện xác thực, đường điều phối đơn sỉ chạy về đình; phía trước là trống đình và chiếc đĩa men lam thật">
      <defs>
        <linearGradient id={`${p}b-troi`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--t1)" }} />
          <stop offset="1" style={{ stopColor: "var(--t2)" }} />
        </linearGradient>
      </defs>

      <rect width="640" height="860" fill={`url(#${p}b-troi)`} />
      <g className="lop-sao" fill="#fffdf8">
        <circle className="c-sao" cx="120" cy="250" r="1.5" />
        <circle className="c-sao" cx="210" cy="290" r="1.2" style={{ animationDelay: "1s" }} />
        <circle className="c-sao" cx="420" cy="262" r="1.7" style={{ animationDelay: "1.8s" }} />
        <circle className="c-sao" cx="500" cy="300" r="1.1" style={{ animationDelay: ".5s" }} />
        <circle className="c-sao" cx="330" cy="240" r="1.3" style={{ animationDelay: "2.4s" }} />
      </g>

      <path d="M40 342 C 160 318 280 330 380 322 C 470 316 540 326 600 318 V 362 H 40 Z" style={{ fill: "var(--doi)" }} />
      <rect x="0" y="352" width="640" height="508" style={{ fill: "var(--dat)" }} />
      <path d="M0 400 H640 M0 452 H640 M0 512 H640 M0 584 H640 M0 664 H640 M0 752 H640" fill="none" strokeWidth="2" opacity=".7" style={{ stroke: "var(--dat2)" }} />

      <path d="M20 560 C 170 612 270 520 400 568 C 480 598 540 640 660 628" fill="none" strokeWidth="40" strokeLinecap="round" style={{ stroke: "var(--s1)" }} />
      <path className="c-chay" d="M20 560 C 170 612 270 520 400 568 C 480 598 540 640 660 628" fill="none" strokeWidth="1.6" strokeDasharray="8 12" opacity=".55" style={{ stroke: "var(--van)" }} />

      <g fill="none" strokeWidth="9" strokeLinecap="round" style={{ stroke: "var(--duong)" }}>
        <path d="M70 800 C 170 740 230 690 300 640 C 350 606 430 600 560 600" />
        <path d="M296 646 C 292 560 292 480 304 400" />
        <path d="M100 470 C 200 470 250 450 304 430 C 360 410 450 418 580 400" />
        <path d="M430 700 C 460 664 470 640 478 610" />
      </g>
      <rect x="280" y="534" width="32" height="30" rx="3" style={{ fill: "var(--cot)" }} />
      <path d="M280 540 H312 M280 558 H312" strokeWidth="2" style={{ stroke: "var(--cot2)" }} />

      <g fill="none" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="6 8" className="c-chay" style={{ stroke: "var(--chi)" }}>
        <path d="M320 372 C 290 400 250 430 230 444" />
        <path d="M320 372 C 360 384 430 392 470 398" />
        <path d="M320 372 C 330 470 390 600 432 672" />
      </g>
      <circle cx="320" cy="372" r="7" style={{ fill: "var(--chi)" }} />

      <g>
        <g transform="translate(140 462)"><rect x="-11" y="-2" width="22" height="13" style={{ fill: "var(--tuong)" }} /><path d="M-15 0 L0 -13 L15 0 Z" style={{ fill: "var(--nha)" }} /></g>
        <g transform="translate(230 446)"><rect x="-11" y="-2" width="22" height="13" style={{ fill: "var(--tuong)" }} /><path d="M-15 0 L0 -13 L15 0 Z" style={{ fill: "var(--nha)" }} /></g>
        <g transform="translate(386 414)"><rect x="-11" y="-2" width="22" height="13" style={{ fill: "var(--tuong)" }} /><path d="M-15 0 L0 -13 L15 0 Z" style={{ fill: "var(--nha)" }} /></g>
        <g transform="translate(470 404)"><rect x="-11" y="-2" width="22" height="13" style={{ fill: "var(--tuong)" }} /><path d="M-15 0 L0 -13 L15 0 Z" style={{ fill: "var(--nha)" }} /></g>
        <g transform="translate(556 396)"><rect x="-11" y="-2" width="22" height="13" style={{ fill: "var(--tuong)" }} /><path d="M-15 0 L0 -13 L15 0 Z" style={{ fill: "var(--nha)" }} /></g>
        <g transform="translate(150 690)"><rect x="-11" y="-2" width="22" height="13" style={{ fill: "var(--tuong)" }} /><path d="M-15 0 L0 -13 L15 0 Z" style={{ fill: "var(--nha)" }} /></g>
        <g transform="translate(252 720)"><rect x="-11" y="-2" width="22" height="13" style={{ fill: "var(--tuong)" }} /><path d="M-15 0 L0 -13 L15 0 Z" style={{ fill: "var(--nha)" }} /></g>
        <g transform="translate(432 676)"><rect x="-11" y="-2" width="22" height="13" style={{ fill: "var(--tuong)" }} /><path d="M-15 0 L0 -13 L15 0 Z" style={{ fill: "var(--nha)" }} /></g>
        <g transform="translate(546 700)"><rect x="-11" y="-2" width="22" height="13" style={{ fill: "var(--tuong)" }} /><path d="M-15 0 L0 -13 L15 0 Z" style={{ fill: "var(--nha)" }} /></g>
      </g>

      <g>
        <circle className="c-nhip" cx="230" cy="424" r="6" style={{ fill: "var(--mosang)" }} />
        <circle cx="230" cy="424" r="5" style={{ fill: "var(--mo)" }} />
        <circle className="c-nhip" cx="470" cy="382" r="6" style={{ fill: "var(--mosang)", animationDelay: ".7s" }} />
        <circle cx="470" cy="382" r="5" style={{ fill: "var(--mo)" }} />
        <circle className="c-nhip" cx="432" cy="654" r="6" style={{ fill: "var(--mosang)", animationDelay: "1.4s" }} />
        <circle cx="432" cy="654" r="5" style={{ fill: "var(--mo)" }} />
        <circle className="c-nhip" cx="150" cy="668" r="6" style={{ fill: "var(--mosang)", animationDelay: "1s" }} />
        <circle cx="150" cy="668" r="5" style={{ fill: "var(--mo)" }} />
        <g transform="translate(386 390) rotate(-6)">
          <rect x="-8" y="-8" width="16" height="16" rx="2" fill="#b3261e" />
          <rect x="-5.5" y="-5.5" width="11" height="11" rx="1" fill="none" stroke="#fffdf8" strokeWidth="1.2" />
        </g>
      </g>

      <path d="M0 0 H640 V92 C 604 96 590 106 604 140 C 566 116 520 108 320 108 C 120 108 74 116 36 140 C 50 106 36 96 0 92 Z" style={{ fill: "var(--mai)" }} />
      <path d="M32 0 V98 M64 0 V102 M96 0 V104 M128 0 V106 M160 0 V106 M192 0 V107 M224 0 V107 M256 0 V108 M288 0 V108 M320 0 V108 M352 0 V108 M384 0 V108 M416 0 V107 M448 0 V107 M480 0 V106 M512 0 V106 M544 0 V104 M576 0 V102 M608 0 V98" fill="none" strokeWidth="3" opacity=".55" style={{ stroke: "var(--mai2)" }} />
      <path d="M36 140 c -10 -6 -8 -20 4 -22 c 9 -1 13 7 8 11 M604 140 c 10 -6 8 -20 -4 -22 c -9 -1 -13 7 -8 11" fill="none" strokeWidth="4" strokeLinecap="round" style={{ stroke: "var(--dao)" }} />

      <rect x="10" y="140" width="40" height="720" style={{ fill: "var(--cot)" }} />
      <rect x="18" y="140" width="6" height="720" fill="#fffdf8" opacity=".1" />
      <rect x="590" y="140" width="40" height="720" style={{ fill: "var(--cot)" }} />
      <rect x="598" y="140" width="6" height="720" fill="#fffdf8" opacity=".1" />
      <rect x="30" y="150" width="580" height="18" style={{ fill: "var(--cot2)" }} />
      <rect x="212" y="168" width="216" height="46" rx="3" style={{ fill: "var(--then)" }} />
      <rect x="218" y="174" width="204" height="34" rx="2" fill="none" strokeWidth="1.2" style={{ stroke: "var(--chi)" }} />
      <text x="320" y="197" textAnchor="middle" fill="#f3dc9f" style={{ fontFamily: "var(--font-display)", fontWeight: "800", fontSize: "15px", letterSpacing: ".06em" }}>ĐÌNH LÀNG BÁT TRÀNG</text>

      <path d="M120 168 V212 M520 168 V212" strokeWidth="2" style={{ stroke: "var(--cot2)" }} />
      <g className="c-den">
        <circle className="lop-den" cx="120" cy="230" r="28" fill="#ffb56b" opacity=".35" />
        <rect x="112" y="210" width="16" height="4" rx="1" style={{ fill: "var(--cot2)" }} />
        <ellipse cx="120" cy="230" rx="13" ry="17" fill="#d9502e" />
        <path d="M120 214 V246" stroke="#f3dc9f" strokeWidth="1" opacity=".6" />
        <path d="M120 247 V262" stroke="#c9a24e" strokeWidth="1.5" />
      </g>
      <g className="c-den" style={{ animationDelay: ".9s" }}>
        <circle className="lop-den" cx="520" cy="230" r="28" fill="#ffb56b" opacity=".35" />
        <rect x="512" y="210" width="16" height="4" rx="1" style={{ fill: "var(--cot2)" }} />
        <ellipse cx="520" cy="230" rx="13" ry="17" fill="#d9502e" />
        <path d="M520 214 V246" stroke="#f3dc9f" strokeWidth="1" opacity=".6" />
        <path d="M520 247 V262" stroke="#c9a24e" strokeWidth="1.5" />
      </g>

      <ellipse cx="150" cy="842" rx="92" ry="12" fill="#1c1a17" opacity=".18" />
      <path d="M96 840 L130 790 M204 840 L170 790" strokeWidth="10" strokeLinecap="round" style={{ stroke: "var(--cot2)" }} />
      <circle cx="150" cy="748" r="70" style={{ fill: "var(--trong)" }} />
      <g style={{ fill: "var(--chi)" }}>
        <circle cx="150" cy="682" r="3" /><circle cx="197" cy="701" r="3" /><circle cx="216" cy="748" r="3" /><circle cx="197" cy="795" r="3" />
        <circle cx="150" cy="814" r="3" /><circle cx="103" cy="795" r="3" /><circle cx="84" cy="748" r="3" /><circle cx="103" cy="701" r="3" />
      </g>
      <circle cx="150" cy="748" r="56" style={{ fill: "var(--trongmat)" }} />
      <circle cx="150" cy="748" r="44" fill="none" strokeWidth="2" opacity=".55" style={{ stroke: "var(--trong)" }} />
      <circle cx="150" cy="748" r="30" fill="none" strokeWidth="1.5" strokeDasharray="3 4" opacity=".55" style={{ stroke: "var(--trong)" }} />
      <polygon transform="translate(150 748)" points="0.0,-9.0 1.4,-3.3 6.4,-6.4 3.3,-1.4 9.0,0.0 3.3,1.4 6.4,6.4 1.4,3.3 0.0,9.0 -1.4,3.3 -6.4,6.4 -3.3,1.4 -9.0,0.0 -3.3,-1.4 -6.4,-6.4 -1.4,-3.3" opacity=".7" style={{ fill: "var(--trong)" }} />

      <path d="M458 834 L478 760 M562 834 L542 760 M470 806 H550" strokeWidth="6" strokeLinecap="round" style={{ stroke: "var(--cot2)" }} />
      <ellipse cx="510" cy="838" rx="70" ry="9" fill="#1c1a17" opacity=".16" />
      <image href="/seed/cutout/lam-big-plate.webp" x="438" y="664" width="144" height="144" preserveAspectRatio="xMidYMid meet" />
    </svg>
  );
}

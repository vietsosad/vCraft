"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertTriangle, ArrowRight, Eye, EyeOff } from "lucide-react";
import { api, ApiError, zodFieldErrors } from "@/lib/api-client";
import { loginSchema } from "@/lib/validators/auth";
import { Field, Input } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import type { Portal } from "./auth-shell";

const HOME_BY_ROLE = { ADMIN: "/dashboard/admin", ARTISAN: "/dashboard/artisan", BUYER: "/account" } as const;

const DEMO: Record<Portal, string[]> = {
  customer: ["lan.uet@vcraft.test", "minh@vcraft.test"],
  artisan: ["ongtu@vcraft.test", "hungphat@vcraft.test"],
  admin: ["admin@vcraft.test"],
};

const BUTTON: Record<Portal, "primary" | "earth" | "celadon"> = { customer: "primary", artisan: "earth", admin: "celadon" };

/** Chỉ cho phép quay về đường dẫn nội bộ – chống open redirect qua tham số ?next=. */
function safeNext(next: string | null) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : null;
}

/**
 * Biểu mẫu đăng nhập của ba cổng. Lỗi từng ô hiện ngay dưới ô (chữ son, gắn với ô qua aria-describedby) và đưa
 * tiêu điểm về ô sai đầu tiên; lỗi gửi biểu mẫu (sai thông tin, sai cổng) là một khối riêng ở đầu biểu mẫu,
 * có tiêu đề và lối sửa, nhận tiêu điểm để trình đọc màn hình đọc ngay.
 */
export function LoginForm({ demo, portal = "customer" }: { demo: boolean; portal?: Portal }) {
  const router = useRouter();
  const params = useSearchParams();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<{ message: string; href?: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [hienMatKhau, setHienMatKhau] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formError) alertRef.current?.focus();
  }, [formError]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    const parsed = loginSchema.safeParse({ ...form, portal });
    if (!parsed.success) {
      const next = zodFieldErrors(parsed.error.issues);
      setErrors(next);
      (next.email ? emailRef : passwordRef).current?.focus();
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const user = await api<{ role: keyof typeof HOME_BY_ROLE }>("/api/auth/login", { body: parsed.data });
      router.push(safeNext(params.get("next")) ?? HOME_BY_ROLE[user.role]);
      router.refresh();
    } catch (err) {
      if (err instanceof ApiError && err.code === "WRONG_PORTAL") {
        const href = (err.details as { href?: string } | undefined)?.href;
        setFormError({ message: err.message, href });
      } else {
        setFormError({ message: err instanceof ApiError ? err.message : "Không đăng nhập được." });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4" aria-busy={loading || undefined}>
      {formError && (
        <div ref={alertRef} tabIndex={-1} role="alert" className="animate-rise flex gap-3 rounded-[var(--radius-tile)] border border-doson/40 bg-doson/8 px-4 py-3 text-doson outline-none focus-visible:ring-2 focus-visible:ring-doson/40">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden />
          <div className="min-w-0">
            <p className="font-semibold">Chưa đăng nhập được</p>
            <p className="mt-0.5 text-sm text-muc">{formError.message}</p>
            {formError.href && (
              <Link href={formError.href} className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline underline-offset-4">
                Đi tới cổng đúng <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            )}
          </div>
        </div>
      )}
      <Field label="Email" htmlFor="email" error={errors.email} required>
        <Input ref={emailRef} id="email" type="email" autoComplete="email" inputMode="email" value={form.email} invalid={!!errors.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="ban@vidu.vn" />
      </Field>
      <Field label="Mật khẩu" htmlFor="password" error={errors.password} required>
        <div className="relative">
          <Input ref={passwordRef} id="password" type={hienMatKhau ? "text" : "password"} autoComplete="current-password" value={form.password} invalid={!!errors.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} className="!pr-14" />
          <button
            type="button"
            onClick={() => setHienMatKhau((v) => !v)}
            aria-pressed={hienMatKhau}
            aria-label={hienMatKhau ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
            title={hienMatKhau ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
            className="absolute inset-y-0.5 right-0.5 grid w-11 place-items-center rounded-[5px] text-tro transition-colors duration-150 hover:bg-nga-dam hover:text-muc"
          >
            {hienMatKhau ? <EyeOff className="size-5" aria-hidden /> : <Eye className="size-5" aria-hidden />}
          </button>
        </div>
      </Field>
      <div className="-mt-2 flex justify-end">
        <Link href="/forgot-password" className="inline-flex min-h-11 items-center text-sm text-tro underline-offset-4 transition-colors duration-150 hover:text-muc hover:underline">Quên mật khẩu?</Link>
      </div>
      <Button type="submit" variant={BUTTON[portal]} loading={loading} className="w-full" size="lg">{loading ? "Đang đăng nhập…" : "Đăng nhập"}</Button>
      {portal === "customer" && (
        <p className="text-wrap text-sm text-tro">
          {"Chưa có tài khoản?"} <Link href="/register" className="whitespace-nowrap font-semibold text-lam underline-offset-4 hover:underline">Đăng ký khách hàng</Link>
        </p>
      )}
      {portal === "artisan" && (
        <p className="text-wrap text-sm text-tro">
          {"Hộ gia đình làm gốm chưa có tài khoản?"} <Link href="/register/artisan" className="whitespace-nowrap font-semibold text-datnung underline-offset-4 hover:underline">Đăng ký hộ nghề</Link>
        </p>
      )}
      {portal === "admin" && <p className="text-wrap text-sm text-tro">{"Tài khoản Ban quản lý do Hội làng nghề cấp, không tự đăng ký."}</p>}
      {demo && (
        <div className="mt-2 rounded-[var(--radius-tile)] border border-dashed border-vua p-3 text-sm text-tro">
          <p className="font-medium text-muc">Tài khoản demo của cổng này (mật khẩu <code className="code">Vcraft@2026</code>)</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {DEMO[portal].map((email) => (
              <button key={email} type="button" onClick={() => setForm({ email, password: "Vcraft@2026" })} className="inline-flex min-h-11 items-center rounded-[4px] bg-nga-dam px-3 font-mono text-[13px] transition-colors duration-150 hover:bg-nga-sau hover:text-muc">
                {email}
              </button>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}

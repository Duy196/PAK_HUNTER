import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/auth/actions";

export default async function TaiKhoanPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/dang-nhap?next=/tai-khoan");
  }

  const meta = user.user_metadata as Record<string, string | undefined>;
  const avatarUrl = meta.avatar_url;
  const username = meta.full_name ?? meta.name ?? "Dân Làng";

  return (
    <section className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="card-frame w-full max-w-md rounded-sm p-10 text-center">
        <p className="ornate-divider justify-center font-display text-sm uppercase tracking-[0.3em] text-gold/80">
          Hồ Sơ Dân Làng
        </p>

        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatarUrl}
            alt={username}
            className="mx-auto mt-8 h-24 w-24 rounded-full border-2 border-gold shadow-lg"
          />
        ) : null}

        <h1 className="mt-6 font-display text-3xl font-semibold text-gold-bright">
          {username}
        </h1>
        <p className="mt-2 text-sm text-parchment/60">
          Đã gia nhập qua Discord
        </p>

        <p className="mt-8 text-sm text-parchment/70">
          Liên kết tài khoản trong game và các tính năng vương quốc khác sẽ mở
          ra ở giai đoạn tiếp theo.
        </p>

        <form action={signOut} className="mt-8">
          <button
            type="submit"
            className="rounded-sm border border-maroon/60 px-6 py-2.5 font-display text-lg tracking-wide text-parchment/85 transition hover:bg-maroon/20"
          >
            Đăng Xuất
          </button>
        </form>
      </div>
    </section>
  );
}

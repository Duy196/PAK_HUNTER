import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import DiscordSignInButton from "@/components/discord-sign-in-button";
import { SERVER_NAME } from "@/lib/config";

export default async function DangNhapPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next, error } = await searchParams;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect(next ?? "/tai-khoan");
  }

  return (
    <section className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="card-frame w-full max-w-md rounded-sm p-10 text-center">
        <p className="ornate-divider justify-center font-display text-sm uppercase tracking-[0.3em] text-gold/80">
          Cổng Vào Vương Quốc
        </p>
        <h1 className="mt-6 font-display text-4xl font-semibold text-gold-bright">
          Đăng Nhập
        </h1>
        <p className="mt-4 text-parchment/75">
          Dùng tài khoản Discord của bạn để bước qua cánh cổng thành{" "}
          {SERVER_NAME}.
        </p>

        {error && (
          <p className="mt-4 rounded-sm border border-maroon/60 bg-maroon/20 px-4 py-2 text-sm text-parchment">
            Đăng nhập thất bại. Vui lòng thử lại.
          </p>
        )}

        <div className="mt-8 flex justify-center">
          <DiscordSignInButton next={next} />
        </div>
      </div>
    </section>
  );
}

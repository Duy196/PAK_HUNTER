import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function NavAuthStatus() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <Link
        href="/dang-nhap"
        className="rounded-sm border border-gold/60 px-4 py-2 font-display text-lg tracking-wide text-gold-bright transition hover:bg-gold/10"
      >
        Đăng Nhập
      </Link>
    );
  }

  const meta = user.user_metadata as Record<string, string | undefined>;
  const avatarUrl = meta.avatar_url;
  const username = meta.full_name ?? meta.name ?? "Dân Làng";

  return (
    <Link
      href="/tai-khoan"
      className="flex items-center gap-2 rounded-sm border border-gold/60 px-3 py-1.5 transition hover:bg-gold/10"
    >
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={username}
          className="h-7 w-7 rounded-full border border-gold/50"
        />
      ) : null}
      <span className="font-display text-lg tracking-wide text-parchment/90">
        {username}
      </span>
    </Link>
  );
}

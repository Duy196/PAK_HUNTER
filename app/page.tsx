import Link from "next/link";
import PillarIcon from "@/components/pillar-icon";
import { PILLARS, SERVER_NAME, SERVER_TAGLINE, DISCORD_INVITE_URL } from "@/lib/config";

export default function Home() {
  return (
    <>
      <section className="relative flex flex-col items-center overflow-hidden px-6 py-28 text-center sm:py-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,162,75,0.18), transparent 70%)",
          }}
        />
        <p className="ornate-divider font-display text-sm uppercase tracking-[0.4em] text-gold/80">
          Chào mừng dân làng
        </p>
        <h1 className="mt-8 max-w-4xl font-display text-5xl font-semibold leading-tight text-gold-bright text-shadow-gold sm:text-7xl">
          {SERVER_NAME}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-parchment/80 sm:text-xl">
          {SERVER_TAGLINE}. Một máy chủ Minecraft nơi vương quốc, chiến tranh
          và câu chuyện của bạn được viết nên bởi chính bạn.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/trang-thai"
            className="rounded-sm border border-gold bg-gold/10 px-7 py-3 font-display text-lg tracking-wide text-gold-bright transition hover:bg-gold/20"
          >
            Xem Trạng Thái Server
          </Link>
          <Link
            href="/luat-lang"
            className="rounded-sm border border-parchment/30 px-7 py-3 font-display text-lg tracking-wide text-parchment/85 transition hover:border-gold/60 hover:text-gold-bright"
          >
            Đọc Luật Làng
          </Link>
          {DISCORD_INVITE_URL !== "#" && (
            <a
              href={DISCORD_INVITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-parchment/30 px-7 py-3 font-display text-lg tracking-wide text-parchment/85 transition hover:border-gold/60 hover:text-gold-bright"
            >
              Tham Gia Discord
            </a>
          )}
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="ornate-divider justify-center font-display text-sm uppercase tracking-[0.3em] text-gold/80">
            Bốn Trụ Cột
          </p>
          <h2 className="mt-6 font-display text-4xl font-semibold text-gold-bright">
            Thế Giới Được Dựng Trên Bốn Nền Móng
          </h2>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="card-frame rounded-sm p-8 text-left transition hover:border-gold/70"
            >
              <PillarIcon name={pillar.icon} />
              <h3 className="mt-5 font-display text-2xl font-semibold text-gold-bright">
                {pillar.title}
              </h3>
              <p className="mt-1 font-display text-sm uppercase tracking-[0.2em] text-gold/70">
                {pillar.subtitle}
              </p>
              <p className="mt-4 leading-relaxed text-parchment/75">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="card-frame mx-auto max-w-4xl rounded-sm p-10 text-center">
          <h2 className="font-display text-3xl font-semibold text-gold-bright">
            Sẵn sàng viết nên biên niên sử của riêng bạn?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-parchment/75">
            Đăng nhập bằng Discord để gia nhập cộng đồng và theo dõi hành
            trình của bạn tại {SERVER_NAME}.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/dang-nhap"
              className="rounded-sm border border-gold bg-gold/10 px-7 py-3 font-display text-lg tracking-wide text-gold-bright transition hover:bg-gold/20"
            >
              Đăng Nhập Ngay
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

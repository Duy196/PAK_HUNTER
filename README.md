# Website Server Minecraft Trung Cổ

Website cho server Minecraft chủ đề trung cổ (survival roleplay, xây dựng
sáng tạo, PvP phe phái, cốt truyện narrative). Xây bằng Next.js (App
Router) + Supabase, deploy trên Vercel.

**Phase 1 (hiện tại)**: nền tảng tĩnh + đăng nhập Discord. Chưa có thanh
toán, chưa liên kết tài khoản ingame.

## Tính năng Phase 1

- Trang chủ giới thiệu server và 4 trụ cột gameplay
- `/luat-lang` — 14 điều Luật Làng
- `/trang-thai` — trạng thái online/offline + số người chơi (Server List Ping)
- Đăng nhập bằng Discord qua Supabase Auth
- `/tai-khoan` — trang cá nhân sau đăng nhập (tên + avatar Discord)

## Cài đặt

```bash
npm install
cp .env.example .env.local
```

Điền các biến môi trường trong `.env.local`:

| Biến | Mô tả |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL project Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon public key của Supabase |
| `MINECRAFT_SERVER_HOST` | Địa chỉ IP/domain server Minecraft (Java Edition) |
| `MINECRAFT_SERVER_PORT` | Cổng server, mặc định `25565` |
| `NEXT_PUBLIC_DISCORD_INVITE_URL` | Link mời Discord (tuỳ chọn) |

### Thiết lập Supabase

1. Tạo project tại [supabase.com](https://supabase.com).
2. Vào **Authentication → Providers → Discord**, bật provider và điền
   Client ID / Client Secret lấy từ [Discord Developer Portal](https://discord.com/developers/applications).
3. Trong Discord Developer Portal, thêm Redirect URI:
   `https://<project-ref>.supabase.co/auth/v1/callback`.
4. Chạy migration trong `supabase/migrations/0001_init.sql` (SQL Editor
   trên dashboard, hoặc `supabase db push` nếu dùng Supabase CLI) để tạo
   bảng `public.users` và trigger đồng bộ dữ liệu Discord.
5. Ở **Authentication → URL Configuration**, thêm domain deploy vào
   danh sách Redirect URLs (kèm `/auth/callback`).

### Đặt tên server

Sửa `SERVER_NAME` / `SERVER_TAGLINE` trong `lib/config.ts`.

## Chạy dev

```bash
npm run dev
```

## Deploy

Deploy trực tiếp lên Vercel, cấu hình các biến môi trường ở trên trong
phần Project Settings → Environment Variables.

## Ràng buộc thiết kế bắt buộc (áp dụng mọi phase)

- Không quy đổi coin/vật phẩm ngược lại thành tiền mặt, thẻ cào, thẻ ngân hàng.
- Không cho phép giao dịch/trade coin hoặc vật phẩm giữa người chơi.
- Rank/crate chỉ mang tính cosmetic/tiện ích, không ảnh hưởng cân bằng PvP/kinh tế.
- Không thiết kế UI crate kiểu casino/quay hũ/rút bài.

## Roadmap

- **Phase 2**: liên kết tài khoản ingame, coin/kinh tế, thanh toán (SePay/Card2K).
- **Phase 3**: plugin Minecraft, các tính năng vương quốc/phe phái nâng cao.

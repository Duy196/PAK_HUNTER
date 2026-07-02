import { NextResponse } from "next/server";
import { status } from "minecraft-server-util";

export const dynamic = "force-dynamic";

export async function GET() {
  const host = process.env.MINECRAFT_SERVER_HOST;
  const port = Number(process.env.MINECRAFT_SERVER_PORT ?? 25565);

  if (!host) {
    return NextResponse.json(
      { online: false, error: "chưa cấu hình địa chỉ server" },
      { status: 200 },
    );
  }

  try {
    const result = await status(host, port, { timeout: 5000 });
    return NextResponse.json({
      online: true,
      players: {
        online: result.players.online,
        max: result.players.max,
      },
      motd: result.motd.clean,
      version: result.version.name,
    });
  } catch {
    return NextResponse.json({ online: false });
  }
}

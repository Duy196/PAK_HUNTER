"use client";

import { useCallback, useEffect, useState } from "react";
import { SERVER_NAME } from "@/lib/config";

type ServerStatus =
  | { online: true; players: { online: number; max: number }; motd: string; version: string }
  | { online: false; error?: string };

export default function TrangThaiPage() {
  const [data, setData] = useState<ServerStatus | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/server-status", { cache: "no-store" });
      const json = (await res.json()) as ServerStatus;
      setData(json);
    } catch {
      setData({ online: false });
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial poll on mount, safe: single interval, no overlapping requests
    fetchStatus();
    const interval = setInterval(fetchStatus, 30000);
    return () => clearInterval(interval);
  }, [fetchStatus]);

  async function handleRefresh() {
    setRefreshing(true);
    await fetchStatus();
    setRefreshing(false);
  }

  const loading = data === null;
  const isOnline = data?.online === true;

  return (
    <section className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="card-frame w-full max-w-lg rounded-sm p-10 text-center">
        <p className="ornate-divider justify-center font-display text-sm uppercase tracking-[0.3em] text-gold/80">
          Trạng Thái Thành Trì
        </p>
        <h1 className="mt-6 font-display text-4xl font-semibold text-gold-bright">
          {SERVER_NAME}
        </h1>

        <div className="mt-10 flex flex-col items-center gap-3">
          <span
            className={`h-4 w-4 rounded-full ${
              loading
                ? "bg-parchment/30"
                : isOnline
                  ? "bg-forest shadow-[0_0_16px_4px_rgba(47,74,58,0.7)]"
                  : "bg-maroon shadow-[0_0_16px_4px_rgba(109,32,40,0.6)]"
            }`}
          />
          <p className="font-display text-2xl tracking-wide">
            {loading ? "Đang kiểm tra..." : isOnline ? "Đang Hoạt Động" : "Ngoại Tuyến"}
          </p>
        </div>

        {isOnline && data?.online && (
          <div className="mt-8 space-y-2 text-parchment/80">
            <p className="text-lg">
              <span className="text-gold-bright">{data.players.online}</span>
              {" / "}
              {data.players.max} người chơi
            </p>
            <p className="text-sm text-parchment/50">
              Phiên bản: {data.version}
            </p>
          </div>
        )}

        {!isOnline && !loading && (
          <p className="mt-8 text-sm text-parchment/60">
            Thành trì hiện đang đóng cổng hoặc chưa thể kết nối.
          </p>
        )}

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="mt-10 rounded-sm border border-gold/60 px-6 py-2.5 font-display text-lg tracking-wide text-gold-bright transition hover:bg-gold/10 disabled:opacity-60"
        >
          {refreshing ? "Đang làm mới..." : "Làm Mới"}
        </button>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { VILLAGE_RULES } from "@/lib/rules";
import { SERVER_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: `Luật Làng — ${SERVER_NAME}`,
};

function RuleText({ text }: { text: string }) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="text-gold-bright">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export default function LuatLangPage() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="ornate-divider justify-center font-display text-sm uppercase tracking-[0.3em] text-gold/80">
          Sắc Lệnh Của Vương Quốc
        </p>
        <h1 className="mt-6 font-display text-5xl font-semibold text-gold-bright text-shadow-gold">
          ⚖️ Luật Làng
        </h1>
        <p className="mt-6 text-lg text-parchment/75">
          Mọi dân làng đặt chân đến {SERVER_NAME} đều tuân theo những điều
          luật dưới đây.
        </p>
      </div>

      <ol className="mx-auto mt-14 flex max-w-3xl flex-col gap-4">
        {VILLAGE_RULES.map((rule, index) => (
          <li
            key={index}
            className="card-frame flex gap-4 rounded-sm p-5 text-left leading-relaxed"
          >
            <span className="font-display text-2xl font-semibold text-gold">
              {index + 1}.
            </span>
            <p className="text-parchment/90">
              <RuleText text={rule} />
            </p>
          </li>
        ))}
      </ol>

      <p className="mx-auto mt-14 max-w-3xl text-center font-display text-xl text-gold-bright">
        ✅ Ở lại server đồng nghĩa với việc bạn đồng ý Luật Làng!
      </p>
    </section>
  );
}

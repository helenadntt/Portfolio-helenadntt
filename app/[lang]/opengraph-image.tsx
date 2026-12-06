import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { DEFAULT_LANG, hasLocale, LOCALES, tr, type Lang } from "@/lib/i18n";

export const alt = "HELENA.EXE — Helena Trombetta: Computer Science student, developer, athlete, model and leader";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

const portrait = await readFile(join(process.cwd(), "assets/og-portrait.jpg"));
const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

const MODES = [
  ["01", "MODEL", "#F6F0E7"],
  ["02", "TECH", "#A98BCB"],
  ["03", "ATHLETE", "#D98A55"],
  ["04", "LEADER", "#C66B4E"],
] as const;

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang: Lang = hasLocale(raw) ? raw : DEFAULT_LANG;
  const t = (en: string, pt: string) => tr(lang, en, pt);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #1b1716 0%, #292321 45%, #452B48 100%)",
          color: "#F6F0E7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 60px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 800, letterSpacing: -1 }}>
            <div style={{ width: 44, height: 44, borderRadius: 22, background: "#C66B4E", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>H</div>
            <div style={{ display: "flex" }}>
              HELENA<span style={{ color: "#C66B4E" }}>.EXE</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 22, letterSpacing: 6, color: "#A98BCB" }}>{t("SELECT YOUR CAREER MODE", "ESCOLHA SEU MODO DE CARREIRA")}</div>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 800, lineHeight: 0.95, marginTop: 18, letterSpacing: -2 }}>
              <span>{t("NOT JUST CODE.", "NÃO SÓ CÓDIGO.")}</span>
              <span style={{ color: "#C66B4E" }}>{t("A LITTLE BIT OF", "UM POUCO DE")}</span>
              <span style={{ color: "#C66B4E" }}>{t("EVERYTHING.", "TUDO.")}</span>
            </div>
            <div style={{ fontSize: 24, marginTop: 24, color: "rgba(246,240,231,0.75)" }}>
              {t("Helena Trombetta · Developer · Athlete · Leader", "Helena Trombetta · Dev · Atleta · Líder")}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            {MODES.map(([n, label, color]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 18px",
                  borderRadius: 999,
                  border: `2px solid ${color}`,
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                <span style={{ color: "rgba(246,240,231,0.5)" }}>{n}</span>
                <span style={{ color }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", position: "relative", width: 480, height: 630 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={portraitSrc} width={480} height={630} alt="" style={{ objectFit: "cover" }} />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 480,
              height: 630,
              background: "linear-gradient(90deg, #292321 0%, rgba(41,35,33,0) 35%)",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}

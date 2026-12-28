import { ImageResponse } from "next/og";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

const size = { width: 1200, height: 630 };

/** Default social preview images, generated at build time: /og-image/en.png and /og-image/sl.png. */
export function generateStaticParams() {
  return locales.map((locale) => ({ file: `${locale}.png` }));
}

export async function GET(_request: Request, { params }: RouteContext<"/og-image/[file]">) {
  const { file } = await params;
  const locale = file.replace(/\.png$/, "") as Locale;
  if (!locales.includes(locale)) return new Response("Not found", { status: 404 });
  const t = getDictionary(locale);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#f6f5f1",
        color: "#0e1624",
        backgroundImage:
          "linear-gradient(to right, #e0ddd3 1px, transparent 1px), linear-gradient(to bottom, #e0ddd3 1px, transparent 1px)",
        backgroundSize: "56px 56px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 16,
            background: "#0e1624",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#f6f5f1",
            fontSize: 40,
            fontWeight: 800,
          }}
        >
          F
        </div>
        <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 4 }}>FIXMAN</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
            maxWidth: 980,
          }}
        >
          {`${t.home.heroTitleA} ${t.home.heroTitleEm} ${t.home.heroTitleB}`}
        </div>
        <div style={{ fontSize: 28, color: "#5a6373" }}>{t.home.eyebrow}</div>
      </div>
      <div
        style={{ display: "flex", height: 8, width: 160, background: "#1f47d6", borderRadius: 4 }}
      />
    </div>,
    {
      ...size,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable" },
    },
  );
}

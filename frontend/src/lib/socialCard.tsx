import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { projects, siteConfig } from "../data/portfolio";

export const socialImageSize = {
  width: 1200,
  height: 630,
};

async function loadPortraitDataUri(): Promise<string | null> {
  try {
    const filePath = path.join(process.cwd(), "public", "profile.jpg");
    const buffer = await readFile(filePath);
    return `data:image/jpeg;base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function renderSocialCard(): Promise<ImageResponse> {
  const portraitUri = await loadPortraitDataUri();
  const featuredTitles = projects.filter((p) => p.featured).map((p) => p.title);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          color: "#f4f2ec",
          padding: "56px 64px",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(244, 242, 236, 0.12)",
            paddingBottom: "22px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                fontFamily: "ui-monospace, monospace",
                letterSpacing: "-0.02em",
              }}
            >
              SY<span style={{ color: "#e8b15a" }}>.</span>
            </span>
            <span
              style={{
                fontSize: "13px",
                fontFamily: "ui-monospace, monospace",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#a1a1aa",
              }}
            >
              Statistics · Data · AI/ML
            </span>
          </div>

          <span
            style={{
              fontSize: "13px",
              fontFamily: "ui-monospace, monospace",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#e8b15a",
            }}
          >
            {siteConfig.location}
          </span>
        </div>

        {/* Center composition */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "48px",
            marginTop: "24px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              gap: "16px",
            }}
          >
            <span
              style={{
                fontSize: "14px",
                fontFamily: "ui-monospace, monospace",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#e8b15a",
              }}
            >
              Portfolio
            </span>
            <div
              style={{
                display: "flex",
                fontSize: "66px",
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 1.02,
              }}
            >
              {siteConfig.name}
              <span style={{ color: "#e8b15a" }}>.</span>
            </div>
            <div
              style={{
                fontSize: "26px",
                color: "#e4e2dc",
                fontWeight: 500,
              }}
            >
              {siteConfig.role}
            </div>
            <div
              style={{
                fontSize: "19px",
                lineHeight: 1.45,
                color: "#a1a1aa",
                maxWidth: "700px",
              }}
            >
              {siteConfig.intro}
            </div>
          </div>

          {portraitUri ? (
            <div
              style={{
                display: "flex",
                width: "220px",
                height: "275px",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid rgba(232, 177, 90, 0.36)",
                backgroundColor: "#111216",
                flexShrink: 0,
              }}
            >
              <img
                src={portraitUri}
                alt={siteConfig.name}
                width={220}
                height={275}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          ) : null}
        </div>

        {/* Footer strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244, 242, 236, 0.12)",
            paddingTop: "20px",
          }}
        >
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            {featuredTitles.map((title) => (
              <span
                key={title}
                style={{
                  fontSize: "13px",
                  fontFamily: "ui-monospace, monospace",
                  color: "#f4f2ec",
                  backgroundColor: "#111216",
                  border: "1px solid rgba(244, 242, 236, 0.14)",
                  padding: "6px 12px",
                  borderRadius: "6px",
                }}
              >
                {title}
              </span>
            ))}
          </div>
          <span
            style={{
              fontSize: "13px",
              fontFamily: "ui-monospace, monospace",
              color: "#71717a",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Statistics × Data × AI
          </span>
        </div>
      </div>
    ),
    {
      ...socialImageSize,
    },
  );
}


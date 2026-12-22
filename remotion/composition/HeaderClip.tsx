import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * The clip of the header.
 *
 * It is an abstract animation that evokes the operation of a private development:
 * cards settle into place, a quota is recorded and a status changes. It shows no screen
 * of the product, no name and no amount of money of a person, it is silent, and the
 * page always has its still image as the fallback (FR-010 and FR-011).
 *
 * The colours are the tokens of DESIGN.md.
 */
const PALETTE = {
  surface: "#F0FDFA",
  card: "#FFFFFF",
  primary: "#0F766E",
  primarySoft: "#CCFBF1",
  muted: "#CBD5E1"
} as const;

export function HeaderClip() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({ frame, fps, config: { damping: 200 } });
  const cardOffset = interpolate(entrance, [0, 1], [40, 0]);
  const cardOpacity = interpolate(entrance, [0, 1], [0, 1], { extrapolateRight: "clamp" });

  const quota = interpolate(frame, [30, 90], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const quotaWidth = interpolate(quota, [0, 100], [0, 100]);

  const statusChange = interpolate(frame, [90, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.surface,
        fontFamily: "Inter, sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 880 }}>
        <div
          style={{
            backgroundColor: PALETTE.card,
            border: "1px solid #E2E8F0",
            borderRadius: 8,
            padding: 24,
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: cardOpacity,
            transform: "translateY(" + cardOffset + "px)"
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 8,
              backgroundColor: PALETTE.primarySoft,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 9999,
                backgroundColor: PALETTE.primary
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
            <div
              style={{ height: 12, width: 220, borderRadius: 4, backgroundColor: PALETTE.muted }}
            />
            <div
              style={{ height: 12, width: 320, borderRadius: 4, backgroundColor: PALETTE.muted }}
            />
          </div>
        </div>

        <div
          style={{
            backgroundColor: PALETTE.card,
            border: "1px solid #E2E8F0",
            borderRadius: 8,
            padding: 24,
            display: "flex",
            flexDirection: "column",
            gap: 16,
            opacity: cardOpacity
          }}
        >
          <div
            style={{ height: 12, width: 160, borderRadius: 4, backgroundColor: PALETTE.muted }}
          />
          <div
            style={{
              height: 12,
              borderRadius: 9999,
              backgroundColor: PALETTE.primarySoft,
              width: quotaWidth + "%"
            }}
          />
        </div>

        <div
          style={{
            backgroundColor: PALETTE.card,
            border: "1px solid #E2E8F0",
            borderRadius: 8,
            padding: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: cardOpacity
          }}
        >
          <div
            style={{ height: 12, width: 260, borderRadius: 4, backgroundColor: PALETTE.muted }}
          />
          <div
            style={{
              height: 32,
              width: 96,
              borderRadius: 6,
              backgroundColor: statusChange > 0.5 ? PALETTE.primary : PALETTE.primarySoft
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
}

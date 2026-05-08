export default function SceneStrip() {
  return (
    <div style={{
      height: "50vh",
      minHeight: 380,
      backgroundImage: "url('/images/photo-collab.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center 40%",
      position: "relative",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(23, 48, 64, 0) 60%, rgba(23, 48, 64, 0.6) 100%)",
      }} />
      <div style={{
        position: "absolute", bottom: 32, left: 32, right: 32,
        color: "var(--paper)",
        fontFamily: "var(--font-display)",
        fontStyle: "italic",
        fontSize: 18,
        zIndex: 1,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: 24,
        flexWrap: "wrap",
      }}>
        <div>
          Phase 03 — Deployment Day, Minami Boso
          <br />
          <span style={{ fontFamily: "var(--font-serif)", fontStyle: "normal", fontSize: 14, opacity: 0.85 }}>
            古民家のリビングで、それぞれの「動く何か」を披露する瞬間。
          </span>
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, opacity: 0.7, fontStyle: "normal" }}>
          2026 · 04 · COHORT 00
        </div>
      </div>
    </div>
  );
}

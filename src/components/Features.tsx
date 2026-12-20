const features = [
  {
    icon: "◈",
    title: "Cast Line Technology",
    desc: "3 or 5 layer cast extrusion process ensures uniformity, clarity and consistent gauge across every roll.",
  },
  {
    icon: "◉",
    title: "LLDPE Grade Material",
    desc: "Linear low-density polyethylene delivers superior elongation, puncture resistance and load stability.",
  },
  {
    icon: "◫",
    title: "Flexible Width Options",
    desc: "Width range of 50 mm to 1000 mm covers everything from small bundling to full pallet wrapping.",
  },
  {
    icon: "◬",
    title: "Custom Specifications",
    desc: "Tailored film formats and roll configurations matched to your packaging process and load profile.",
  },
];

export default function Features() {
  return (
    <section className="features-section">
      <div className="wrap">
        <div className="section-label" style={{ marginBottom: "40px" }}>
          <span className="section-eyebrow">Why Boxsol</span>
        </div>
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

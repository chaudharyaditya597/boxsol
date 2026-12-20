const benefits = [
  {
    title: "Uncompromising Purity",
    desc: "Superior packaging integrity through the highest-grade raw materials and controlled processes.",
  },
  {
    title: "Impeccable Surface Quality",
    desc: "Flawless surface finish ensures a professional presentation every time.",
  },
  {
    title: "High Stretchability",
    desc: "Achieve optimal coverage with exceptional elongation performance up to 350%.",
  },
  {
    title: "Perfect Packing",
    desc: "Precision in packaging for enhanced product protection through transit and storage.",
  },
  {
    title: "Extra Strong",
    desc: "Robust tensile strength ensures secure packaging even under demanding load conditions.",
  },
  {
    title: "Higher Tear Resistance",
    desc: "Tear-resistant reliability that holds up through rough handling and harsh environments.",
  },
  {
    title: "Quality Mastery",
    desc: "Uncompromising commitment to precision, ensuring top-tier quality in every product.",
  },
  {
    title: "Customer Satisfaction",
    desc: "Personalised service and client-centric solutions that prioritise your packaging success.",
  },
];

export default function About() {
  return (
    <section id="about">
      <div className="wrap about-grid">
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=900&auto=format&fit=crop&q=80"
            alt="Industrial film extrusion machinery"
          />
        </div>
        <div className="about-copy">
          <div className="section-label">
            <span className="section-eyebrow">Beyond the Norms</span>
          </div>
          <h2>
            Engineered<br />to exceed.
          </h2>
          <p>
            Driven by our unwavering commitment to quality, we deliver advanced
            plastic wrapping solutions that go beyond traditional standards. Each
            product is meticulously engineered using cutting-edge technology to
            provide unmatched durability, superior protection, and sustainable
            performance.
          </p>
          <div className="benefits-grid">
            {benefits.map((b) => (
              <div className="benefit" key={b.title}>
                <b>{b.title}</b>
                <span>{b.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

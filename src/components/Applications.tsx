const apps = [
  {
    num: "01",
    name: "E-Commerce",
    desc: "Secure packaging for high-volume fulfilment and last-mile delivery operations.",
  },
  {
    num: "02",
    name: "Chain Stores",
    desc: "Consistent pallet wrapping for retail distribution centres and store replenishment.",
  },
  {
    num: "03",
    name: "Hospitality",
    desc: "Hygienic wrapping solutions for hotel, restaurant and catering supply chains.",
  },
  {
    num: "04",
    name: "Super / Hypermarkets",
    desc: "Bulk packaging protection across fresh produce, FMCG and general merchandise.",
  },
  {
    num: "05",
    name: "Steel Industries",
    desc: "Heavy-duty load containment for steel coils, pipes and fabricated components.",
  },
  {
    num: "06",
    name: "Stationery Stores",
    desc: "Protective bundling for paper products, books and office supply distribution.",
  },
];

export default function Applications() {
  return (
    <section className="applications-section" id="applications">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-label">
              <span className="section-eyebrow">Industry Applications</span>
            </div>
            <h2>
              One film.<br />Many industries.
            </h2>
          </div>
          <p>
            Boxsol stretch film is trusted across a wide range of industries
            where load security, product protection and packaging efficiency are
            critical.
          </p>
        </div>
        <div className="app-grid">
          {apps.map((a) => (
            <div className="app-card" key={a.num}>
              <div className="app-num">{a.num}</div>
              <div>
                <div className="app-name">{a.name}</div>
                <div className="app-desc">{a.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const cards = [
  { title: "Film dimensions", desc: "Discuss thickness, width, roll length or weight, and dimensional tolerances required for the order." },
  { title: "Core & roll format", desc: "Confirm core inner diameter, core type, roll build, roll weight and packing configuration." },
  { title: "Application performance", desc: "Share load type, wrapping method, stretch requirements and handling conditions to guide product selection." },
];

const apps = [
  { icon: "▦", label: "Manufacturing & industrial goods" },
  { icon: "▤", label: "Warehousing & logistics" },
  { icon: "▧", label: "FMCG & consumer products" },
  { icon: "▥", label: "Distribution & palletised cargo" },
  { icon: "◫", label: "Building materials" },
  { icon: "▣", label: "Retail supply chains" },
  { icon: "◩", label: "Export packaging" },
  { icon: "＋", label: "Other custom applications" },
];

export default function Quality() {
  return (
    <>
      <section className="quality" id="quality">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">04 / QUALITY &amp; SPECIFICATIONS</div>
            <h2>Make the specification work for the application.</h2>
            <p>
              Technical requirements should be agreed clearly before order
              confirmation. Boxsol can review the relevant parameters with
              buyers to establish the right product brief.
            </p>
          </div>
          <div className="qualitygrid">
            {cards.map((c) => (
              <div className="qualitycard" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="applications">
        <div className="wrap">
          <div className="section-head">
            <div className="kicker">05 / APPLICATIONS</div>
            <h2>Supporting packaging across business operations.</h2>
            <p>
              Stretch film is commonly used to stabilise and protect goods
              during storage, handling and transportation. Typical enquiry
              sectors include:
            </p>
          </div>
          <div className="applications">
            {apps.map((a) => (
              <div className="application" key={a.label}>
                <span>{a.icon}</span>
                {a.label}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

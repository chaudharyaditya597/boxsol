const reasons = [
  { title: "Manufacturer focus", desc: "Direct communication around product requirements and supply planning." },
  { title: "Custom enquiries", desc: "Discuss tailored dimensions, formats and application requirements." },
  { title: "India + export", desc: "One point of contact for domestic and international business enquiries." },
  { title: "Capacity visibility", desc: "Monthly manufacturing capacity stated clearly as 75 Tons Per Month." },
];

export default function WhyBoxsol() {
  return (
    <section id="why">
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">07 / WHY BOXSOL</div>
          <h2>A straightforward partner for stretch film sourcing.</h2>
          <p>
            Our value proposition is built around manufacturing focus,
            specification-led discussions and responsive business communication.
          </p>
        </div>
        <div className="whygrid">
          {reasons.map((r) => (
            <div className="why" key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

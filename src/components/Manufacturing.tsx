const steps = [
  { num: "STEP 01", title: "Understand the application", desc: "Review the load, wrapping method, handling conditions and end-use." },
  { num: "STEP 02", title: "Confirm specifications", desc: "Align on dimensions, film type, roll format, quantity and packing requirements." },
  { num: "STEP 03", title: "Production planning", desc: "Plan the order against confirmed specifications and available production schedule." },
  { num: "STEP 04", title: "Dispatch coordination", desc: "Coordinate packing and dispatch details for the agreed delivery destination." },
];

export default function Manufacturing() {
  return (
    <section id="manufacturing">
      <div className="wrap capgrid">
        <div className="capacity">
          <div className="kicker">03 / CAPACITY</div>
          <div className="num">90 Tons</div>
          <div className="unit">Per Month</div>
          <p>
            Monthly manufacturing capacity as provided by Boxsol Industries.
            Actual production planning and order acceptance are subject to
            product mix and scheduling.
          </p>
          <div className="capacity-imgs">
            <img src="/images/pallet-wrapper.jpg" alt="Automated pallet wrapping machine" />
            <img src="/images/worker-wrapping.jpg" alt="Manual stretch film pallet wrapping" />
          </div>
        </div>
        <div>
          <div className="section-head">
            <div className="kicker">MANUFACTURING APPROACH</div>
            <h2>Clear requirements. Consistent process. Reliable supply.</h2>
            <p>
              We work from the customer&apos;s packaging application and agreed
              specifications through to production planning and dispatch
              coordination.
            </p>
          </div>
          <div className="steps">
            {steps.map((s) => (
              <div className="step" key={s.num}>
                <small>{s.num}</small>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

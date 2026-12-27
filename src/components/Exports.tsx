const pills = ["India", "International enquiries", "Importer / distributor", "Bulk requirements"];

export default function Exports() {
  return (
    <section className="export" id="exports">
      <div className="wrap exportgrid">
        <div>
          <div className="kicker">06 / INDIA &amp; INTERNATIONAL</div>
          <div className="section-head">
            <h2>Manufactured in India. Ready for global business enquiries.</h2>
            <p>
              Based in Pantnagar, Uttarakhand, Boxsol Industries welcomes
              enquiries from Indian buyers as well as international importers,
              distributors and packaging businesses.
            </p>
          </div>
          <a className="btn" href="#contact">DISCUSS AN EXPORT ENQUIRY ↗</a>
        </div>
        <div>
          <div className="export-img-wrap">
            <img src="/images/boxsol-rolls-warehouse.jpg" alt="BoxSol Industries film rolls ready for dispatch" />
          </div>
          <div className="exportbox" style={{ marginTop: "24px" }}>
            <h3>For a faster quotation</h3>
            <p>
              Please share the destination country, required product type,
              technical specification, estimated quantity, preferred packing and
              target delivery timeline. Export terms, documentation, freight and
              lead times can then be discussed for the specific enquiry.
            </p>
            <div className="pillrow">
              {pills.map((p) => (
                <span className="pill" key={p}>{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const management = [
  {
    initials: "AK",
    name: "Amit Kr. Sirohi",
    role: "Chief Executive Officer",
    bio: "Leads the company's overall strategy, manufacturing vision and long-term growth across domestic and export markets.",
  },
  {
    initials: "NS",
    name: "Ms. Navdeep Sirohi",
    role: "Operations Director",
    bio: "Oversees daily manufacturing operations, production scheduling and supply chain coordination.",
  },
  {
    initials: "AS",
    name: "Amit Singh",
    role: "Head of Manufacturing",
    bio: "Manages the extrusion line, process engineering and ensures adherence to product specifications.",
  },
  {
    initials: "NK",
    name: "Nikhil Kumar",
    role: "Quality & Manufacturing Supervisor",
    bio: "Responsible for quality assurance, product testing and coordination of international export enquiries.",
  },
  {
    initials: "AD",
    name: "Mr. Aman D. Singh",
    role: "Head Of Sales",
    bio: "Handles B2B client relationships, new account development and domestic market outreach.",
  },
  {
    initials: "DM",
    name: "Digital Marketing Team",
    role: "Digital Marketing",
    bio: "Drives brand visibility, online campaigns and digital outreach to connect Boxsol with buyers across domestic and international markets.",
  },
];

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="aboutgrid">
          <div>
            <div className="kicker">01 / WHO WE ARE</div>
            <div className="section-head">
              <h2>Packaging protection starts with the right film.</h2>
              <p>
                Boxsol Industries is a stretch film manufacturer and exporter
                based at 57B, SIDCUL Pantnagar, Udham Singh Nagar, Uttarakhand,
                India. We focus on supplying stretch film solutions for
                businesses that need reliable packaging materials for handling,
                storage and transit.
              </p>
            </div>
            <p style={{ color: "#657386" }}>
              Our approach is centred on understanding the application, aligning
              product specifications with the customer&apos;s requirements and
              building dependable business relationships.
            </p>
          </div>
          <div className="aboutpanel">
            <h3>A manufacturing partner for evolving packaging needs.</h3>
            <p>
              From regular packaging requirements to customised film enquiries,
              Boxsol works with buyers to understand the product, load, wrapping
              process and supply expectations before recommending a suitable
              option.
            </p>
            <div className="checklist">
              <div className="check"><b>✓</b> Manufacturer-led supply</div>
              <div className="check"><b>✓</b> Custom requirement enquiries</div>
              <div className="check"><b>✓</b> India &amp; export enquiries</div>
              <div className="check"><b>✓</b> Business-to-business focus</div>
            </div>
          </div>
        </div>

        {/* Management Profiles */}
        <div className="mgmt-section">
          <h3>Our Leadership Team</h3>
          <p>The people driving quality, manufacturing excellence and customer relationships at Boxsol Industries.</p>
          <div className="mgmt-grid">
            {management.map((m) => (
              <div className="mgmt-card" key={m.name}>
                <div className="mgmt-avatar">{m.initials}</div>
                <h4>{m.name}</h4>
                <div className="mgmt-role">{m.role}</div>
                <p>{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

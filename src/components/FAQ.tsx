const faqs = [
  {
    q: "What does Boxsol Industries manufacture?",
    a: "Boxsol Industries is a stretch film manufacturer. Enquiries can cover hand, machine, jumbo and customised stretch film formats, subject to confirmation of current product availability.",
  },
  {
    q: "What is the monthly manufacturing capacity?",
    a: "The monthly manufacturing capacity is 75 Tons Per Month.",
  },
  {
    q: "Can I request customised specifications?",
    a: "Yes. Share the intended application and required specifications so the team can review the requirement and confirm feasibility.",
  },
  {
    q: "Does Boxsol accept export enquiries?",
    a: "Yes. Boxsol welcomes domestic and international enquiries. Destination, product details, quantity and delivery expectations should be included.",
  },
  {
    q: "What details should I include in an enquiry?",
    a: "Include product type, thickness, width, roll length or weight, core size, application, quantity, packing and delivery location.",
  },
  {
    q: "Where is Boxsol Industries located?",
    a: "57B, SIDCUL Pantnagar, Udham Singh Nagar, Uttarakhand, India.",
  },
];

export default function FAQ() {
  return (
    <section className="faq">
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">08 / FAQ</div>
          <h2>Frequently asked questions.</h2>
        </div>
        <div className="faqgrid">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

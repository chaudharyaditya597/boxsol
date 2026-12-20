export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="wrap contact-inner">
        <div>
          <div className="eyebrow">Let&apos;s Talk Packaging</div>
          <h2>
            Secure your<br />next shipment.
          </h2>
          <p>
            Share your film requirement and our team will get back with a
            tailored solution. Choose Boxsol Industries — where every layer
            embodies innovation, precision, and a new benchmark in packaging
            durability.
          </p>
        </div>
        <div className="contact-actions">
          <a
            className="btn-dark"
            href="mailto:info@boxsolindustries.com?subject=Stretch%20Film%20Enquiry"
          >
            Email Us ↗
          </a>
          <div className="contact-phone">
            <svg
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z"
              />
            </svg>
            +91 1800 1234 5000
          </div>
          <div
            className="contact-phone"
            style={{ fontSize: "12px", fontWeight: 400, color: "#3c5035", marginTop: "4px" }}
          >
            Srinagar, Uttarakhand, India
          </div>
        </div>
      </div>
    </section>
  );
}

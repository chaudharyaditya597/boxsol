"use client";
import { useState, useRef } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name:        (form.elements.namedItem("name")        as HTMLInputElement).value.trim(),
      company:     (form.elements.namedItem("company")     as HTMLInputElement).value.trim(),
      email:       (form.elements.namedItem("email")       as HTMLInputElement).value.trim(),
      phone:       (form.elements.namedItem("phone")       as HTMLInputElement).value.trim(),
      product:     (form.elements.namedItem("product")     as HTMLSelectElement).value,
      quantity:    (form.elements.namedItem("quantity")    as HTMLInputElement).value.trim(),
      specs:       (form.elements.namedItem("specs")       as HTMLTextAreaElement).value.trim(),
      destination: (form.elements.namedItem("destination") as HTMLInputElement).value.trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        setErrorMsg(json.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      formRef.current?.reset();
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">09 / CONTACT &amp; REQUEST A QUOTE</div>
          <h2>Let&apos;s discuss your stretch film requirement.</h2>
          <p>
            Fill in the details below and our team will get back to you promptly
            with a tailored response.
          </p>
        </div>

        <div className="contactgrid">
          {/* Info panel */}
          <div className="contactinfo">
            <h2>BOXSOL<br />INDUSTRIES</h2>
            <p>Premium Stretch Film Manufacturer &amp; Global Exporter</p>
            <div className="contactline">
              <strong>Address</strong>
              57B, Sidcul Pantnagar, Udham Singh Nagar, Uttarakhand, India
            </div>
            <div className="contactline">
              <strong>Email</strong>
              <a href="mailto:info@boxsolindustries.com">info@boxsolindustries.com</a>
            </div>
            <div className="contactline">
              <strong>Phone</strong>
              <a href="tel:+918679992767">+91 86799 92767</a>
            </div>
            <div className="contactline">
              <strong>Monthly manufacturing capacity</strong>
              75 Tons Per Month
            </div>
          </div>

          {/* Form */}
          <form ref={formRef} className="contactform" onSubmit={handleSubmit} noValidate>

            {/* Success banner */}
            {status === "success" && (
              <div className="form-success full">
                <span className="form-success-icon">✓</span>
                <div>
                  <strong>Enquiry sent successfully!</strong>
                  <p>Thank you — our team will get back to you shortly.</p>
                </div>
              </div>
            )}

            {/* Error banner */}
            {status === "error" && (
              <div className="form-error full">
                <span>⚠</span> {errorMsg}
              </div>
            )}

            <div className="field">
              <label htmlFor="name">Name *</label>
              <input id="name" name="name" required placeholder="Your name" disabled={status === "loading"} />
            </div>
            <div className="field">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" placeholder="Company name" disabled={status === "loading"} />
            </div>
            <div className="field">
              <label htmlFor="email">Email *</label>
              <input id="email" name="email" type="email" required placeholder="you@company.com" disabled={status === "loading"} />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone / WhatsApp</label>
              <input id="phone" name="phone" placeholder="Country code + number" disabled={status === "loading"} />
            </div>
            <div className="field">
              <label htmlFor="product">Product requirement</label>
              <select id="product" name="product" disabled={status === "loading"}>
                <option>Hand stretch film</option>
                <option>Machine stretch film</option>
                <option>Jumbo / mother rolls</option>
                <option>Customised stretch film</option>
                <option>Special application</option>
                <option>Not sure — need guidance</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="quantity">Estimated quantity</label>
              <input id="quantity" name="quantity" placeholder="e.g. monthly / one-time volume" disabled={status === "loading"} />
            </div>
            <div className="field full">
              <label htmlFor="specs">Specifications &amp; application</label>
              <textarea id="specs" name="specs" placeholder="Thickness, width, roll weight/length, core size, application, packing requirements..." disabled={status === "loading"} />
            </div>
            <div className="field full">
              <label htmlFor="destination">Delivery location / country</label>
              <input id="destination" name="destination" placeholder="City, state or destination country" disabled={status === "loading"} />
            </div>

            <button className="btn dark submit-btn" type="submit" disabled={status === "loading" || status === "success"}>
              {status === "loading" ? (
                <><span className="spinner" /> SENDING…</>
              ) : status === "success" ? (
                "✓ SENT"
              ) : (
                "SEND ENQUIRY ↗"
              )}
            </button>

            <p className="formhint">
              Your message is sent directly to info@boxsolindustries.com and not stored anywhere.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

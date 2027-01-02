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
              <strong>WhatsApp</strong>
              <a href="https://wa.me/918679992767" target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:"6px"}}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                +91 86799 92767
              </a>
            </div>
            <div className="contactline">
              <strong>Monthly manufacturing capacity</strong>
              90 Tons Per Month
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

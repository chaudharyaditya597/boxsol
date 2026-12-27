"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav" style={{ position: "relative" }}>
      <div className="wrap navin">
        <a className="brand" href="#home" style={{ overflow: "hidden", padding: 0 }}>
          <img
            src="/logo.png"
            alt="BoxSol Industries"
            style={{ height: "44px", width: "auto", maxWidth: "200px", display: "block", objectFit: "contain" }}
          />
        </a>

        <button
          className="menu-btn"
          aria-label="Toggle navigation"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "✕" : "☰"}
        </button>

        <nav className={`links${open ? " open" : ""}`}>
          <a href="#about" onClick={close}>ABOUT</a>
          <a href="#products" onClick={close}>PRODUCTS</a>
          <a href="#manufacturing" onClick={close}>MANUFACTURING</a>
          <a href="#quality" onClick={close}>QUALITY</a>
          <a href="#exports" onClick={close}>EXPORTS</a>
          <a href="#contact" onClick={close}>CONTACT</a>
        </nav>

        <a className="nav-btn" href="#contact">REQUEST A QUOTE ↗</a>
      </div>
    </header>
  );
}

export default function Hero() {
  return (
    <div className="wrap hero">
      <div>
        <div className="section-label">
          <span className="section-eyebrow" style={{ color: "var(--green)" }}>
            BOXSOL INDUSTRIES · PACKAGING SOLUTIONS
          </span>
        </div>
        <h1>
          Your Trusted<br />Partner in<br />
          <em>Packaging.</em>
        </h1>
        <p className="hero-desc">
          At Boxsol Industries, we elevate packaging to an entirely new level of
          strength and reliability. Advanced plastic wrapping solutions engineered
          with cutting-edge technology to deliver unmatched durability, superior
          protection, and sustainable performance.
        </p>
        <div className="hero-actions">
          <a className="btn" href="#products">
            Explore Products ↓
          </a>
          <a className="btn-outline" href="#contact">
            Get a Quote ↗
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <img
          src="https://www.sml.at/sites/default/files/styles/imagetext/public/ittc_image/SML_15_051.jpg?itok=xiTLeV6j"
          alt="Stretch film manufacturing line"
        />
        <div className="hero-badge">
          Advanced Plastic Packaging · Beyond the Norms
        </div>
      </div>
    </div>
  );
}

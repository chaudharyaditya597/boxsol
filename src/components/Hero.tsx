export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">BOXSOL INDUSTRIES · INDIA</div>
          <h1>
            ENGINEERED TO <span>PROTECT.</span>
            <br />BUILT TO PERFORM.
          </h1>
          <p>
            Premium stretch films for dependable load containment, product
            protection and packaging performance — manufactured in India for
            customers at home and across international markets.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#products">EXPLORE OUR PRODUCTS ↗</a>
            <a className="btn outline" href="#contact">TALK TO OUR TEAM</a>
          </div>
        </div>

        <div className="visual">
          <div className="hero-img-wrap">
            <img
              src="/images/manufacturing-plant.jpg"
              alt="BoxSol Industries stretch film manufacturing plant"
            />
            <div className="floatnote">
              <strong>90 Tons</strong>Monthly manufacturing capacity
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

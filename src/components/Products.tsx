const products = [
  { icon: "◉", title: "Hand Stretch Film", desc: "For manual pallet wrapping, bundling and day-to-day packaging operations where hand application is preferred." },
  { icon: "◎", title: "Machine Stretch Film", desc: "For machine-applied pallet wrapping processes. Film configuration should be matched to the wrapping equipment and load." },
  { icon: "◍", title: "Jumbo / Mother Rolls", desc: "Bulk roll format enquiries for converting or other industrial packaging requirements, subject to specification confirmation." },
  { icon: "◇", title: "Customised Stretch Film", desc: "Discuss required width, thickness, roll length, core details, packing format and other order-specific requirements." },
  { icon: "▤", title: "Special-Application Films", desc: "Enquiries for application-led requirements can be reviewed with the intended use and technical parameters." },
  { icon: "＋", title: "Bulk & Project Supply", desc: "For recurring or larger-volume requirements, share estimated consumption, delivery destination and supply schedule." },
];

export default function Products() {
  return (
    <section className="products" id="products">
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">02 / PRODUCT PORTFOLIO</div>
          <h2>Stretch film solutions for different wrapping needs.</h2>
          <p>
            Explore the product categories below. Exact availability, dimensions,
            grades and performance specifications should be confirmed against your
            application and order requirements.
          </p>
        </div>
        <div className="product-img-banner">
          <img src="/images/film-rolls-flatlay.jpg" alt="BoxSol stretch film product range" />
        </div>
        <div className="productgrid">
          {products.map((p) => (
            <article className="product" key={p.title}>
              <div className="prodicon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </article>
          ))}
        </div>
        <div className="note">
          <strong>Need a specific grade or format?</strong> Send your required
          thickness, width, roll weight/length, core size, application and
          quantity. The team can review the requirement and confirm feasibility.
        </div>
      </div>
    </section>
  );
}

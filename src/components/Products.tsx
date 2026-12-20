interface Spec {
  key: string;
  val: string;
}

interface Product {
  num: string;
  image: string;
  alt: string;
  title: string;
  description: string;
  specs: Spec[];
}

const products: Product[] = [
  {
    num: "01 / Hand Application",
    image: "https://www.misrwrap.com/images/long-1.jpg",
    alt: "Hand Stretch Film",
    title: "Hand Stretch Film",
    description:
      "Designed for manual use — also called hand film, hand stretch wrap, hand wrap, or manual pallet wrap. Ideal for operations with lower packaging volumes. Choosing the right stretch film applicator enhances efficiency and provides a more economical solution.",
    specs: [
      { key: "Process Type", val: "Cast Line 3 or 5 Layer" },
      { key: "Material", val: "LLDPE" },
      { key: "Width Range", val: "50 mm – 1000 mm" },
      { key: "Core ID", val: '1" (6 mm) to 3" (76 mm)' },
      { key: "Elongation", val: "150%" },
      { key: "Colour", val: "Transparent" },
      { key: "Packaging", val: "Box with Stretch Wrap" },
    ],
  },
  {
    num: "02 / Automated Wrapping",
    image:
      "https://img7.grofrom.com/www.kingwellchampion.com/upload/images/5253128778560489/cb06db00e56662a4c5bc75df7ece0152/f9d318aaa33235836f8df41fcebcba28.jpg",
    alt: "Machine Stretch Film / Auto Wrap",
    title: "Machine Stretch Film",
    description:
      "Auto Wrap delivers exceptional strength, puncture resistance and stretch performance — along with excellent clarity and a quiet, smooth unwind. Advanced machinery ensures consistent tension, allowing film stretch rates of up to 250%–350%.",
    specs: [
      { key: "Process Type", val: "Cast Line 3 or 5 Layer" },
      { key: "Material", val: "LLDPE" },
      { key: "Width Range", val: "50 mm – 1000 mm" },
      { key: "Core ID", val: '1" (25 mm) to 3" (76 mm)' },
      { key: "Elongation", val: "300% – 350%" },
      { key: "Colour", val: "Transparent" },
      { key: "Packaging", val: "Box with Stretch Wrap" },
    ],
  },
];

export default function Products() {
  return (
    <section className="products-section" id="products">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-label">
              <span className="section-eyebrow" style={{ color: "#4a6632" }}>
                Product Portfolio
              </span>
            </div>
            <h2>
              Protection in<br />every layer.
            </h2>
          </div>
          <p>
            Precision stretch film solutions for hand and machine wrapping —
            engineered for modern packaging, warehousing and logistics
            operations of every scale.
          </p>
        </div>

        <div className="products-grid">
          {products.map((p) => (
            <div className="product-card" key={p.num}>
              <div className="product-img">
                <img src={p.image} alt={p.alt} />
              </div>
              <div className="product-body">
                <div className="product-num">{p.num}</div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="spec-table">
                  {p.specs.map((s) => (
                    <div className="spec-row" key={s.key}>
                      <span className="spec-key">{s.key}</span>
                      <span className="spec-val">{s.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

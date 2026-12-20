export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          {/* Brand */}
          <div>
            <div className="footer-brand">
              BOXSOL<span>.</span>
            </div>
            <p className="footer-about">
              Advanced plastic wrapping solutions engineered with cutting-edge
              technology to deliver unmatched durability, superior protection,
              and sustainable performance.
            </p>
            <span className="footer-tagline">Beyond the Norms</span>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h5>Company</h5>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#about">Our Approach</a></li>
              <li><a href="#applications">Industries</a></li>
              <li><a href="#contact">Careers</a></li>
            </ul>
          </div>

          {/* Products */}
          <div className="footer-col">
            <h5>Products</h5>
            <ul>
              <li><a href="#products">Hand Stretch Film</a></li>
              <li><a href="#products">Machine Stretch Film</a></li>
              <li><a href="#products">Custom Solutions</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h5>Get in Touch</h5>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">✦</span>
              <p>Srinagar, Uttarakhand,<br />India — 246174</p>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">✦</span>
              <a href="tel:+911800123450">+91 1800 1234 5000</a>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">✦</span>
              <a href="mailto:info@boxsolindustries.com">
                info@boxsolindustries.com
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            © 2026 Boxsol Industries. All rights reserved.
          </span>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

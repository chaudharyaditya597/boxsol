export default function Navbar() {
  return (
    <header className="navbar">
      <div className="wrap nav-inner">
        <a className="brand" href="#">
          BOXSOL<span>.</span>
        </a>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#applications">Applications</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="#contact">
          Request a Quote ↗
        </a>
      </div>
    </header>
  );
}

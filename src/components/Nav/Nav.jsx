import styles from "./Nav.module.css";
import { navItems } from "../../data/siteData";

function Nav() {
  return (
    <nav className={`navbar navbar-expand-lg navbar-dark bg-dark ${styles.nav}`}>
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">پوشاکینو</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="باز کردن منو">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-3">
            {navItems.map((item) => (
              <li className="nav-item" key={item.id}>
                <a className={`nav-link ${styles.navLink}`} href={item.href}>{item.title}</a>
              </li>
            ))}
          </ul>
          <form className="d-flex mt-3 mt-lg-0" role="search" onSubmit={(event) => event.preventDefault()}>
            <input className="form-control" type="search" placeholder="جستجوی محصولات..." aria-label="جستجو" />
          </form>
          <span className="text-white me-lg-3 mt-3 mt-lg-0">سبد خرید</span>
        </div>
      </div>
    </nav>
  );
}

export default Nav;

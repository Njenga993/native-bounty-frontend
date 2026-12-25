import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CONTACT, NAV } from "../data/site";
import logo from "../assets/logo-192.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap nav__row">
        <Link to="/" className="nav__brand" onClick={close}>
          <img src={logo} alt="" width="52" height="52" />
          <span>Native Bounty</span>
        </Link>
        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-menu" className={`nav__menu ${open ? "is-open" : ""}`} aria-label="Main">
          {NAV.map(({ label, to }) => (
            <NavLink key={to} to={to} end={to === "/"} className="nav__link" onClick={close}>
              {label}
            </NavLink>
          ))}
          <a className="nav__phone" href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
          <Link to="/contact" className="btn btn--green" onClick={close}>Order a basket</Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

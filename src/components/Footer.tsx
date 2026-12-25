import { Link } from "react-router-dom";
import { CONTACT, NAV } from "../data/site";
import logo from "../assets/logo-192.png";

const Footer = () => (
  <footer className="foot">
    <div className="wrap foot__grid">
      <div>
        <img src={logo} alt="" width="88" height="88" loading="lazy" />
        <p className="foot__line">
          Indigenous food from Kenya's smallholder farmers, delivered to homes and institutions.
        </p>
      </div>
      <nav aria-label="Footer">
        <h2>Pages</h2>
        <ul>
          {NAV.map(({ label, to }) => (
            <li key={to}><Link to={to}>{label}</Link></li>
          ))}
        </ul>
      </nav>
      <div>
        <h2>Reach us</h2>
        <ul>
          <li><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
          <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          <li>Gilgil, Nakuru County</li>
        </ul>
      </div>
      <div>
        <h2>Open</h2>
        <ul>{CONTACT.hours.map((h) => <li key={h}>{h}</li>)}</ul>
      </div>
    </div>
    <div className="wrap foot__end">
      <span>© {Math.max(2027, new Date().getFullYear())} Native Bounty</span>
      <a href="https://njenga993.github.io/kspace/" target="_blank" rel="noopener noreferrer">
        Designed by Kspace
      </a>
    </div>
  </footer>
);

export default Footer;

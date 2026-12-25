import { Link } from "react-router-dom";
import { BASKETS } from "../data/site";

/* Three harvest crates, stacked. The slots are cut through to real produce. */
const BasketTiers = () => (
  <div className="stack">
    {BASKETS.map((b) => (
      <article key={b.id} className={`crate crate--${b.id}`}>
        <div className="crate__label">
          <h3>{b.name}</h3>
          <p className="crate__for">{b.audience}</p>
          <p>{b.description}</p>
          <Link to="/contact" state={{ basket: b.id }} className="btn">
            Order {b.name}
          </Link>
        </div>
        <div className="crate__side" aria-hidden="true">
          <span className="crate__handle" />
          <span className="crate__slots" />
        </div>
      </article>
    ))}
  </div>
);

export default BasketTiers;

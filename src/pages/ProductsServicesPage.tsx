import SEO from "../components/SEO";
import BasketTiers from "../components/BasketTiers";
import ClosingCta from "../components/ClosingCta";
import { CATEGORIES, SERVICES } from "../data/site";

const ProductsServicesPage = () => (
  <>
    <SEO page="services" />
    <section className="page page--tight">
      <div className="wrap page__row">
        <h1>Baskets of indigenous food</h1>
        <p>
          Sourced from trained smallholder farmers, tested, and delivered weekly, fortnightly
          or monthly.
        </p>
      </div>
      <div className="wrap"><BasketTiers /></div>
    </section>

    <section className="sec">
      <div className="wrap">
        <h2>Everything we supply</h2>
        <div className="cats">
          {CATEGORIES.map((c) => (
            <div key={c.title}>
              <h3>{c.title}</h3>
              <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="sec sec--forest">
      <div className="wrap">
        <div className="head">
          <h2>Beyond the basket</h2>
          <p>
            We also work with retailers, supermarkets, corporate clients and development
            organizations.
          </p>
        </div>
        <dl className="defs">
          {SERVICES.map((s) => (
            <div key={s.title}><dt>{s.title}</dt><dd>{s.text}</dd></div>
          ))}
        </dl>
      </div>
    </section>
    <ClosingCta title="Ready for your first basket?" />
  </>
);

export default ProductsServicesPage;

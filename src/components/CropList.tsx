import { Link } from "react-router-dom";
import { CROPS } from "../data/site";
import leaves from "../assets/leaves-1000.webp";

const CropList = () => (
  <section className="sec crops">
    <div className="wrap crops__grid">
      <div>
        <h2>What goes in the basket</h2>
        <dl className="crops__list">
          {CROPS.map((c) => (
            <div key={c.name}>
              <dt>{c.name}</dt>
              <dd>{c.english}</dd>
            </div>
          ))}
        </dl>
        <p className="crops__more">
          Plus fruits, herbs, flours and whatever the season brings.{" "}
          <Link to="/products-services" className="link">See the full list</Link>
        </p>
      </div>
      <img src={leaves} width="1000" height="562" loading="lazy" alt="Freshly harvested leafy greens piled in a delivery truck" />
    </div>
  </section>
);

export default CropList;

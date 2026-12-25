import { Link } from "react-router-dom";

const ClosingCta = ({ title }: { title: string }) => (
  <section className="close">
    <div className="wrap close__row">
      <h2>{title}</h2>
      <Link to="/contact" className="btn btn--forest">Order a basket</Link>
    </div>
  </section>
);

export default ClosingCta;

import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const NotFound = () => (
  <section className="page">
    <SEO page="notFound" />
    <div className="wrap missing">
      <h1>This page isn't here</h1>
      <p>The link may be old or mistyped.</p>
      <Link to="/" className="btn btn--green">Go to the home page</Link>
    </div>
  </section>
);

export default NotFound;

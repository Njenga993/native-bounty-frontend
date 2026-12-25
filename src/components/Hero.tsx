import { Link } from "react-router-dom";
import OrderBar from "./OrderBar";
import img from "../assets/coldroom-1600.webp";
import imgSm from "../assets/coldroom-800.webp";

const Hero = () => (
  <section className="hero">
    <div className="hero__copy">
      <h1>Rooted in tradition, delivered fresh.</h1>
      <p>
        Indigenous vegetables, fruits, herbs and root crops from Kenya's smallholder
        farmers, packed into a basket and brought to your home or institution.
      </p>
      <Link to="/about" className="link">Read our story</Link>
    </div>
    <img
      className="hero__img"
      src={img}
      srcSet={`${imgSm} 800w, ${img} 1600w`}
      sizes="(min-width: 900px) 58vw, 100vw"
      width="1600"
      height="900"
      fetchPriority="high"
      alt="A Native Bounty team member holding an avocado, surrounded by green and yellow harvest crates in the cold room"
    />
    <OrderBar />
  </section>
);

export default Hero;

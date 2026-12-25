import { Link } from "react-router-dom";
import img from "../assets/team-1600.webp";
import imgSm from "../assets/team-800.webp";

const Problem = () => (
  <section className="why">
    <img
      src={img}
      srcSet={`${imgSm} 800w, ${img} 1600w`}
      sizes="(min-width: 900px) 55vw, 100vw"
      width="1600"
      height="900"
      loading="lazy"
      alt="Five members of the Native Bounty team holding freshly cut cabbages, with the Rift Valley behind them"
    />
    <div className="why__copy">
      <h2>Good food shouldn't be this hard to find</h2>
      <p>
        Indigenous crops are disappearing from Kenyan fields, even as more people look for
        safe, nutritious food. The farmers who still grow them face unstable markets,
        post-harvest losses and low returns.
      </p>
      <p>
        We close that gap. We buy directly from trained farmer groups, so each basket is
        also a dependable market for the people who grew it.
      </p>
      <Link to="/contact" state={{ mode: "farmer" }} className="btn btn--maize">
        Partner as a farmer
      </Link>
    </div>
  </section>
);

export default Problem;

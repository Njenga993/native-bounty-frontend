import SEO from "../components/SEO";
import ClosingCta from "../components/ClosingCta";
import { IMPACT, VALUES } from "../data/site";
import team from "../assets/team-1600.webp";
import teamSm from "../assets/team-800.webp";
import loading from "../assets/loading-1600.webp";
import loadingSm from "../assets/loading-800.webp";

const About = () => (
  <>
    <SEO page="about" />
    <section className="page">
      <div className="wrap page__row">
        <h1>Growing indigenous foods, nourishing communities</h1>
        <p>
          We connect smallholder farmers directly with households and institutions, so
          indigenous crops keep a place in the field and on the table.
        </p>
      </div>
      <img
        className="page__img"
        src={team}
        srcSet={`${teamSm} 800w, ${team} 1600w`}
        sizes="100vw"
        width="1600"
        height="900"
        alt="Five members of the Native Bounty team holding cabbages beside a green container"
      />
    </section>

    <section className="sec">
      <div className="wrap story">
        <h2>Our story</h2>
        <div className="prose">
          <p className="lead">
            Long before supermarkets lined our streets, Kenyan families relied on indigenous
            foods grown in their own communities.
          </p>
          <p>
            These crops nourished generations, preserved biodiversity and sustained
            livelihoods. Today many of them are disappearing, while the farmers who grow them
            struggle to find reliable markets.
          </p>
          <p>
            Native Bounty was born from a simple belief: our indigenous foods deserve a place
            on every table, and the farmers who grow them deserve fair, dependable markets. We
            partner with smallholder farmers who cultivate indigenous vegetables, fruits,
            herbs and traditional crops using sustainable practices, and we bring that harvest
            to households and institutions through basket subscriptions.
          </p>
        </div>
      </div>
    </section>

    <section className="duo">
      <div className="duo__green">
        <h2>Our mission</h2>
        <p>
          To empower farming communities to produce, add value to and market indigenous foods,
          while improving nutrition, protecting biodiversity and creating sustainable livelihoods.
        </p>
      </div>
      <div className="duo__maize">
        <h2>Our vision</h2>
        <p>
          To be Kenya's leading indigenous food enterprise, connecting biodiversity
          conservation with profitable, climate-resilient agriculture.
        </p>
      </div>
    </section>

    <section className="sec">
      <div className="wrap">
        <h2>What we stand for</h2>
        <dl className="defs">
          {VALUES.map((v) => (
            <div key={v.title}><dt>{v.title}</dt><dd>{v.text}</dd></div>
          ))}
        </dl>
      </div>
    </section>

    <section className="sec sec--leaf">
      <div className="wrap impact">
        <div>
          <h2>What each basket does</h2>
          <img
            src={loading}
            srcSet={`${loadingSm} 800w, ${loading} 1600w`}
            sizes="(min-width: 900px) 40vw, 100vw"
            width="1600"
            height="738"
            loading="lazy"
            alt="Produce being loaded into a Native Bounty delivery vehicle"
          />
        </div>
        <ul>
          {IMPACT.map((x) => (
            <li key={x.title}><h3>{x.title}</h3><p>{x.text}</p></li>
          ))}
        </ul>
      </div>
    </section>
    <ClosingCta title="Every basket is a harvest that found a market" />
  </>
);

export default About;

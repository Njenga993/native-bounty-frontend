import SEO from "../components/SEO";
import Hero from "../components/Hero";
import CropList from "../components/CropList";
import BasketTiers from "../components/BasketTiers";
import HowItWorks from "../components/HowItWorks";
import Problem from "../components/Problem";
import ClosingCta from "../components/ClosingCta";

const Home = () => (
  <>
    <SEO page="home" />
    <Hero />
    <CropList />
    <section className="sec sec--leaf">
      <div className="wrap">
        <div className="head">
          <h2>A basket for every table</h2>
          <p>Choose one, then have it weekly, fortnightly or monthly.</p>
        </div>
        <BasketTiers />
      </div>
    </section>
    <HowItWorks />
    <Problem />
    <ClosingCta title="Bring indigenous food back to your table" />
  </>
);

export default Home;

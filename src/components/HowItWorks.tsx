import { STEPS } from "../data/site";
import img from "../assets/avocados-1600.webp";
import imgSm from "../assets/avocados-800.webp";

const HowItWorks = () => (
  <section className="sec how">
    <div className="wrap">
      <h2>From the farm gate to your basket</h2>
      <img
        className="how__img"
        src={img}
        srcSet={`${imgSm} 800w, ${img} 1600w`}
        sizes="(min-width: 1240px) 1200px, 100vw"
        width="1600"
        height="738"
        loading="lazy"
        alt="A quality officer in a hair net and gloves holding two avocados beside stacked crates"
      />
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <span className="steps__n" aria-hidden="true">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HowItWorks;

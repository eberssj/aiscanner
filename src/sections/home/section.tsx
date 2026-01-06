import { homeContent } from "./content";
import "./section.css";

export default function HomeSection() {
  const { title } = homeContent;

  return (
    <section className="home-section">
      <h1 className="home-title">
        <span className="title-line">
          {title.lineOne.before}
          <span className="gradient-blue">
            {title.lineOne.highlight}
          </span>
        </span>

        <span className="title-line">
          {title.lineTwo.before}
          <span className="gradient-purple">
            {title.lineTwo.highlight}
          </span>
          {title.lineTwo.after}
        </span>
      </h1>
    </section>
  );
}

import styles from "./Features.module.css";
import { featuresData } from "../../data/siteData";

function Features() {
  return (
    <section className={`container ${styles.features}`}>
      <div className="row g-3">
        {featuresData.map((feature) => (
          <div className="col-12 col-md-4" key={feature.id}>
            <div className={styles.feature}>
              <span className={styles.icon}>{feature.icon}</span>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Features;

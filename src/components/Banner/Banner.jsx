import styles from "./Banner.module.css";
import { bannerData } from "../../data/siteData";

function Banner() {
  return (
    <section className={styles.banner}>
      <img src={bannerData.image} alt={bannerData.alt} />
    </section>
  );
}
export default Banner;

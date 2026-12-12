import styles from "./Products.module.css";
import { productsData } from "../../data/siteData";

function Products() {
  return (
    <section className={`container ${styles.products}`} id="products">
      <h2 className="text-center mb-4">محصولات پیشنهادی</h2>
      <div className="row g-4">
        {productsData.map((product) => (
          <div className="col-12 col-sm-6 col-lg-4" key={product.id}>
            <article className={`card h-100 ${styles.card}`}>
              <img src={product.image} className={`card-img-top ${styles.productImage}`} alt={product.alt} />
              <div className="card-body text-center">
                <span className="badge text-bg-secondary mb-2">{product.category}</span>
                <h3 className="h5 card-title">{product.name}</h3>
                <p className="card-text">{product.price} تومان</p>
                <button className="btn btn-dark">مشاهده محصول</button>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Products;

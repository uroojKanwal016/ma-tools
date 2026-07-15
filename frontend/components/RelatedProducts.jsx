import ProductCard from "./ProductCard";

import styles from "./RelatedProducts.module.css";

export default function RelatedProducts({
  products,
}) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        Related Products
      </h2>

      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
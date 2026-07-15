import Link from "next/link";
import styles from "./ProductCard.module.css";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }) {
  const isInStock =
    product.stockStatus === "In Stock";

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={product.image}
          alt={product.name}
          className={styles.image}
        />

        <span
          className={
            isInStock
              ? styles.inStock
              : styles.outStock
          }
        >
          {product.stockStatus}
        </span>
      </div>

      <div className={styles.content}>
        <p className={styles.category}>
          {product.category}
        </p>

        <h3 className={styles.title}>
          {product.name}
        </h3>

        <p className={styles.description}>
          {product.shortDescription}
        </p>

        <div className={styles.bottom}>
          <span className={styles.price}>
            Rs {product.price.toLocaleString()}
          </span>
        </div>

        <div className={styles.actions}>
          <AddToCartButton
            product={product}
          />

          <Link
            href={`/products/${product.slug}`}
            className={styles.button}
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
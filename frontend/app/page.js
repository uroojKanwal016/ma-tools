import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";

import categories from "../data/categories";
import { getProducts } from "../lib/api";
import styles from "./page.module.css";

export default async function Home() {
  const products = await getProducts();
  return (
    <>
      <Navbar />

      <main className={styles.page}>
        <Hero />

        <section
          id="categories"
          className={`${styles.section} ${styles.sectionTop}`}
        >
          <SectionHeading
            eyebrow="Industrial Categories"
            title="Built for workshops, construction, and industrial use."
            description="Explore the main equipment categories available at MA Tools."
          />

          <div className={styles.gridCategories}>
            {categories.map((category) => (
              <div key={category.slug} className={styles.categoryCard}>
                <h3 className={styles.categoryTitle}>{category.name}</h3>
                <p className={styles.categoryText}>{category.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="products"
          className={`${styles.section} ${styles.sectionTop}`}
        >
          <SectionHeading
            eyebrow="Featured Products"
            title="Professional equipment with premium presentation."
            description="Browse the latest industrial tools currently available at MA Tools."
          />

          <div className={styles.gridProducts}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section
          id="delivery"
          className={`${styles.section} ${styles.sectionTop}`}
        >
          <div className={styles.deliveryBox}>
            <h2 className={styles.deliveryTitle}>
              Delivery all over Pakistan.
            </h2>

            <p className={styles.deliveryText}>
              Customers can place direct WhatsApp orders or use the full shopping cart and checkout system.
            </p>

            <a
              href="https://wa.me/923434432698"
              target="_blank"
              rel="noreferrer"
              className={styles.deliveryButton}
            >
              Contact on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
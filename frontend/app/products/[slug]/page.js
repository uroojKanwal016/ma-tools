import Image from "next/image";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import AddToCartButton from "@/components/AddToCartButton";
import RelatedProducts from "@/components/RelatedProducts";

import {
  getProduct,
  getProducts,
} from "@/lib/api";

import styles from "./page.module.css";

export default async function ProductPage({
  params,
}) {
  const { slug } = await params;

  const product =
    await getProduct(slug);

  const products =
    await getProducts();

  const relatedProducts =
    products
      .filter(
        (p) =>
          p.category ===
            product.category &&
          p._id !== product._id
      )
      .slice(0, 4);

  return (
    <>
      <Navbar />

      <main className={styles.page}>
        <div className={styles.container}>
          <Link
            href="/"
            className={styles.back}
          >
            ← Back to Products
          </Link>

          <div className={styles.grid}>
            <div
              className={
                styles.imageCard
              }
            >
              <Image
                src={product.image}
                alt={product.name}
                width={900}
                height={900}
                className={
                  styles.image
                }
                priority
              />
            </div>

            <div
              className={styles.info}
            >
              <span
                className={
                  styles.category
                }
              >
                {product.category}
              </span>

              <h1
                className={
                  styles.title
                }
              >
                {product.name}
              </h1>

              <div
                className={
                  styles.price
                }
              >
                Rs{" "}
                {product.price.toLocaleString()}
              </div>

              <div
                className={
                  product.stockStatus ===
                  "In Stock"
                    ? styles.inStock
                    : styles.outStock
                }
              >
                {product.stockStatus}
              </div>

              <p
                className={
                  styles.description
                }
              >
                {
                  product.shortDescription
                }
              </p>

              <div
                className={
                  styles.buttons
                }
              >
                <AddToCartButton
                  product={product}
                />

                <a
                  href={`https://wa.me/923434432698?text=I am interested in ${product.name}`}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    styles.whatsapp
                  }
                >
                  WhatsApp Order
                </a>
              </div>

              <div
                className={
                  styles.specs
                }
              >
                <div
                  className={
                    styles.spec
                  }
                >
                  <span>
                    Category
                  </span>

                  <strong>
                    {
                      product.category
                    }
                  </strong>
                </div>

                <div
                  className={
                    styles.spec
                  }
                >
                  <span>
                    Availability
                  </span>

                  <strong>
                    {
                      product.stockStatus
                    }
                  </strong>
                </div>

                <div
                  className={
                    styles.spec
                  }
                >
                  <span>
                    Product ID
                  </span>

                  <strong>
                    {product._id}
                  </strong>
                </div>

                <div
                  className={
                    styles.spec
                  }
                >
                  <span>
                    Price
                  </span>

                  <strong>
                    Rs{" "}
                    {product.price.toLocaleString()}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <RelatedProducts
            products={
              relatedProducts
            }
          />
        </div>
      </main>

      <Footer />
    </>
  );
}
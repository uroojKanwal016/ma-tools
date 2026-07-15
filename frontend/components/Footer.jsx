import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.inner}>
        <div>
          <div className={styles.brand}>
            <img
              src="/logo/ma-tools-favicon.png"
              alt="MA Tools"
              className={styles.logo}
            />

            <span className={styles.brandName}>
              MA Tools
            </span>
          </div>

          <p className={styles.text}>
            Premium industrial tools and power equipment with delivery all over Pakistan.
          </p>
        </div>

        <div>
          <h3 className={styles.heading}>Quick Links</h3>

          <div className={styles.links}>
            <a href="/">Home</a>
            <a href="#products">Products</a>
            <a href="#categories">Categories</a>
            <a href="#delivery">Delivery</a>
          </div>
        </div>

        <div>
          <h3 className={styles.heading}>Contact</h3>

          <div className={styles.links}>
            <a
              href="https://wa.me/923434432698"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>

            <span>0341-0103892</span>

            <span>Ram Din Bazaar, Jhelum</span>

            <span>Delivery All Over Pakistan</span>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        © 2026 MA Tools. All rights reserved.
      </div>
    </footer>
  );
}
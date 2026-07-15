import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.kicker}>Premium Industrial Power Tools</p>

          <h1 className={styles.title}>
            Precision tools for serious work.
          </h1>

          <p className={styles.description}>
            MA Tools delivers premium drills, grinders, cutters, washers, and industrial equipment all over Pakistan with a clean, reliable shopping experience.
          </p>

          <div className={styles.buttons}>
            <a href="#products" className={styles.primaryBtn}>
              Shop Collection
            </a>

            <a
              href="https://wa.me/923434432698"
              target="_blank"
              rel="noreferrer"
              className={styles.secondaryBtn}
            >
              WhatsApp Order
            </a>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>20+</span>
              <span className={styles.statLabel}>Products</span>
            </div>

            <div className={styles.stat}>
              <span className={styles.statValue}>All Pakistan</span>
              <span className={styles.statLabel}>Delivery</span>
            </div>

            <div className={styles.stat}>
              <span className={styles.statValue}>24/7</span>
              <span className={styles.statLabel}>WhatsApp Support</span>
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.glow}></div>

          <div className={styles.panel}>
            <span className={styles.badge}>Official Store</span>

            <img
              src="/logo/ma-tools-logo.png"
              alt="MA Tools logo"
              className={styles.logo}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
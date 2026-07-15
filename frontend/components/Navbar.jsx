"use client";

import { useState } from "react";

import styles from "./Navbar.module.css";

import ThemeToggle from "./ThemeToggle";
import CartButton from "./CartButton";

export default function Navbar() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  return (
    <>
      <header className={styles.navbar}>
        <div className={styles.inner}>
          <a
            href="/"
            className={styles.brand}
          >
            <img
              src="/logo/ma-tools-favicon.png"
              alt="MA Tools"
              className={styles.logo}
            />

            <span className={styles.name}>
              MA Tools
            </span>
          </a>

          <nav className={styles.links}>
            <a href="/#products">
              Products
            </a>

            <a href="/#categories">
              Categories
            </a>

            <a href="/#delivery">
              Delivery
            </a>

            <a href="/#contact">
              Contact
            </a>

            <a href="/track-order">
              Track Order
            </a>
          </nav>

          <div className={styles.actions}>
            <ThemeToggle />

            <CartButton />

            <a
              href="https://wa.me/923434432698"
              target="_blank"
              rel="noreferrer"
              className={
                styles.whatsappBtn
              }
            >
              WhatsApp
            </a>

            <button
              className={
                styles.menuButton
              }
              onClick={() =>
                setMenuOpen(
                  !menuOpen
                )
              }
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          style={{
            padding: "20px",
            display: "flex",
            flexDirection:
              "column",
            gap: "15px",
            background:
              "var(--surface)",
            borderBottom:
              "1px solid var(--border)",
          }}
        >
          <a href="/#products">
            Products
          </a>

          <a href="/#categories">
            Categories
          </a>

          <a href="/#delivery">
            Delivery
          </a>

          <a href="/#contact">
            Contact
          </a>

          <a
            href="https://wa.me/923434432698"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      )}
    </>
  );
}
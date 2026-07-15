"use client";

import { useCart } from "@/app/context/CartContext";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CheckoutButton from "@/components/CheckoutButton";

import styles from "./page.module.css";

export default function CartPage() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <main className={styles.page}>
        <div className={styles.container}>
          <h1 className={styles.title}>
            Shopping Cart
          </h1>

          {cartItems.length === 0 ? (
            <div className={styles.empty}>
              <h2>
                Your cart is empty
              </h2>

              <p>
                Browse products and
                add them to your cart.
              </p>
            </div>
          ) : (
            <>
              <div className={styles.list}>
                {cartItems.map(
                  (item) => (
                    <div
                      key={item._id}
                      className={
                        styles.item
                      }
                    >
                      <img
                        src={
                          item.image
                        }
                        alt={
                          item.name
                        }
                        className={
                          styles.image
                        }
                      />

                      <div
                        className={
                          styles.info
                        }
                      >
                        <h3>
                          {
                            item.name
                          }
                        </h3>

                        <div
                          className={
                            styles.price
                          }
                        >
                          Rs{" "}
                          {item.price.toLocaleString()}
                        </div>

                        <div
                          className={
                            styles.quantityBox
                          }
                        >
                          <button
                            onClick={() =>
                              decreaseQuantity(
                                item._id
                              )
                            }
                            className={
                              styles.qtyBtn
                            }
                          >
                            −
                          </button>

                          <span
                            className={
                              styles.qty
                            }
                          >
                            {
                              item.quantity
                            }
                          </span>

                          <button
                            onClick={() =>
                              increaseQuantity(
                                item._id
                              )
                            }
                            className={
                              styles.qtyBtn
                            }
                          >
                            +
                          </button>
                        </div>

                        <div
                          className={
                            styles.subtotal
                          }
                        >
                          Subtotal:
                          Rs{" "}
                          {(
                            item.price *
                            item.quantity
                          ).toLocaleString()}
                        </div>
                      </div>

                      <button
                        onClick={() =>
                          removeFromCart(
                            item._id
                          )
                        }
                        className={
                          styles.remove
                        }
                      >
                        Remove
                      </button>
                    </div>
                  )
                )}
              </div>

              <div
                className={
                  styles.summary
                }
              >
                <div
                  className={
                    styles.summaryLeft
                  }
                >
                  <h2>
                    Total:
                    Rs{" "}
                    {total.toLocaleString()}
                  </h2>

                  <p>
                    Shipping
                    calculated at
                    checkout
                  </p>
                </div>

                <div
                  className={
                    styles.summaryActions
                  }
                >
                  <Link
                    href="/checkout"
                    className={styles.checkout}
                    >
                    Proceed to Checkout
                   </Link>
                  <button
                    onClick={
                      clearCart
                    }
                    className={
                      styles.clear
                    }
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import styles from "./page.module.css";

export default function OrderSuccessPage() {
  const order =
    typeof window !== "undefined"
      ? JSON.parse(
          localStorage.getItem("lastOrder")
        )
      : null;

  return (
    <>
      <Navbar />

      <main className={styles.page}>
        <div className={styles.card}>
          <div className={styles.icon}>
            ✓
          </div>

          <h1>
            Order Placed Successfully
          </h1>

          <p className={styles.subtitle}>
            Thank you for shopping with
            MA Tools.
          </p>

          {order && (
            <div
              className={styles.details}
            >
              <div>
                <strong>
                  Order Number:
                </strong>
                <span>
                  {order.orderNumber}
                </span>
              </div>

              <div>
                <strong>
                  Customer:
                </strong>
                <span>
                  {order.customerName}
                </span>
              </div>

              <div className={styles.row}>
                <span>Email:</span>
                <span>{order.email}</span>
              </div>
               
               <div className={styles.row}>
                <span>
                    Expected Delivery:
                </span>

                <span>
                    {new Date(
                    order.expectedDeliveryDate
                    ).toLocaleDateString()}
                </span>
               </div>

              <div>
                <strong>
                  Payment:
                </strong>
                <span>
                  {order.paymentMethod}
                </span>
              </div>

              <div>
                <strong>
                  Delivery:
                </strong>
                <span>
                  {order.deliveryMethod}
                </span>
              </div>

              <div>
                <strong>Status:</strong>
                <span>
                  {order.status}
                </span>
              </div>

              <div>
                <strong>Total:</strong>
                <span>
                  Rs{" "}
                  {order.total.toLocaleString()}
                </span>
              </div>
            </div>
          )}

          <div className={styles.actions}>
            <Link
              href={`/track-order?order=${order?.orderNumber}`}
              className={
                styles.primaryBtn
              }
            >
              Track Order
            </Link>

            <Link
              href="/"
              className={
                styles.secondaryBtn
              }
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { getOrderByNumber } from "@/lib/api";

import styles from "./page.module.css";

const statuses = [
  "Pending",
  "Confirmed",
  "Packed",
  "Shipped",
  "Delivered",
];

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] =
    useState("");

  const [order, setOrder] =
    useState(null);

  const [error, setError] =
    useState("");

  const handleSearch = async () => {
    try {
      setError("");

      const data =
        await getOrderByNumber(
          orderNumber
        );

      setOrder(data);
    } catch {
      setOrder(null);
      setError(
        "Order not found"
      );
    }
  };

  return (
    <>
      <Navbar />

      <main className={styles.page}>
        <div className={styles.card}>
          <h1>Track Order</h1>

          <div
            className={styles.search}
          >
            <input
              type="text"
              placeholder="Enter Order Number"
              value={orderNumber}
              onChange={(e) =>
                setOrderNumber(
                  e.target.value
                )
              }
            />

            <button
              onClick={handleSearch}
            >
              Track
            </button>
          </div>

          {error && (
            <p className={styles.error}>
              {error}
            </p>
          )}

          {order && (
            <>
              <div
                className={
                  styles.info
                }
              >
                <p>
                  <strong>
                    Order:
                  </strong>{" "}
                  {
                    order.orderNumber
                  }
                </p>

                <p>
                  <strong>
                    Customer:
                  </strong>{" "}
                  {
                    order.customerName
                  }
                </p>

                <p>
                  <strong>
                    Total:
                  </strong>{" "}
                  Rs{" "}
                  {order.total.toLocaleString()}
                </p>

                <p>
                  <strong>
                    Status:
                  </strong>{" "}
                  {order.status}
                </p>
              </div>

              <div
                className={
                  styles.timeline
                }
              >
                {statuses.map(
                  (
                    status,
                    index
                  ) => {
                    const active =
                      statuses.indexOf(
                        order.status
                      ) >= index;

                    return (
                      <div
                        key={status}
                        className={`${styles.step} ${
                          active
                            ? styles.active
                            : ""
                        }`}
                      >
                        {status}
                      </div>
                    );
                  }
                )}
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
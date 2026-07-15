"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  getOrders,
  updateOrder,
  deleteOrder,
} from "@/lib/api";

import styles from "./page.module.css";

export default function AdminOrdersPage() {
  const router = useRouter();

  const [orders, setOrders] =
    useState([]);

  const loadOrders =
    async () => {
      try {
        const data =
          await getOrders();

        setOrders(data);
      } catch (error) {
        console.error(error);
      }
    };

  useEffect(() => {
    const token =
      localStorage.getItem(
        "admin-token"
      );

    if (!token) {
      router.push(
        "/admin/login"
      );
      return;
    }

    loadOrders();
  }, []);

  const changeStatus =
    async (
      id,
      status
    ) => {
      try {
        await updateOrder(
          id,
          status
        );

        loadOrders();
      } catch (error) {
        console.error(error);
      }
    };

  const removeOrder =
    async (id) => {
      const confirmed =
        confirm(
          "Delete this order permanently?"
        );

      if (!confirmed) return;

      try {
        await deleteOrder(id);

        loadOrders();
      } catch (error) {
        console.error(error);
      }
    };

  const logout = () => {
    localStorage.removeItem(
      "admin-token"
    );

    localStorage.removeItem(
      "admin-user"
    );

    router.push(
      "/admin/login"
    );
  };

  return (
    <main className={styles.page}>
      <div
        className={styles.topBar}
      >
        <h1>
          Admin Orders (
          {orders.length})
        </h1>

        <button
          className={
            styles.logoutBtn
          }
          onClick={logout}
        >
          Logout
        </button>
      </div>

      {orders.length ===
        0 && (
        <div
          className={
            styles.empty
          }
        >
          No orders found.
        </div>
      )}

      {orders.map(
        (order) => (
          <div
            key={order._id}
            className={
              styles.card
            }
          >
            <div
              className={
                styles.header
              }
            >
              <h2>
                {
                  order.orderNumber
                }
              </h2>

              <span
                className={
                  styles[
                    order.status
                  ]
                }
              >
                {
                  order.status
                }
              </span>
            </div>

            <div
              className={
                styles.info
              }
            >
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
                  Phone:
                </strong>{" "}
                {order.phone}
              </p>

              <p>
                <strong>
                  City:
                </strong>{" "}
                {order.city}
              </p>

              <p>
                <strong>
                  Address:
                </strong>{" "}
                {
                  order.address
                }
              </p>

              <p>
                <strong>
                  Payment:
                </strong>{" "}
                {
                  order.paymentMethod
                }
              </p>

              <p>
                <strong>
                  Transaction ID:
                </strong>{" "}
                {order.transactionId ||
                  "N/A"}
              </p>

              <p>
                <strong>
                  Delivery:
                </strong>{" "}
                {
                  order.deliveryMethod
                }
              </p>

              <p>
                <strong>
                  Total:
                </strong>{" "}
                Rs{" "}
                {order.total?.toLocaleString()}
              </p>

              <p>
                <strong>
                  Date:
                </strong>{" "}
                {new Date(
                  order.createdAt
                ).toLocaleString()}
              </p>
            </div>

            <div
              className={
                styles.products
              }
            >
              <h3>
                Ordered Products
              </h3>

              {order.products?.map(
                (
                  product,
                  index
                ) => (
                  <div
                    key={index}
                    className={
                      styles.product
                    }
                  >
                    <span>
                      {
                        product.name
                      }
                    </span>

                    <span>
                      Qty:{" "}
                      {
                        product.quantity
                      }
                    </span>
                  </div>
                )
              )}
            </div>

            <div
              className={
                styles.actions
              }
            >
              <button
                onClick={() =>
                  changeStatus(
                    order._id,
                    "Confirmed"
                  )
                }
              >
                Confirm
              </button>

              <button
                onClick={() =>
                  changeStatus(
                    order._id,
                    "Packed"
                  )
                }
              >
                Packed
              </button>

              <button
                onClick={() =>
                  changeStatus(
                    order._id,
                    "Shipped"
                  )
                }
              >
                Shipped
              </button>

              <button
                onClick={() =>
                  changeStatus(
                    order._id,
                    "Delivered"
                  )
                }
              >
                Delivered
              </button>

              <button
                onClick={() =>
                  changeStatus(
                    order._id,
                    "Cancelled"
                  )
                }
              >
                Cancel
              </button>

              <button
                onClick={() =>
                  removeOrder(
                    order._id
                  )
                }
              >
                Delete
              </button>
            </div>
          </div>
        )
      )}
    </main>
  );
}
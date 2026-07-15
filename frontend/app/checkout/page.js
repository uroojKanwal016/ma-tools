"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { useCart } from "@/app/context/CartContext";
import { createOrder } from "@/lib/api";

import styles from "./page.module.css";

export default function CheckoutPage() {
  const router = useRouter();

  const { cartItems, clearCart } =
    useCart();

  const [customer, setCustomer] =
  useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    address: "",
  });

  const [paymentMethod, setPaymentMethod] =
    useState("cash");

  const [transactionId, setTransactionId] =
  useState("");

  const [deliveryMethod, setDeliveryMethod] =
    useState("delivery");

  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const deliveryCharges =
    deliveryMethod === "pickup"
      ? 0
      : 350;

  const total =
    subtotal + deliveryCharges;

    const expectedDelivery =
  new Date();

  expectedDelivery.setDate(
    expectedDelivery.getDate() + 5
  );

  const handlePlaceOrder =
    async () => {
            if (
        paymentMethod !== "cash" &&
        !transactionId
      ) {
        alert(
          "Please enter Transaction ID"
        );

        return;
      }
      try {
        if (cartItems.length === 0) {
          alert(
            "Your cart is empty."
          );
          return;
        }

        if (
          !customer.name.trim() ||
          !customer.phone.trim() ||
          !customer.city.trim() ||
          !customer.address.trim()
        ) {
          alert(
            "Please fill all required fields."
          );
          return;
        }

        const phoneRegex =
          /^03\d{9}$/;

        if (
          !phoneRegex.test(
            customer.phone
          )
        ) {
          alert(
            "Please enter a valid Pakistani mobile number."
          );
          return;
        }

       const orderData = {
          customerName:
            customer.name,

          phone:
            customer.phone,

          city:
            customer.city,

          address:
            customer.address,

          email: customer.email,

          expectedDeliveryDate:
            expectedDelivery,

          paymentMethod,

          transactionId,

          deliveryMethod,

          subtotal,

          deliveryCharges,

          total,

          products:
            cartItems.map(
              (item) => ({
                productId:
                  item._id,

                name:
                  item.name,

                price:
                  item.price,

                quantity:
                  item.quantity,

                image:
                  item.image,
              })
            ),
        };

        const order =
          await createOrder(
            orderData
          );

        localStorage.setItem(
          "lastOrder",
          JSON.stringify(order)
        );

        clearCart();

        router.push(
          "/order-success"
        );
      } catch (error) {
        console.error(error);

        alert(
          "Failed to place order."
        );
      }
    };

  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />

        <main
          className={styles.page}
        >
          <div
            className={
              styles.emptyCart
            }
          >
            <h1>
              Your Cart Is Empty
            </h1>

            <p>
              Add products before
              proceeding to
              checkout.
            </p>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className={styles.page}>
        <div className={styles.container}>
          <h1>Checkout</h1>

          <div className={styles.grid}>
            <div className={styles.left}>
              <div
                className={
                  styles.card
                }
              >
                <h2>
                  Customer
                  Information
                </h2>

                <input
                  placeholder="Full Name"
                  value={
                    customer.name
                  }
                  onChange={(e) =>
                    setCustomer({
                      ...customer,
                      name:
                        e.target
                          .value,
                    })
                  }
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  value={customer.email}
                  onChange={(e) =>
                    setCustomer({
                      ...customer,
                      email: e.target.value,
                    })
                  }
                />

                <input
                  placeholder="03XXXXXXXXX"
                  value={
                    customer.phone
                  }
                  onChange={(e) =>
                    setCustomer({
                      ...customer,
                      phone:
                        e.target
                          .value,
                    })
                  }
                />

                <input
                  placeholder="City"
                  value={
                    customer.city
                  }
                  onChange={(e) =>
                    setCustomer({
                      ...customer,
                      city:
                        e.target
                          .value,
                    })
                  }
                />

                <textarea
                  placeholder="Complete Address"
                  value={
                    customer.address
                  }
                  onChange={(e) =>
                    setCustomer({
                      ...customer,
                      address:
                        e.target
                          .value,
                    })
                  }
                />
              </div>

              <div
                className={
                  styles.card
                }
              >
                  <h2>Delivery Method</h2>

                  <label className={styles.radioOption}>
                    <input
                      type="radio"
                      checked={deliveryMethod === "delivery"}
                      onChange={() =>
                        setDeliveryMethod("delivery")
                      }
                    />
                    <span>Courier Delivery</span>
                  </label>

                  <label className={styles.radioOption}>
                    <input
                      type="radio"
                      checked={deliveryMethod === "pickup"}
                      onChange={() =>
                        setDeliveryMethod("pickup")
                      }
                    />
                    <span>Store Pickup</span>
                  </label>
                </div>
               <div className={styles.card}>

                  <div className={styles.card}>
                    <h2>Payment Method</h2>

                    <label className={styles.radioOption}>
                      <input
                        type="radio"
                        checked={paymentMethod === "cash"}
                        onChange={() =>
                          setPaymentMethod("cash")
                        }
                      />
                      <span>Cash on Delivery</span>
                    </label>

                    <label className={styles.radioOption}>
                      <input
                        type="radio"
                        checked={paymentMethod === "easypaisa"}
                        onChange={() =>
                          setPaymentMethod("easypaisa")
                        }
                      />
                      <span>EasyPaisa</span>
                    </label>

                    <label className={styles.radioOption}>
                      <input
                        type="radio"
                        checked={paymentMethod === "jazzcash"}
                        onChange={() =>
                          setPaymentMethod("jazzcash")
                        }
                      />
                      <span>JazzCash</span>
                    </label>

                    <label className={styles.radioOption}>
                      <input
                        type="radio"
                        checked={paymentMethod === "bank"}
                        onChange={() =>
                          setPaymentMethod("bank")
                        }
                      />
                      <span>Bank Transfer</span>
                    </label>

                    {paymentMethod === "easypaisa" && (
                      <div className={styles.paymentInfo}>
                        <h3>EasyPaisa Details</h3>

                        <p>
                          Account Title: Sheraz Ahmad
                        </p>

                        <p>
                          Number: 03404898788
                        </p>

                        <p>
                          After payment, place your order
                          and keep the transaction ID safe.
                        </p>
                      </div>
                    )}

                    {paymentMethod === "jazzcash" && (
                      <div className={styles.paymentInfo}>
                        <h3>JazzCash Details</h3>

                        <p>
                          Account Title: Sheraz Ahmad
                        </p>

                        <p>
                          Number: 03434432698
                        </p>

                        <p>
                          After payment, place your order
                          and keep the transaction ID safe.
                        </p>
                      </div>
                    )}

                    {paymentMethod === "bank" && (
                      <div className={styles.paymentInfo}>
                        <h3>Bank Transfer Details</h3>

                        <p>Bank: UBL</p>

                        <p>
                          Account Title: Sheraz Ahmad
                        </p>

                        <p>
                          IBAN:
                          PK34UNIL0109000363930888
                        </p>

                        <p>
                          Transfer the amount and place
                          your order.
                        </p>
                      </div>
                    )}

                    {paymentMethod !== "cash" && (
                      <input
                        type="text"
                        placeholder="Transaction ID"
                        value={transactionId}
                        onChange={(e) =>
                          setTransactionId(
                            e.target.value
                          )
                        }
                      />
                    )}
                  </div>
               </div>

            <div
              className={
                styles.right
              }
            >
              <div
                className={
                  styles.summary
                }
              >
                <h2>
                  Order Summary
                </h2>

                <div
                  className={
                    styles.item
                  }
                >
                  <span>
                    Subtotal
                  </span>

                  <span>
                    Rs{" "}
                    {subtotal.toLocaleString()}
                  </span>
                </div>

                <div
                  className={
                    styles.item
                  }
                >
                  <span>
                    Delivery
                  </span>

                  <span>
                    Rs{" "}
                    {deliveryCharges.toLocaleString()}
                  </span>
                </div>

                <hr />

                <div
                  className={
                    styles.total
                  }
                >
                  Total: Rs{" "}
                  {total.toLocaleString()}
                </div>

                <button
                  onClick={
                    handlePlaceOrder
                  }
                  className={
                    styles.placeOrder
                  }
                >
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      </main>

      <Footer />
    </>
  );
}
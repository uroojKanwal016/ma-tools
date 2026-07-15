"use client";

import { useCart } from "@/app/context/CartContext";

export default function CheckoutButton() {
  const { cartItems } = useCart();

  const handleCheckout = () => {
    let message =
      "🛒 MA Tools Order\n\n";

    let total = 0;

    cartItems.forEach((item) => {
      const subtotal =
        item.price * item.quantity;

      total += subtotal;

      message +=
        `${item.name} × ${item.quantity}\n` +
        `Rs ${subtotal.toLocaleString()}\n\n`;
    });

    message +=
      `Total: Rs ${total.toLocaleString()}`;

    window.open(
      `https://wa.me/923434432698?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  return (
    <button
      onClick={handleCheckout}
      style={{
        background: "#25D366",
        color: "white",
        border: "none",
        padding: "14px 22px",
        borderRadius: "12px",
        cursor: "pointer",
        fontWeight: "700",
      }}
    >
      Checkout on WhatsApp
    </button>
  );
}
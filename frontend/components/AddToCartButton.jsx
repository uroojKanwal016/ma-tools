"use client";

import { useCart } from "@/app/context/CartContext";

export default function AddToCartButton({
  product,
}) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      style={{
        padding: "12px 16px",
        borderRadius: "14px",
        border: "none",
        cursor: "pointer",
        background: "#06b6d4",
        color: "white",
        fontWeight: "700",
      }}
    >
      Add To Cart
    </button>
  );
}
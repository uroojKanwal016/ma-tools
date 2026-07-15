"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

export default function CartButton() {
  const { cartCount } = useCart();

  return (
    <Link
      href="/cart"
      style={{
        padding: "10px 16px",
        borderRadius: "999px",
        border:
          "1px solid rgba(255,255,255,.15)",
        color: "inherit",
        textDecoration: "none",
        fontWeight: "600",
      }}
    >
      Cart ({cartCount})
    </Link>
  );
}
"use client";

import { ThemeProvider } from "@/app/context/ThemeContext";
import { CartProvider } from "@/app/context/CartContext";

export default function Providers({
  children,
}) {
  return (
    <ThemeProvider>
      <CartProvider>
        {children}
      </CartProvider>
    </ThemeProvider>
  );
}
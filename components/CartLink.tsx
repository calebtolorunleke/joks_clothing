"use client";

import Link from "next/link";
import { useCart } from "@/components/CartContext";

type CartLinkProps = {
  tone?: "light" | "dark";
};

export default function CartLink({ tone = "dark" }: CartLinkProps) {
  const { cartCount, hydrated } = useCart();

  const count = hydrated ? cartCount : 0;

  const textColor =
    tone === "light" ? "text-white" : "text-[#242321]";

  return (
    <Link
      href="/bag"
      aria-label={`Shopping bag with ${count} items`}
      className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] transition-opacity hover:opacity-60 ${textColor}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 8a3 3 0 0 1 6 0" />
      </svg>

      <span>Bag ({count})</span>
    </Link>
  );
}

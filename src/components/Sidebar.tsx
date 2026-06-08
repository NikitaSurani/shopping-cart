"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
  { href: "/orders", label: "Orders" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{ width: "230px", flexShrink: 0, background: "#fff", borderRight: "1px solid #EEEDFE", padding: "24px 18px" }}>
      <Link href="/dashboard" style={{ display: "block", textDecoration: "none", marginBottom: "28px" }}>
        <div style={{ fontSize: "20px", fontWeight: 700, color: "#26215C" }}>ShopERP</div>
        <div style={{ fontSize: "12px", color: "#888780", marginTop: "3px" }}>Mock cart app</div>
      </Link>

      <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {links.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);

          return (
            <Link
              key={link.href}
              href={link.href}
              style={{
                textDecoration: "none",
                padding: "11px 13px",
                borderRadius: "8px",
                color: active ? "#fff" : "#534AB7",
                background: active ? "#7F77DD" : "transparent",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Icon } from "./icons";

const items = [
  { href: "/admin/dashboard/", label: "Dashboard", icon: Icon.dashboard },
  { href: "/admin/leads/", label: "Smart inbox", icon: Icon.inbox },
  { href: "/admin/inquiries/", label: "Bookings", icon: Icon.bookings, match: "/admin/inquiries" },
  { href: "/admin/inquiries/?view=board", label: "Board", icon: Icon.board, board: true },
  { href: "/admin/money/", label: "Money", icon: Icon.money },
  { href: "/admin/quotations/", label: "Quotations", icon: Icon.quote },
  { href: "/admin/receipts/", label: "Receipts", icon: Icon.receipt },
  { href: "/admin/customers/", label: "Customers", icon: Icon.users },
  { href: "/admin/drivers/", label: "Drivers", icon: Icon.car },
  { href: "/admin/partners/", label: "Partners", icon: Icon.truck },
  { href: "/admin/settings/", label: "Settings", icon: Icon.settings },
] as const;

function Links() {
  const path = usePathname();
  const sp = useSearchParams();
  const board = sp.get("view") === "board";
  return (
    <>
      {items.map((it) => {
        const base = ("match" in it && it.match) || it.href.split("?")[0].replace(/\/$/, "");
        const inSection = path.replace(/\/$/, "").startsWith(base);
        const active = "board" in it && it.board ? path.startsWith("/admin/inquiries") && board : "match" in it ? inSection && !board && !path.startsWith("/admin/inquiries/new") : inSection;
        return <Link key={it.label} href={it.href} className={active ? "on" : ""} aria-current={active ? "page" : undefined}><it.icon />{it.label}</Link>;
      })}
    </>
  );
}
export function SideLinks() {
  return <Suspense fallback={null}><Links /></Suspense>;
}

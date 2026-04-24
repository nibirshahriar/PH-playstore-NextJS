"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const MyLink = ({ href, children }) => {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      className={`${pathname === href ? "text-purple-500" : "text-gray-700"}`}
    >
      {children}
    </Link>
  );
};

export default MyLink;

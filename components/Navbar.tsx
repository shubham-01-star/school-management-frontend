"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/add-school", label: "➕ Add School" },
    { href: "/schools", label: "📍 List Schools" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 flex items-center justify-between shadow z-50">
      {/* Left Logo */}
      <div className="flex items-center space-x-2">
        <span className="text-2xl">🏫</span>
        <Link href="/" className="text-lg md:text-xl font-bold hover:no-underline">
          School Management
        </Link>
      </div>

      {/* Right User Info */}
      <div className="flex items-center space-x-2">
        <div>
              {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`px-3 py-2 rounded transition ${
              pathname === link.href
                ? "bg-white text-blue-600 font-semibold"
                : "hover:bg-blue-500"
            }`}
          >
            {link.label}
          </Link>
        ))}
        </div>
        
        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-blue-600 font-bold">
          U
        </div>
        <span className="text-sm">Welcome, User</span>
      </div>
    </header>
  );
}

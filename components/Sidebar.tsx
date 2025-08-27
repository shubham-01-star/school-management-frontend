"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/add-school", label: "➕ Add School" },
    { href: "/schools", label: "📍 List Schools" },
  ];

  return (
    <aside  className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-60 bg-gray-100 p-4 border-r overflow-y-auto">
      <ul className="space-y-3 text-gray-700">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`block p-2 rounded ${
                pathname === link.href
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}


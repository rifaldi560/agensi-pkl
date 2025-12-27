'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, FileText, Ban, Ship, History } from "lucide-react";

const menuItems = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Data Pelaut", href: "/pelaut", icon: Users },
  { name: "Dokumen", href: "/dokumen", icon: FileText },
  { name: "Blacklist", href: "/blacklist", icon: Ban },
  { name: "Lowongan Kapal", href: "/lowongan", icon: Ship },
  { name: "Riwayat", href: "/riwayat", icon: History },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="bg-slate-950 text-white w-64 min-h-screen p-4">
      <h1 className="text-xl font-bold mb-8">Agency Pelaut</h1>
      <nav>
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center space-x-3 p-3 rounded transition ${
                    isActive
                      ? "bg-slate-700 text-white"
                      : "hover:bg-slate-800 text-gray-300"
                  }`}
                >
                  <item.icon size={20} />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
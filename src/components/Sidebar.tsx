'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Warehouse,
  Truck,
  Barcode,
  Cog,
  Combine,
  Users,
} from 'lucide-react';

const links = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/sales', label: 'Sales', icon: ShoppingCart },
  { href: '/purchases', label: 'Purchases', icon: Package },
  { href: '/warehouse', label: 'Warehouse', icon: Warehouse },
  { href: '/fulfillment', label: 'Fulfillment', icon: Truck },
  { href: '/barcode', label: 'Barcode', icon: Barcode },
  { href: '/automation', label: 'Automation', icon: Cog },
  { href: '/integrations', label: 'Integrations', icon: Combine },
  { href: '/customization', label: 'Customization', icon: Users },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-secondary h-screen p-4 flex flex-col shadow-lg">
      <div className="flex items-center justify-center mb-8">
        <Image src="/logo.png" alt="BWS Inventory Logo" width={150} height={150} />
      </div>
      <nav className="flex-1">
        <ul>
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <li key={link.href}>
                <Link href={link.href}>
                  <span
                    className={`flex items-center p-3 rounded-lg my-1 transition-all duration-300 ease-in-out transform hover:scale-105 ${pathname === link.href
                        ? 'bg-accent text-white shadow-md'
                        : 'text-light-text hover:bg-accent/50 hover:text-white'
                      }`}>
                    <Icon className="w-5 h-5 mr-3" />
                    <span className="font-medium">{link.label}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

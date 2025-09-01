
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ShoppingCart, Package, Users, Truck } from 'lucide-react';

const links = [
  { href: '/', icon: Home, label: 'Dashboard' },
  { href: '/sales', icon: ShoppingCart, label: 'Sales' },
  { href: '/purchases', icon: Truck, label: 'Purchases' },
  { href: '/products', icon: Package, label: 'Products' },
  { href: '/customers', icon: Users, label: 'Customers' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-6 text-2xl font-bold">BWS Inventory</div>
      <nav className="flex-1 px-4">
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={`flex items-center p-3 rounded-lg transition-colors ${pathname === link.href ? 'bg-gray-700' : 'hover:bg-gray-800'}`}>
                <link.icon className="w-6 h-6 mr-3" />
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

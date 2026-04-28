"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/predict-volume', label: 'Volume' },
  { href: '/predict-category', label: 'Category' },
  { href: '/clusters', label: 'Clusters' },
  { href: '/forecast', label: 'Forecast' },
  { href: '/route-optimizer', label: 'Optimizer' },
];

const navStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 100,
  height: 44,
  background: 'rgba(22,22,23,0.9)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  borderBottom: '1px solid rgba(255,255,255,0.1)',
  display: 'flex',
  alignItems: 'center',
};

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav style={navStyle}>
      <div style={{ maxWidth: 960, margin: '0 auto', width: '100%', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Logo + Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <MapPin style={{ width: 15, height: 15, color: '#f5f5f7' }} />
            <span style={{ fontSize: 14, fontWeight: 600, color: '#f5f5f7', letterSpacing: '-0.01em' }}>TrafficAI</span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  fontSize: 13,
                  fontWeight: 400,
                  color: pathname === item.href ? '#f5f5f7' : '#86868b',
                  textDecoration: 'none',
                  transition: 'color 0.15s',
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Link href="/dashboard" style={{ fontSize: 13, fontWeight: 500, color: '#f5f5f7', background: 'rgba(255,255,255,0.1)', padding: '5px 14px', borderRadius: 100, textDecoration: 'none', border: '1px solid rgba(255,255,255,0.12)' }}>
          Dashboard
        </Link>
      </div>
    </nav>
  );
}

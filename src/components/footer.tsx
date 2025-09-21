import Link from 'next/link';
import { Instagram, Mail, MapPin, TreePine, Phone } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/rooms', label: 'Rooms & Suites' },
  { href: '/amenities', label: 'Amenities' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <TreePine className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">Olive Hotel BEED</span>
            </Link>
            <p className="text-muted-foreground">
              Your serene getaway for comfort, elegance, and unparalleled hospitality.
            </p>
          </div>
          <div>
            <h3 className="font-bold font-headline mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold font-headline mb-4">Contact Us</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 mt-1 shrink-0 text-primary" />
                <span>Nagar Road, Near Ahinsa Cranes, Beed, Maharashtra 431122</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 shrink-0 text-primary" />
                <a href="tel:+911234567890" className="hover:text-primary transition-colors">
                  +91 123 456 7890
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 shrink-0 text-primary" />
                <a href="mailto:contact@olivehotelbeed.com" className="hover:text-primary transition-colors">
                  contact@olivehotelbeed.com
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold font-headline mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/olive.hotel_beed/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Olive Hotel BEED. All rights reserved.</p>
          <p>
            <Link href="/admin/login" className="hover:text-primary transition-colors">Admin Login</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import { Instagram, Mail, MapPin, TreePine, Phone, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/rooms', label: 'Rooms & Suites' },
  { href: '/amenities', label: 'Amenities' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  const whatsappNumber = "8149004200";
  const whatsappMessage = encodeURIComponent("मला याबद्दल अधिक माहिती मिळू शकेल का?");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container pt-16 pb-8 px-4">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className='lg:col-span-4'>
                <h3 className="font-bold font-headline text-2xl text-foreground mb-4">Newsletter</h3>
                <p className="text-muted-foreground mb-4">
                  Stay up to date with our latest offers and news.
                </p>
                <form className="flex w-full max-w-sm items-center space-x-2">
                    <Input type="email" placeholder="Email" className='bg-background'/>
                    <Button type="submit" className='rounded-full'>Subscribe</Button>
                </form>
            </div>
            <div className='lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8'>
                <div>
                    <h3 className="font-bold font-headline text-xl mb-4 text-foreground">Quick Links</h3>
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
                    <h3 className="font-bold font-headline text-xl mb-4 text-foreground">Contact Us</h3>
                    <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start">
                        <MapPin className="w-5 h-5 mr-3 mt-1 shrink-0 text-primary" />
                        <span>Nagar Road, Near Ahinsa Cranes, Beed, Maharashtra 431122</span>
                    </li>
                    <li className="flex items-center">
                        <Phone className="w-5 h-5 mr-3 shrink-0 text-primary" />
                        <a href="tel:+918149004200" className="hover:text-primary transition-colors">
                          +91 8149004200
                        </a>
                    </li>
                    <li className="flex items-center">
                        <MessageSquare className="w-5 h-5 mr-3 shrink-0 text-primary" />
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                          WhatsApp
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
                    <h3 className="font-bold font-headline text-xl mb-4 text-foreground">Follow Us</h3>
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
                <div className='hidden md:block'>
                   <Link href="/" className="flex items-center space-x-2 mb-4">
                        <TreePine className="h-8 w-8 text-primary" />
                        <span className="text-xl font-bold font-headline">Olive Hotel BEED</span>
                    </Link>
                </div>
            </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Olive Hotel BEED. All rights reserved.</p>
          <p>
            <Link href="/admin/login" className="hover:text-primary transition-colors">Admin Login</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'wouter';
import { MapPin, Phone, Mail } from 'lucide-react';
import { SiInstagram, SiFacebook } from 'react-icons/si';

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-serif text-xl font-bold text-primary mb-4">
              Nonna Maria's Kitchen
            </h3>
            <p className="text-muted-foreground mb-4">
              Authentic Italian foods handcrafted in Brooklyn for 15 years
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-elevate active-elevate-2 rounded-md p-2"
                aria-label="Instagram"
                data-testid="link-instagram"
              >
                <SiInstagram className="h-6 w-6" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-elevate active-elevate-2 rounded-md p-2"
                aria-label="Facebook"
                data-testid="link-facebook"
              >
                <SiFacebook className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/products?category=Sauces" className="text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 rounded-md inline-block" data-testid="link-footer-sauces">
                  Sauces
                </Link>
              </li>
              <li>
                <Link href="/products?category=Meats" className="text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 rounded-md inline-block" data-testid="link-footer-meats">
                  Meats
                </Link>
              </li>
              <li>
                <Link href="/products?category=Pasta" className="text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 rounded-md inline-block" data-testid="link-footer-pasta">
                  Pasta
                </Link>
              </li>
              <li>
                <Link href="/products?category=Gift Boxes" className="text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 rounded-md inline-block" data-testid="link-footer-gift-boxes">
                  Gift Boxes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">About</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 rounded-md inline-block" data-testid="link-footer-our-story">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 rounded-md inline-block" data-testid="link-footer-contact">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Visit Us</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span data-testid="text-address">123 Brooklyn Avenue<br />Brooklyn, NY 11201</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+15551234567" className="hover:text-foreground hover-elevate active-elevate-2 rounded-md" data-testid="link-phone">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a href="mailto:info@nonnamarias.com" className="hover:text-foreground hover-elevate active-elevate-2 rounded-md" data-testid="link-email">
                  info@nonnamarias.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-card-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Nonna Maria's Kitchen. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

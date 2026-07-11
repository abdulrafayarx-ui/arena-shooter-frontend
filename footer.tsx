import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Share2, Heart, Star } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <Image
              src="/images/powder-kote-logo.jpg"
              alt="Powder Kote Whitsundays"
              width={120}
              height={40}
              className="h-10 w-auto mb-4"
            />
            <p className="text-sm text-muted-foreground">
              Premium fabrication & installation of aluminium, stainless steel & glass products for residential & commercial customers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-muted-foreground hover:text-primary transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/privacy-screens" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Screens
                </Link>
              </li>
              <li>
                <Link href="/services/balustrades" className="text-muted-foreground hover:text-primary transition-colors">
                  Balustrades
                </Link>
              </li>
              <li>
                <Link href="/services/glass-fencing" className="text-muted-foreground hover:text-primary transition-colors">
                  Glass Fencing
                </Link>
              </li>
              <li>
                <Link href="/services/stainless-steel-handrails" className="text-muted-foreground hover:text-primary transition-colors">
                  Stainless Steel Handrails
                </Link>
              </li>
              <li>
                <Link href="/services/pool-fencing" className="text-muted-foreground hover:text-primary transition-colors">
                  Pool Fencing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Contact</h3>
            <div className="space-y-3">
              <a href="tel:+61747912345" className="flex items-start gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                <span>+61 7 4791 2345</span>
              </a>
              <a href="mailto:info@powderkote.com.au" className="flex items-start gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                <span>info@powderkote.com.au</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                <span>Airlie Beach, Whitsundays, QLD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {currentYear} Powder Kote Whitsundays. All rights reserved.</p>
          
          {/* Social Links */}
          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Share">
              <Share2 className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Like">
              <Heart className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Reviews">
              <Star className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

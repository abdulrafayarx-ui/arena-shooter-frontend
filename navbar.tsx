'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  const services = [
    { name: 'Privacy Screens', href: '/services/privacy-screens' },
    { name: 'Balustrades', href: '/services/balustrades' },
    { name: 'Glass Fencing', href: '/services/glass-fencing' },
    { name: 'Stainless Steel Handrails', href: '/services/stainless-steel-handrails' },
    { name: 'Powder Coated Handrails', href: '/services/powder-coated-handrails' },
    { name: 'Pool Fencing', href: '/services/pool-fencing' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-black shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/images/powder-kote-logo.jpg"
              alt="Powder Kote Whitsundays"
              width={120}
              height={40}
              className="h-10 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-white font-medium hover:text-accent transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-white font-medium hover:text-accent transition-colors">
              About
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 text-white font-medium hover:text-accent transition-colors">
                Services
                <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute left-0 mt-0 w-56 bg-gray-900 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {services.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="block px-4 py-3 text-sm text-white hover:bg-gray-800 hover:text-accent transition-colors first:rounded-t-lg last:rounded-b-lg"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/projects" className="text-white font-medium hover:text-accent transition-colors">
              Projects
            </Link>
            <Link href="/contact" className="text-white font-medium hover:text-accent transition-colors">
              Contact
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              asChild
              className="bg-primary hover:bg-secondary text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              <Link href="#quote-form">Get a Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-800">
            <Link
              href="/"
              className="block px-4 py-2 text-white hover:text-accent"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-white hover:text-accent"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>

            {/* Mobile Services Dropdown */}
            <button
              className="w-full text-left px-4 py-2 text-white hover:text-accent flex items-center justify-between"
              onClick={() => setIsServicesOpen(!isServicesOpen)}
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {isServicesOpen && (
              <div className="bg-gray-900">
                {services.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="block px-8 py-2 text-sm text-white hover:text-accent"
                    onClick={() => {
                      setIsOpen(false)
                      setIsServicesOpen(false)
                    }}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            )}

            <Link
              href="/projects"
              className="block px-4 py-2 text-white hover:text-accent"
              onClick={() => setIsOpen(false)}
            >
              Projects
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-2 text-white hover:text-accent"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <div className="px-4 pt-2">
              <Button
                asChild
                className="w-full bg-primary hover:bg-secondary text-white font-semibold"
              >
                <Link href="#quote-form" onClick={() => setIsOpen(false)}>
                  Get a Quote
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

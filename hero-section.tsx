'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/balustrade-hero.jpg"
        alt="Premium glass balustrades and railings in tropical setting"
        fill
        className="object-cover"
        priority
        quality={90}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight text-balance">
              Premium Aluminium, Stainless Steel & Glass Fabrication
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-white/90 mb-8 text-balance">
              <span className="font-semibold">Design • Fabrication • Installation</span>
              <br />
              Serving the Whitsundays to Townsville
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-secondary text-white font-bold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all"
              >
                <Link href="#quote-form" className="flex items-center gap-2">
                  Request a Free Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/20 hover:bg-white/30 text-white border-white/40 font-bold px-8 py-3 rounded-lg"
              >
                <Link href="/projects">View Our Projects</Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-col sm:flex-row gap-8">
              <div>
                <p className="text-2xl font-bold text-white">20+</p>
                <p className="text-white/80">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">1000+</p>
                <p className="text-white/80">Projects Completed</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">100%</p>
                <p className="text-white/80">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="text-white/60 text-center">
          <p className="text-sm">Scroll to explore</p>
          <svg className="w-5 h-5 mx-auto mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}

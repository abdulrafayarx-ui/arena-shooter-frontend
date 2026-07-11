import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CTABanner() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
          Ready to Transform Your Property?
        </h2>

        <p className="text-lg text-white/90 mb-8 text-balance max-w-2xl mx-auto">
          Our expert team is ready to discuss your fabrication and installation project. Get started with a free consultation today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="#quote-form"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-background hover:text-white shadow-lg hover:shadow-xl transition-all"
          >
            Request a Free Quote
            <ArrowRight className="w-5 h-5" />
          </Link>

          <a
            href="tel:+61747912345"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/20 hover:bg-white/30 text-white font-bold rounded-lg border border-white/40 transition-all"
          >
            Call Us Now
          </a>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row gap-8 justify-center text-sm">
          <div>
            <p className="font-bold">📍 Serving</p>
            <p>Whitsundays to Townsville</p>
          </div>
          <div>
            <p className="font-bold">⏰ Response Time</p>
            <p>Within 24 Hours</p>
          </div>
          <div>
            <p className="font-bold">✓ Warranty</p>
            <p>Guaranteed Quality</p>
          </div>
        </div>
      </div>
    </section>
  )
}

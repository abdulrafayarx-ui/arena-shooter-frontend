import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import FloatingQuoteButton from '@/components/floating-quote-button'

interface ServicePageTemplateProps {
  title: string
  subtitle: string
  description: string
  heroImage: string
  features: { title: string; description: string }[]
  gallery: { image: string; alt: string }[]
  faqs: { question: string; answer: string }[]
}

export default function ServicePageTemplate({
  title,
  subtitle,
  description,
  heroImage,
  features,
  gallery,
  faqs
}: ServicePageTemplateProps) {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative h-96 md:h-[500px] overflow-hidden">
          <Image
            src={heroImage}
            alt={title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8">
              <p className="text-primary/80 font-semibold mb-2">{subtitle}</p>
              <h1 className="text-4xl md:text-5xl font-bold text-white text-balance">{title}</h1>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold text-foreground mb-4">Overview</h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-balance mb-8">{description}</p>
              <Link
                href="#quote-form"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-secondary text-white font-semibold rounded-lg transition-all"
              >
                Get a Free Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">Benefits & Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="p-8 bg-white rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all">
                  <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {gallery.map((item, idx) => (
                <div key={idx} className="relative h-64 md:h-80 rounded-xl overflow-hidden group">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center text-balance">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group p-6 bg-white rounded-xl border border-border hover:border-primary transition-all cursor-pointer"
                >
                  <summary className="font-bold text-foreground flex items-center justify-between">
                    {faq.question}
                    <span className="ml-2 group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-white/90 mb-8 text-balance">
              Let us help you create the perfect {title.toLowerCase()} for your property.
            </p>
            <a
              href="#quote-form"
              className="inline-block px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-background hover:text-white shadow-lg transition-all"
            >
              Request a Free Quote
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingQuoteButton />
    </>
  )
}

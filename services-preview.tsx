import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    id: 'privacy-screens',
    title: 'Privacy Screens',
    description: 'Powder coated aluminium privacy screens with laser cut options for modern aesthetics.',
    icon: '🔒',
    href: '/services/privacy-screens'
  },
  {
    id: 'balustrades',
    title: 'Balustrades',
    description: 'Glass, aluminium, and stainless steel balustrades for indoor and outdoor spaces.',
    icon: '🏢',
    href: '/services/balustrades'
  },
  {
    id: 'glass-fencing',
    title: 'Glass Fencing',
    description: 'Frameless and semi-frameless glass fencing for seamless property views.',
    icon: '🪟',
    href: '/services/glass-fencing'
  },
  {
    id: 'stainless-steel-handrails',
    title: 'Stainless Steel Handrails',
    description: 'Durable stainless steel handrails for indoor, outdoor, commercial and residential.',
    icon: '🔧',
    href: '/services/stainless-steel-handrails'
  },
  {
    id: 'powder-coated-handrails',
    title: 'Powder Coated Handrails',
    description: 'Modern, low-maintenance powder coated aluminium handrails in custom colours.',
    icon: '🎨',
    href: '/services/powder-coated-handrails'
  },
  {
    id: 'pool-fencing',
    title: 'Pool Fencing',
    description: 'Compliant safety solutions in glass, aluminium, or stainless steel.',
    icon: '🏊',
    href: '/services/pool-fencing'
  }
]

export default function ServicesPreview() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Comprehensive fabrication and installation solutions for every project requirement.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="group p-6 bg-gradient-to-br from-white to-background border border-border rounded-xl hover:border-primary hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              {/* Icon */}
              <div className="text-4xl mb-4">{service.icon}</div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Link Arrow */}
              <div className="flex items-center text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-all">
                Learn more
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-3 bg-secondary hover:bg-primary text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

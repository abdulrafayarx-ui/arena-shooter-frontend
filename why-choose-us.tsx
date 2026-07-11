import { Heart, Wrench, Award, Users, Zap, Shield } from 'lucide-react'

const features = [
  {
    icon: Heart,
    title: 'Family Owned Business',
    description: 'Over 20 years of experience providing premium fabrication services to the Whitsundays region.'
  },
  {
    icon: Wrench,
    title: 'Custom Made Solutions',
    description: 'Tailored designs specific to your property needs. We listen and create exactly what you envision.'
  },
  {
    icon: Award,
    title: 'Quality Materials',
    description: 'Premium aluminium, stainless steel, and glass. Only the best materials for lasting durability.'
  },
  {
    icon: Users,
    title: 'Professional Installation',
    description: 'Expert installation teams ensuring perfect fit, finish, and safety compliance every time.'
  },
  {
    icon: Zap,
    title: 'Residential & Commercial',
    description: 'Serving homeowners, builders, developers, architects, and property managers with equal dedication.'
  },
  {
    icon: Shield,
    title: 'Experienced Team',
    description: 'Certified fabricators and installers with deep knowledge of local climate and building codes.'
  }
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Why Choose Powder Kote Whitsundays?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            We&apos;re not just a fabrication company—we&apos;re your trusted partner in transforming your property with premium quality installations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-8 bg-white rounded-xl border border-border shadow-sm hover:shadow-lg hover:border-accent transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-background rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                  <Icon className="w-6 h-6 text-primary group-hover:text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-4">
            Ready to see how we can enhance your property?
          </p>
          <button className="inline-block px-8 py-3 bg-primary hover:bg-secondary text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all">
            <a href="#quote-form">Request Your Free Consultation</a>
          </button>
        </div>
      </div>
    </section>
  )
}

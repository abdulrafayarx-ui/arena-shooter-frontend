import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Coastal Modern Balustrade',
    category: 'Balustrades',
    image: '/images/balustrade-hero.jpg',
    description: 'Custom glass and stainless steel balustrade installation with ocean views.'
  },
  {
    id: 2,
    title: 'Privacy Screen Installation',
    category: 'Privacy Screens',
    image: '/images/privacy-screens.jpg',
    description: 'Contemporary laser-cut privacy screens for residential property.'
  },
  {
    id: 3,
    title: 'Frameless Glass Fencing',
    category: 'Glass Fencing',
    image: '/images/glass-fencing.jpg',
    description: 'Seamless glass fencing maintaining unobstructed property views.'
  },
  {
    id: 4,
    title: 'Waterfront Deck Railings',
    category: 'Stainless Steel Handrails',
    image: '/images/coastal-railing.jpg',
    description: 'Marine-grade stainless steel railings for coastal properties.'
  }
]

export default function RecentProjects() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 text-balance">
              Recent Projects
            </h2>
            <p className="text-muted-foreground text-balance">
              Showcasing our latest premium installations across the region.
            </p>
          </div>
          <Link
            href="/projects"
            className="hidden md:flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            View all projects
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {projects.map((project) => (
            <Link
              key={project.id}
              href="/projects"
              className="group overflow-hidden rounded-xl border border-border hover:border-primary transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-64 md:h-72 overflow-hidden bg-muted">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all flex items-end p-6">
                  <div className="text-white">
                    <p className="text-sm font-semibold text-accent mb-1">{project.category}</p>
                    <h3 className="text-xl font-bold text-balance">{project.title}</h3>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile View All Link */}
        <div className="md:hidden text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-2 bg-primary hover:bg-secondary text-white font-semibold rounded-lg transition-all"
          >
            View all projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

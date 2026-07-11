'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    location: 'Airlie Beach',
    rating: 5,
    text: 'Powder Kote transformed our home with beautiful glass balustrades. The team was professional, punctual, and the quality is outstanding. Highly recommend!'
  },
  {
    id: 2,
    name: 'James Thompson',
    location: 'Cannonvale',
    rating: 5,
    text: 'We hired them for a commercial pool fencing project. Their attention to safety compliance and quality was impeccable. Best decision we made.'
  },
  {
    id: 3,
    name: 'Emma Roberts',
    location: 'Bowen',
    rating: 5,
    text: 'The privacy screens look amazing! Custom design work was exactly what we needed. Would definitely use them again for our next project.'
  },
  {
    id: 4,
    name: 'Michael Chen',
    location: 'Townsville',
    rating: 5,
    text: 'Professional team, competitive pricing, and excellent customer service. They travelled all the way to Townsville for our installation. Fantastic experience.'
  }
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((current + 1) % testimonials.length)
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length)

  const testimonial = testimonials[current]

  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-primary/5 to-secondary/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground text-balance">
            Trusted by homeowners, builders, and businesses across North Queensland.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="bg-white rounded-xl border border-border shadow-lg p-8 md:p-12 mb-8">
          <div className="mb-4">
            <StarRating rating={testimonial.rating} />
          </div>

          <blockquote className="text-lg md:text-xl text-foreground mb-6 leading-relaxed text-pretty">
            &quot;{testimonial.text}&quot;
          </blockquote>

          <div className="flex items-start justify-between">
            <div>
              <p className="font-bold text-foreground">{testimonial.name}</p>
              <p className="text-sm text-muted-foreground">{testimonial.location}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="p-2 hover:bg-background rounded-lg transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-primary" />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === current ? 'bg-primary w-8' : 'bg-muted'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="p-2 hover:bg-background rounded-lg transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-primary" />
          </button>
        </div>
      </div>
    </section>
  )
}

import { Metadata } from 'next'
import ServicePageTemplate from '@/components/service-page-template'

export const metadata: Metadata = {
  title: 'Stainless Steel Handrails | Powder Kote Whitsundays',
  description: 'Marine-grade stainless steel handrails for residential and commercial properties. Durable, low-maintenance, and corrosion-resistant.',
}

export default function StainlessSteelHandrailsPage() {
  return (
    <ServicePageTemplate
      title="Stainless Steel Handrails"
      subtitle="Services"
      description="Built to last in any climate, our stainless steel handrails are perfect for residential and commercial applications. Marine-grade materials withstand coastal salt spray, UV exposure, and harsh weather. Ideal for indoor staircases, outdoor decks, commercial facilities, and waterfront properties."
      heroImage="/images/coastal-railing.jpg"
      features={[
        {
          title: 'Marine-Grade Stainless Steel',
          description: 'Superior corrosion resistance, perfect for coastal and harsh weather environments.'
        },
        {
          title: 'Indoor & Outdoor Suitable',
          description: 'Versatile enough for interior staircases, exterior decks, balconies, and commercial spaces.'
        },
        {
          title: 'Low Maintenance',
          description: 'Minimal upkeep required. Occasional cleaning with mild soap and water keeps them looking new.'
        },
        {
          title: 'Sleek Modern Design',
          description: 'Contemporary styling that complements any architectural design, from residential to commercial.'
        },
        {
          title: 'Structural Safety',
          description: 'All handrails meet load-bearing requirements and safety standards for complete peace of mind.'
        },
        {
          title: 'Custom Fabrication',
          description: 'Tailored designs and dimensions to fit your specific space and aesthetic requirements.'
        }
      ]}
      gallery={[
        { image: '/images/coastal-railing.jpg', alt: 'Stainless steel handrail on coastal deck' },
        { image: '/images/deck-railings.jpg', alt: 'Custom stainless steel railing installation' },
      ]}
      faqs={[
        {
          question: 'Why choose stainless steel over other materials?',
          answer: 'Stainless steel offers superior durability, corrosion resistance, and low maintenance compared to other materials. It\'s ideal for coastal areas and maintains its beauty for decades with minimal care.'
        },
        {
          question: 'Will it rust in a coastal environment?',
          answer: 'No. Marine-grade stainless steel is specifically designed to resist corrosion from salt spray and coastal conditions. Our 304 or 316 grade materials are engineered for maximum durability in harsh environments.'
        },
        {
          question: 'How often do I need to maintain stainless steel?',
          answer: 'Very little! Occasional wiping with a soft cloth and mild soap keeps it looking fresh. In coastal areas, rinsing with fresh water after storms helps prevent salt buildup.'
        },
        {
          question: 'Can you custom design handrails?',
          answer: 'Absolutely! We work with you to create custom designs that match your architectural style, whether modern, contemporary, or traditional.'
        },
        {
          question: 'Are stainless steel handrails expensive?',
          answer: 'While they may have a higher initial cost than some materials, their durability and minimal maintenance make them cost-effective over their 20+ year lifespan.'
        }
      ]}
    />
  )
}

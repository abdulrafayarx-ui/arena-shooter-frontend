'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface QuoteFormProps {
  onSuccess?: () => void
}

export default function QuoteForm({ onSuccess }: QuoteFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')
    setSuccess(false)

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData)

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) throw new Error('Failed to submit')

      setSuccess(true)
      ;(e.target as HTMLFormElement).reset()

      setTimeout(() => {
        onSuccess?.()
      }, 2000)
    } catch (err) {
      setError('Failed to submit. Please try again or contact us directly.')
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="text-center py-6">
        <div className="text-green-600 text-4xl mb-2">✓</div>
        <h4 className="font-bold text-foreground mb-1">Quote Request Received!</h4>
        <p className="text-sm text-muted-foreground">
          We&apos;ll contact you soon to discuss your project.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 text-sm p-3 rounded-lg">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
          Full Name *
        </label>
        <Input
          id="name"
          name="name"
          type="text"
          required
          placeholder="John Smith"
          className="w-full"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
          Email *
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          placeholder="john@example.com"
          className="w-full"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1">
          Phone *
        </label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          required
          placeholder="+61 7 4791 2345"
          className="w-full"
        />
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-medium text-foreground mb-1">
          Service Type *
        </label>
        <select
          id="service"
          name="service"
          required
          className="w-full px-3 py-2 border border-input rounded-lg text-sm bg-white"
        >
          <option value="">Select a service...</option>
          <option value="privacy-screens">Privacy Screens</option>
          <option value="balustrades">Balustrades</option>
          <option value="glass-fencing">Glass Fencing</option>
          <option value="stainless-steel-handrails">Stainless Steel Handrails</option>
          <option value="powder-coated-handrails">Powder Coated Handrails</option>
          <option value="pool-fencing">Pool Fencing</option>
        </select>
      </div>

      <div>
        <label htmlFor="location" className="block text-sm font-medium text-foreground mb-1">
          Location
        </label>
        <Input
          id="location"
          name="location"
          type="text"
          placeholder="Airlie Beach, Whitsundays"
          className="w-full"
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary hover:bg-secondary text-white font-semibold"
      >
        {isSubmitting ? 'Submitting...' : 'Get Free Quote'}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        We&apos;ll respond within 24 hours
      </p>
    </form>
  )
}

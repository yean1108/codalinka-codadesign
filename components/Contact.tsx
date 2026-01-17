'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Handle form submission here
  }

  return (
    <section id="contact" className="py-32 bg-cream relative">
      {/* Decorative elements - 使用所有颜色 */}
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-rose opacity-5 rounded-full blur-2xl" />
      <div className="absolute top-20 right-16 w-24 h-24 bg-mustard opacity-5 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="max-w-2xl mx-auto px-6 relative z-10">
        <h2 className="text-5xl md:text-6xl font-serif font-normal text-brown mb-4 text-center">
          Get In Touch
        </h2>
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="w-8 h-px bg-sage opacity-30" />
          <span className="text-sage text-xs font-light">say hello</span>
          <div className="w-8 h-px bg-sage opacity-30" />
        </div>
        <p className="text-center text-brown opacity-70 mb-16 font-light text-lg">
          Have a project in mind? Let's chat over a coffee.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-brown mb-3 font-light">
              Name
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-5 py-4 bg-white border-2 border-brown border-opacity-10 focus:outline-none focus:border-orange focus:border-opacity-40 rounded-soft transition-all font-light"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-brown mb-3 font-light">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-5 py-4 bg-white border-2 border-brown border-opacity-10 focus:outline-none focus:border-orange focus:border-opacity-40 rounded-soft transition-all font-light"
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-brown mb-3 font-light">
              Message
            </label>
            <textarea
              id="message"
              rows={6}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-5 py-4 bg-white border-2 border-brown border-opacity-10 focus:outline-none focus:border-orange focus:border-opacity-40 rounded-soft resize-none transition-all font-light"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full px-10 py-4 bg-brown text-cream hover:bg-orange transition-all duration-300 rounded-soft font-light shadow-sm hover:shadow-md"
          >
            Send Message
          </button>
        </form>

        <div className="mt-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-1 h-1 bg-mustard rounded-full opacity-50" />
            <div className="w-1 h-1 bg-rose rounded-full opacity-50" />
            <div className="w-1 h-1 bg-sage rounded-full opacity-50" />
            <div className="w-1 h-1 bg-orange rounded-full opacity-50" />
          </div>
          <p className="text-brown opacity-60 font-light">Melbourne, Australia</p>
          <p className="mt-3 font-light">
            <a href="mailto:hello@codadesign.com" className="text-orange hover:text-brown transition-colors opacity-80 hover:opacity-100">
              hello@codadesign.com
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

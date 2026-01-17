'use client'

import { useState } from 'react'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: 'Home', href: '#home', hoverColor: 'hover:text-rose' },
    { label: 'About', href: '#about', hoverColor: 'hover:text-mustard' },
    { label: 'Services', href: '#services', hoverColor: 'hover:text-sage' },
    { label: 'Work', href: '#work', hoverColor: 'hover:text-orange' },
    { label: 'Contact', href: '#contact', hoverColor: 'hover:text-brown' },
  ]

  const navUnderlines = [
    'bg-rose',
    'bg-mustard',
    'bg-sage',
    'bg-orange',
    'bg-brown',
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream bg-opacity-80 backdrop-blur-sm border-b border-brown border-opacity-5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="text-xl font-serif font-normal text-brown hover:text-orange transition-colors">
            CodaDesign
          </a>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-brown ${item.hoverColor} transition-colors text-sm font-light relative group`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 ${navUnderlines[index]} group-hover:w-full transition-all duration-300`} />
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-brown"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-6 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`block text-brown ${item.hoverColor} py-2 font-light transition-colors`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}

export default function Services() {
  const services = [
    {
      title: 'Web Design',
      description: 'Clean, responsive websites that work beautifully on all devices.',
      bgColor: 'bg-rose',
      borderColor: 'border-rose',
      textColor: 'text-rose',
      accentBg: 'bg-rose',
    },
    {
      title: 'Brand Identity',
      description: 'Simple, memorable branding that represents your business.',
      bgColor: 'bg-mustard',
      borderColor: 'border-mustard',
      textColor: 'text-mustard',
      accentBg: 'bg-mustard',
    },
    {
      title: 'UI/UX Design',
      description: 'Intuitive interfaces that your users will love.',
      bgColor: 'bg-sage',
      borderColor: 'border-sage',
      textColor: 'text-sage',
      accentBg: 'bg-sage',
    },
  ]

  return (
    <section id="services" className="py-32 bg-cream relative">
      {/* Decorative element */}
      <div className="absolute top-10 right-20 w-20 h-20 bg-orange opacity-5 rounded-full blur-xl" />
      
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-serif font-normal text-brown mb-4 text-center">
          Our Services
        </h2>
        <div className="flex items-center justify-center gap-3 mb-16">
          <div className="w-8 h-px bg-orange opacity-30" />
          <span className="text-orange text-xs font-light">what we do</span>
          <div className="w-8 h-px bg-orange opacity-30" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`${service.bgColor} bg-opacity-5 p-10 ${service.borderColor} border-2 border-opacity-20 rounded-softer hover:border-opacity-40 transition-all duration-300 hover:shadow-sm group`}
            >
              <div className={`w-12 h-12 ${service.accentBg} bg-opacity-20 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300`} />
              <h3 className="text-2xl font-serif font-normal text-brown mb-4">
                {service.title}
              </h3>
              <p className="text-brown opacity-70 leading-relaxed font-light">
                {service.description}
              </p>
              <div className={`mt-6 w-12 h-0.5 ${service.accentBg} opacity-40`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import Image from 'next/image'

export default function Portfolio() {
  const projects = [
    {
      title: 'Coastal Living',
      category: 'Brand Identity',
      description: 'Lifestyle branding for a coastal retreat.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&q=80',
      accentColor: 'rose',
      accentBg: 'bg-rose',
      accentText: 'text-rose',
    },
    {
      title: 'Urban Spaces',
      category: 'Web Design',
      description: 'Modern website for an architecture firm.',
      image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop&q=80',
      accentColor: 'mustard',
      accentBg: 'bg-mustard',
      accentText: 'text-mustard',
    },
    {
      title: 'Natural Elements',
      category: 'Print Design',
      description: 'Packaging design for organic products.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80',
      accentColor: 'sage',
      accentBg: 'bg-sage',
      accentText: 'text-sage',
    },
  ]

  return (
    <section id="work" className="py-32 bg-sage bg-opacity-10 relative">
      {/* Decorative elements - 使用多种颜色 */}
      <div className="absolute top-10 right-20 w-24 h-24 bg-mustard opacity-5 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-20 left-16 w-32 h-32 bg-orange opacity-5 rounded-full blur-2xl" />
      
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-serif font-normal text-brown mb-4 text-center">
          Our Work
        </h2>
        <div className="flex items-center justify-center gap-3 mb-16">
          <div className="w-8 h-px bg-rose opacity-30" />
          <span className="text-rose text-xs font-light">recent projects</span>
          <div className="w-8 h-px bg-rose opacity-30" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-cream overflow-hidden border-2 border-brown border-opacity-10 rounded-softer hover:border-opacity-30 transition-all duration-300 hover:shadow-sm group"
            >
              <div className="aspect-[4/3] relative bg-brown overflow-hidden rounded-t-softer">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className={`absolute top-4 right-4 w-3 h-3 ${project.accentBg} rounded-full opacity-60`} />
              </div>
              <div className="p-8">
                <div className={`text-xs uppercase tracking-wider ${project.accentText} opacity-70 mb-3 font-light`}>
                  {project.category}
                </div>
                <h3 className="text-2xl font-serif font-normal text-brown mb-3">
                  {project.title}
                </h3>
                <p className="text-sm text-brown opacity-70 font-light leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className={`w-8 h-0.5 ${project.accentBg} opacity-40`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

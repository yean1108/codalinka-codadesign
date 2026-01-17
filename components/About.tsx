export default function About() {
  return (
    <section id="about" className="py-32 bg-sage bg-opacity-10 relative">
      {/* Decorative dots - 使用所有颜色 */}
      <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-rose rounded-full opacity-30" />
      <div className="absolute top-20 right-16 w-3 h-3 bg-mustard rounded-full opacity-20 animate-pulse-slow" />
      
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-serif font-normal text-brown mb-12 text-center">
          About Us
        </h2>
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="w-8 h-px bg-mustard opacity-30" />
          <span className="text-mustard text-xs font-light">our story</span>
          <div className="w-8 h-px bg-mustard opacity-30" />
        </div>
        <div className="space-y-8 text-brown opacity-75 leading-relaxed text-lg font-light">
          <p>
            CodaDesign is a Melbourne-based design studio specializing in clean,
            functional design solutions. We work with small businesses and startups
            to create beautiful, effective digital experiences that feel effortless.
          </p>
          <p>
            Our approach is straightforward: we listen to your needs, understand your
            goals, and deliver designs that work. No unnecessary complexity, just
            thoughtful solutions that help your business grow naturally.
          </p>
        </div>
        
        {/* Decorative element - 使用所有颜色 */}
        <div className="flex justify-center mt-16 gap-2">
          <div className="w-1.5 h-1.5 bg-mustard rounded-full opacity-60" />
          <div className="w-1.5 h-1.5 bg-rose rounded-full opacity-60" />
          <div className="w-1.5 h-1.5 bg-sage rounded-full opacity-60" />
          <div className="w-1.5 h-1.5 bg-orange rounded-full opacity-60" />
        </div>
      </div>
    </section>
  )
}

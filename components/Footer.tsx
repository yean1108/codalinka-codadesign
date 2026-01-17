export default function Footer() {
  return (
    <footer className="bg-brown bg-opacity-95 text-cream py-12 relative">
      {/* Decorative dots - 使用所有颜色 */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex items-center justify-center gap-2">
        <div className="w-1.5 h-1.5 bg-mustard rounded-full opacity-70" />
        <div className="w-1.5 h-1.5 bg-rose rounded-full opacity-70" />
        <div className="w-1.5 h-1.5 bg-sage rounded-full opacity-70" />
        <div className="w-1.5 h-1.5 bg-orange rounded-full opacity-70" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 text-center mt-8">
        <p className="text-sm opacity-80 font-light mb-2">
          &copy; {new Date().getFullYear()} CodaDesign. All rights reserved.
        </p>
        <p className="text-sm opacity-60 font-light">
          Made with care in Melbourne, Australia
        </p>
      </div>
    </footer>
  )
}

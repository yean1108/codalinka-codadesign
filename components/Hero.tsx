'use client'

import { useEffect, useState } from 'react'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // 计算相对于视口的位置（百分比）
      const x = (e.clientX / window.innerWidth) * 100
      const y = (e.clientY / window.innerHeight) * 100
      
      setMousePosition({ x, y })
    }

    // 初始位置设置为屏幕中央
    setMousePosition({ x: 50, y: 50 })

    window.addEventListener('mousemove', handleMouseMove)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-cream relative overflow-hidden"
    >
      {/* Decorative elements - 使用所有颜色 */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-rose opacity-10 rounded-full blur-2xl" />
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-sage opacity-10 rounded-full blur-2xl" />
      
      {/* 跟随鼠标的黄色圆圈 */}
      <div
        className="absolute w-24 h-24 bg-mustard opacity-8 rounded-full blur-xl pointer-events-none transition-all duration-700 ease-out"
        style={{
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`,
          transform: 'translate(-50%, -50%)',
        }}
      />
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 py-32">
        <h1 className="text-6xl md:text-8xl font-serif font-normal text-brown mb-8 tracking-tight leading-tight">
          CodaDesign
        </h1>
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-px bg-rose opacity-40" />
          <div className="w-1.5 h-1.5 bg-mustard rounded-full opacity-60" />
          <div className="w-12 h-px bg-sage opacity-40" />
        </div>
        <p className="text-xl md:text-2xl text-brown mb-6 font-light opacity-80">
          Australian Design Studio
        </p>
        <p className="text-lg md:text-xl text-brown mb-16 max-w-2xl mx-auto opacity-70 font-light leading-relaxed">
          Simple, elegant design solutions that feel natural and effortless.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#work"
            className="px-10 py-4 bg-brown text-cream hover:bg-orange transition-all duration-300 rounded-soft font-light shadow-sm hover:shadow-md"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-10 py-4 border-2 border-orange border-opacity-40 text-brown hover:bg-orange hover:text-cream hover:border-opacity-100 transition-all duration-300 rounded-soft font-light"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  )
}

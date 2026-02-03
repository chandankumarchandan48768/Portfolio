import { useState } from 'react'
import { Star, ChevronDown } from 'lucide-react'
import { SiReact, SiTailwindcss, SiTypescript, SiNodedotjs, SiMongodb } from 'react-icons/si'
import { PERSONAL_INFO, ABOUT_STAT as STATS } from "../../utils/constants"
import { scrollToSection } from '../../utils/scrollToSection'
import FadeIn from '../../animations/FadeIn'  // Fixed import typo
import RadialGradientBackground from '../common/RadialGradientBackground'

const Hero = () => {
  return (
    <section 
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 text-white"
    >
      <RadialGradientBackground variant="hero" /> {/* Fixed prop name */}
      
      <div className="relative z-10 max-w-7xl mx-auto py-20 w-full text-center lg:text-left">
        <div className="max-w-4xl mx-auto lg:mx-0 space-y-8 lg:space-y-12">
          
          {/* Badge */}
          <FadeIn delay={0}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 max-w-max mx-auto lg:mx-0">
              <Star className="w-5 h-5 text-[#8DFF69] fill-[#8DFF69]" />
              <span className="text-sm font-medium text-white/90">
                {PERSONAL_INFO.title} | {PERSONAL_INFO.location.split(',')[0]}
              </span>
            </div>
          </FadeIn>

          {/* Main Title */}
          <FadeIn delay={200}>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent leading-tight">
              {PERSONAL_INFO.name.split(' ')[0]}
              <br />
              <span className="bg-gradient-to-r from-[#8DFF69] to-[#6FE047] bg-clip-text text-transparent">
                {PERSONAL_INFO.title}
              </span>
            </h1>
          </FadeIn>

          {/* Description */}
          <FadeIn delay={400}>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {PERSONAL_INFO.bio?.split('.')[0] || "Building scalable web applications with modern tech stacks."}
            </p>
          </FadeIn>

          {/* CTA Buttons */}
          <FadeIn delay={600}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start max-w-md mx-auto lg:mx-0">
              <button 
                className="group flex-1 lg:flex-none px-8 py-4 bg-[#8DFF69] text-black font-bold text-lg rounded-2xl 
                          shadow-xl shadow-green-500/25 hover:shadow-2xl hover:shadow-green-500/40 
                          hover:scale-105 active:scale-95 transition-all duration-300"
                onClick={() => scrollToSection('projects')}
              >
                <span className="flex items-center justify-center gap-2">
                  View Projects
                  <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
                </span>
              </button>
              <button 
                className="px-8 py-4 border-2 border-white/30 bg-black/50 backdrop-blur-sm text-white font-bold text-lg rounded-2xl 
                          hover:border-[#8DFF69] hover:text-[#8DFF69] hover:bg-white/10 
                          hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300"
                onClick={() => scrollToSection('contact')}
              >
                Contact Me
              </button>
            </div>
          </FadeIn>

          {/* Stats */}
          <FadeIn delay={800}>
            <div className="flex justify-center lg:justify-start gap-8 flex-wrap">
              {STATS.map((stat, index) => (
                <div key={index} className="text-center min-w-[100px]">
                  <div className="text-2xl lg:text-3xl font-black text-[#8DFF69] mb-1">
                    {stat.number || stat.value}
                  </div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Scroll Indicator */}
          <FadeIn delay={1000}>
            <button
              onClick={() => scrollToSection('about')}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 lg:static mt-12 px-6 py-3 
                       text-white/70 hover:text-white hover:bg-white/10 rounded-full backdrop-blur-sm 
                       border border-white/20 transition-all duration-300 hover:scale-105 animate-bounce"
            >
              Scroll Down
              <ChevronDown className="inline ml-2 w-5 h-5" />
            </button>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

export default Hero

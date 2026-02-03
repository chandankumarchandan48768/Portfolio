import React, {useState, useEffect} from 'react'
import { Code, MenuSquare, X, Mail, Download } from 'lucide-react'
import { useScrollSpy, scrollToSection } from "/src/hooks/useScrollSpy"
import { NAV_LINKS, PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants'

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const activeSection = useScrollSpy(NAV_LINKS.map(link => link.id))

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId)
    setIsMenuOpen(false)
  }

  return (
    <div className={`
      fixed top-0 left-0 right-0 z-[1000] w-full transition-all duration-500 ease-out
      backdrop-blur-xl border-b border-white/10
      ${isScrolled 
        ? 'bg-black/90 shadow-2xl shadow-green-500/10' 
        : 'bg-black/40 hover:bg-black/60'
      }
    `} style={{ transform: 'translate3d(0, 0, 0)' }}>
      
      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo - Premium Gradient */}
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-gradient-to-br from-[#8DFF69] to-[#6FE047] p-3 rounded-2xl shadow-lg shadow-green-500/25 backdrop-blur-sm border border-white/20 group-hover:scale-110 transition-all duration-300">
              <Code className="w-6 h-6 text-black font-bold" />
            </div>
            <button
              onClick={() => handleNavClick('hero')}
              className="text-2xl lg:text-3xl font-black bg-gradient-to-r from-[#8DFF69] via-[#6FE047] to-[#5AD330] bg-clip-text text-transparent 
                       hover:scale-105 active:scale-95 transition-all duration-300 group-hover:opacity-90"
              aria-label="home"
            >
              Chandan
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2 ml-auto">
            {NAV_LINKS.map((link, index) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`
                  relative px-6 py-3 text-lg font-semibold rounded-2xl transition-all duration-300 group
                  ${activeSection === link.id
                    ? 'bg-gradient-to-r from-[#8DFF69] to-[#6FE047] text-black shadow-2xl shadow-green-500/25 scale-105'
                    : 'text-white/80 hover:text-white hover:bg-white/10 hover:shadow-lg hover:shadow-green-500/20 hover:scale-105 bg-white/5 backdrop-blur-sm border border-white/10'
                  }
                  hover:-rotate-1 active:rotate-0
                `}
              >
                {link.label}
                {/* Active Indicator */}
                {activeSection === link.id && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gradient-to-t from-[#8DFF69] to-[#6FE047] rounded-full shadow-lg shadow-green-500/50 animate-pulse" />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop CTA + Social */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Resume Button */}
            <a
              href={PERSONAL_INFO.resume}
              download
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#8DFF69] to-[#6FE047] text-black font-bold rounded-2xl 
                       shadow-xl shadow-green-500/25 hover:shadow-2xl hover:shadow-green-500/40 hover:scale-105 
                       active:scale-95 transition-all duration-300 border border-white/20 backdrop-blur-sm"
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
            
            {/* Email Button */}
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl 
                       backdrop-blur-sm border border-white/30 hover:border-green-500/50 hover:shadow-lg hover:shadow-green-500/20 
                       hover:scale-105 transition-all duration-300"
            >
              <Mail className="w-4 h-4" />
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 
                     hover:shadow-lg hover:shadow-green-500/20 hover:scale-110 transition-all duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-7 h-7" /> : <MenuSquare className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Fullscreen Glass Panel */}
      {isMenuOpen && (
        <div className="lg:hidden overflow-hidden">
          <div className="bg-black/95 backdrop-blur-3xl border-t border-white/10 pt-4 pb-8">
            <nav className="max-w-2xl mx-auto px-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`
                    w-full text-left py-6 px-8 rounded-3xl text-xl font-bold backdrop-blur-sm border border-white/10
                    transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20
                    ${activeSection === link.id
                      ? 'bg-gradient-to-r from-[#8DFF69] to-[#6FE047] text-black shadow-2xl shadow-green-500/40 scale-105'
                      : 'text-white/80 hover:text-white hover:bg-white/10 hover:border-green-500/50'
                    }
                  `}
                >
                  {link.label}
                </button>
              ))}
              
              {/* Mobile CTA Buttons */}
              <div className="pt-8 border-t border-white/10 space-y-3">
                <a
                  href={PERSONAL_INFO.resume}
                  download
                  className="w-full flex items-center justify-center gap-3 py-5 px-8 bg-gradient-to-r from-[#8DFF69] to-[#6FE047] 
                           text-black font-bold rounded-3xl shadow-2xl shadow-green-500/40 hover:shadow-green-500/60 
                           hover:scale-105 transition-all duration-300"
                >
                  <Download className="w-5 h-5" />
                  Download Resume
                </a>
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="w-full flex items-center justify-center gap-3 py-5 px-8 bg-white/10 hover:bg-white/20 
                           text-white font-bold rounded-3xl backdrop-blur-sm border border-white/30 
                           hover:border-green-500/50 hover:shadow-lg hover:shadow-green-500/20 hover:scale-105 
                           transition-all duration-300"
                >
                  <Mail className="w-5 h-5" />
                  Get In Touch
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </div>
  )
}

export default NavBar

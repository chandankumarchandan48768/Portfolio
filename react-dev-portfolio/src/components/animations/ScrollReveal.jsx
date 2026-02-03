import React, { use } from 'react'
import useScrollReveal from '../../hooks/useScrollReveal'

const ScrollReveal = (
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 700
) => {

  const {ref, isVisible} = useScrollReveal({threshold: 0.1});

  const animationClass = {
    'fade-up': 'opacity-0 translate-y-8',
    'fade-in': 'opacity-0',
    'slide-in-left': 'opacity-0 -translate-x-12',
    'slide-in-right': 'opacity-0 translate-x-12',
    'scale-in': 'opacity-0 scale-90'
  }

  const visibleClass = 'opacity-100 translate-y-0 translate-x-0 scale-100 transition-all';


  return (
    <div
      ref = {ref}
      className={'transition-all ease-out ' + (isVisible ? visibleClass : animationClass[animation])}
      style={{transitionDuration: '${duration}ms',
         transitionDelay: '${delay}ms'}}
         >
      {children}
    </div>
  )
}

export default ScrollReveal

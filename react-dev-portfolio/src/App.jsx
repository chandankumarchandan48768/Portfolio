import React from 'react'
import NavBar from './components/layout/NavBar'
import Hero from './components/section/Hero'

const App = () => {
  return (
    <div className='min-h-screen bg-black text-white overflow-x-hidden'>
      <NavBar />
      <main>
        <Hero/>
      </main>
    </div>
  )
}

export default App

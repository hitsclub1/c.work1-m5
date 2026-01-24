import React from 'react'
import Header from './components/Header.jsx'
import Flowers from './components/Flowers.jsx'
import Banner from  './components/Banner.jsx'
import Feedback from './components/Feedback.jsx'
import End from './components/End.jsx'

export default function App() {
  return (
    <div className="bg-[#0f1f1c] text-white min-h-screen">
      <Header />
      <Flowers />
      <Banner />
      <Feedback />
      <End />
      </div>
  )
}

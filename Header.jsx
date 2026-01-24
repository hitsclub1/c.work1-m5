import React from 'react'
export default function Header() {
  return (
    <header className="h-[64px] bg-[#0b1a18] flex items-center px-20">
      {}
      <div className="flex items-center gap-3 mr-12">
        <div className="w-6 h-6 rounded-full bg-red-500 text-[10px] flex items-center justify-center text-white">
          g
        </div>
        <div className="w-6 h-6 rounded-full bg-pink-500 text-[10px] flex items-center justify-center text-white">
          A
        </div>
        <div className="w-6 h-6 rounded-full bg-gray-400" />
      </div>

      {}
      <nav className="flex gap-10 text-sm text-gray-200">
        <a className="hover:text-white cursor-pointer">Каталог</a>
        <a className="hover:text-white cursor-pointer">Галерея</a>
        <a className="hover:text-white cursor-pointer">О лаборатории</a>
        <a className="hover:text-white cursor-pointer">Контакты</a>
      </nav>

      {}
      <div className="ml-auto flex items-center gap-6">
        <svg
          className="w-5 h-5 text-gray-300 cursor-pointer"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <svg
          className="w-5 h-5 text-green-500 cursor-pointer"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M10 17l5-5-5-5" />
          <path d="M15 12H3" />
        </svg>
      </div>
    </header>
  )
}

// Hero.jsx
export default function Hero() {
  return (
    <section className="relative h-[550px] w-full overflow-hidden bg-[#6f7f7d]">
      {/* background image */}
      <img
        src="/hero-bg.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* content */}
      <div className="relative z-10 h-full px-20 flex items-center">
        <div className="max-w-[720px] text-white">
          {/* avatar */}
          <div className="flex items-center gap-3 mb-6">
            <img
              src="/avatar.png"
              className="w-8 h-8 rounded-full object-cover"
            />
          </div>

          {/* title */}
          <h1 className="text-[48px] leading-[1.1] font-serif mb-6">
            Крупнейшая коллекция
            <br />
            природных артефактов
          </h1>

          {/* description */}
          <p className="text-sm text-gray-200 max-w-[520px] mb-8">
            Являясь всего лишь частью общей картины, интерактивные прототипы,
            которые представляют собой яркий пример европейского типа
            политической и социальной культуры.
          </p>

          {/* button */}
          <button className="flex items-center gap-3 text-green-400 text-sm hover:gap-5 transition-all">
            Исследовать
            <span className="text-xl">→</span>
          </button>
        </div>
      </div>

      {/* floating dots (decor) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[120px] left-[45%] w-7 h-7 rounded-full bg-orange-500" />
        <div className="absolute top-[200px] right-[30%] w-6 h-6 rounded-full bg-blue-500" />
        <div className="absolute bottom-[120px] right-[20%] w-7 h-7 rounded-full bg-emerald-500" />
      </div>
    </section>
  )
}

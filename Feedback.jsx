export default function HelpProject() {
  return (
    <section className="relative w-full h-[320px] overflow-hidden">
      {}
      <img
        src="/images/bg-leaves.jpg"
        className="absolute inset-0 w-full h-full object-cover"
        alt=""
      />

      {}
      <div className="absolute inset-0 bg-[#6f7f7d]/80" />

      {}
      <div className="relative z-10 h-full flex items-center">
        <div className="ml-16 max-w-xl text-white">
          <h2 className="text-2xl italic font-serif mb-4">
            Помочь проекту
          </h2>

          <p className="text-sm leading-relaxed mb-6 opacity-90">
            Равным образом, экономическая повестка сегодняшнего дня не даёт нам
            выбора, кроме определения прогресса профессионального сообщества.
            Как принято считать, элементы политического процесса рассмотрены
            исключительно в разрезе маркетинговых и финансовых предпосылок.
          </p>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Имя"
              className="w-40 px-3 py-2 text-sm text-black outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-48 px-3 py-2 text-sm text-black outline-none"
            />
            <button className="bg-lime-500 px-4 py-2 text-sm font-medium text-black hover:bg-lime-400 transition">
              Отправить
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

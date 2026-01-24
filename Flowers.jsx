export default function Artifacts() {
  return (
    <section className="bg-[#0e1f1e] text-white px-10 py-12">
      
      {}
      <div className="grid grid-cols-4 gap-6 mb-14">
        
        <div className="bg-[#132c2a] rounded-lg px-5 pt-6 pb-5 flex flex-col">
          <img src="/img/plant.png" className="h-28 object-contain mb-4" />
          <h3 className="italic text-[18px] mb-3">Fig. 1 (plant)</h3>
          <p className="text-[13px] leading-[1.6] text-gray-300 mb-6">
            Имеется спорная точка зрения, гласящая примерно следующее:
            активно развивающиеся страны третьего мира своевременно
            верифицированы.
          </p>
          <button className="mt-auto border border-[#b8e24b] text-[#b8e24b] text-sm px-4 py-2 rounded
                             hover:bg-[#b8e24b] hover:text-black transition">
            Подробнее
          </button>
        </div>

        <div className="bg-[#132c2a] rounded-lg px-5 pt-6 pb-5 flex flex-col">
          <img src="/img/flower.png" className="h-28 object-contain mb-4" />
          <h3 className="italic text-[18px] mb-3">Fig. 2 (flower)</h3>
          <p className="text-[13px] leading-[1.6] text-gray-300 mb-6">
            Прежде всего, синтетическое тестирование влечет за собой
            процесс внедрения и модернизации условий.
          </p>
          <button className="mt-auto border border-[#b8e24b] text-[#b8e24b] text-sm px-4 py-2 rounded
                             hover:bg-[#b8e24b] hover:text-black transition">
            Подробнее
          </button>
        </div>

        <div className="bg-[#132c2a] rounded-lg px-5 pt-6 pb-5 flex flex-col">
          <img src="/img/leaf.png" className="h-28 object-contain mb-4" />
          <h3 className="italic text-[18px] mb-3">Fig. 3 (leaf)</h3>
          <p className="text-[13px] leading-[1.6] text-gray-300 mb-6">
            Лишь непосредственные участники прогресса неоднозначны и
            будут равной степени предоставлены сами себе.
          </p>
          <button className="mt-auto border border-[#b8e24b] text-[#b8e24b] text-sm px-4 py-2 rounded
                             hover:bg-[#b8e24b] hover:text-black transition">
            Подробнее
          </button>
        </div>

        <div className="bg-[#132c2a] rounded-lg px-5 pt-6 pb-5 flex flex-col">
          <img src="/img/wood.png" className="h-28 object-contain mb-4" />
          <h3 className="italic text-[18px] mb-3">Fig. 4 (wood)</h3>
          <p className="text-[13px] leading-[1.6] text-gray-300 mb-6">
            Базовый вектор развития не даёт нам иного выбора, кроме
            определения новых предложений.
          </p>
          <button className="mt-auto border border-[#b8e24b] text-[#b8e24b] text-sm px-4 py-2 rounded
                             hover:bg-[#b8e24b] hover:text-black transition">
            Подробнее
          </button>
        </div>

      </div>

      {}
      <h2 className="italic text-[26px] mb-8">Новые артефакты</h2>

      <div className="grid grid-cols-[1fr_320px] gap-6">
        
        {}
        <div className="bg-[#132c2a] rounded-lg p-8">
          <div className="grid grid-cols-4 gap-x-8 gap-y-10">
            <img src="/img/moss.png" className="h-32 mx-auto object-contain" />
            <img src="/img/branch.png" className="h-32 mx-auto object-contain" />
            <img src="/img/flower2.png" className="h-32 mx-auto object-contain" />
            <img src="/img/fern.png" className="h-32 mx-auto object-contain" />
            <img src="/img/bark.png" className="h-32 mx-auto object-contain" />
            <img src="/img/bud.png" className="h-32 mx-auto object-contain" />
          </div>
        </div>

        {}
        <div className="bg-[#b8e24b] text-black rounded-lg px-6 py-7 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold mb-4">Kurische Nahrung 24</h3>
            <p className="text-sm leading-[1.6]">
              Вот вам яркий пример современных тенденций — начало
              повседневной работы по формированию позиции выявляет
              срочную потребность методов управления процессами.
            </p>
          </div>

          <button className="mt-6 text-sm font-medium flex items-center gap-2">
            Читать далее <span className="text-lg">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

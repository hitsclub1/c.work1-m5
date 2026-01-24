export default function Help() {
return (
<section className="px-20 py-20 bg-[url('/leaves.jpg')] bg-cover">
<h2 className="text-2xl font-semibold mb-6">Помощь проекту</h2>
<p className="max-w-xl mb-6 text-gray-300">Поддержите развитие проекта</p>
<input placeholder="Email" className="block mb-4 p-3 w-[300px] text-black" />
<button className="bg-green-600 px-6 py-3 rounded">Отправить</button>
</section>
)
}
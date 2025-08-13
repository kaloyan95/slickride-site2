import { motion } from 'framer-motion';

export default function SlickRideLanding() {
  return (
    <div className="bg-black text-white font-sans">
      {/* Header */}
      <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="flex items-center justify-between p-6 max-w-7xl mx-auto">
        <img src="/logo.png" alt="Slick Ride Logo" className="h-12" />
        <nav className="space-x-6 text-lg">
          <a href="#services" className="hover:text-cyan-400">Услуги</a>
          <a href="#about" className="hover:text-cyan-400">За нас</a>
          <a href="#contact" className="hover:text-cyan-400">Контакт</a>
        </nav>
      </motion.header>

      {/* Hero */}
      <section className="relative h-[80vh] flex flex-col items-center justify-center text-center px-4 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1607860108855-74f2d58038ee?auto=format&fit=crop&w=1950&q=80')" }}>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="bg-black bg-opacity-60 p-8 rounded-2xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Премиум Детайлинг за Вашия Автомобил</h1>
          <p className="text-xl text-gray-300 mb-6">Slick Ride – Блясъкът, който заслужавате</p>
          <a href="#contact" className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-3 px-6 rounded-full transition">Запази час</a>
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-20">
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-4xl font-bold text-center mb-12">Нашите Услуги</motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Външен Детайлинг", img: "https://images.unsplash.com/photo-1607860191411-7008932e8def?auto=format&fit=crop&w=800&q=80" },
            { title: "Вътрешно Почистване", img: "https://images.unsplash.com/photo-1622029334351-7a70d820ee4a?auto=format&fit=crop&w=800&q=80" },
            { title: "Керамично Покритие", img: "https://images.unsplash.com/photo-1621391957557-cff3e55a8f38?auto=format&fit=crop&w=800&q=80" }
          ].map((service, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: idx * 0.2 }} className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-cyan-500/50 transition">
              <img src={service.img} alt={service.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm">Професионално обслужване с внимание към детайла, за перфектен резултат.</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-gray-900 py-20 px-6">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">За Slick Ride</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            Ние сме екип от професионалисти с страст към автомобилите. Нашата мисия е да придадем
            на вашата кола безупречен вид и защита, използвайки най-новите технологии и продукти.
          </p>
        </motion.div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-20">
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-4xl font-bold text-center mb-12">Свържете се с нас</motion.h2>
        <motion.form initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-2xl mx-auto space-y-6">
          <input type="text" placeholder="Вашето име" className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-cyan-400 outline-none" />
          <input type="email" placeholder="Вашият имейл" className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-cyan-400 outline-none" />
          <textarea placeholder="Вашето съобщение" rows="5" className="w-full p-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-cyan-400 outline-none" />
          <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-3 px-6 rounded-full transition w-full">Изпрати</button>
        </motion.form>
      </section>

      {/* Footer */}
      <motion.footer initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bg-gray-950 py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Slick Ride. Всички права запазени.
      </motion.footer>
    </div>
  );
}

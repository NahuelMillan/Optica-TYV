import { Link } from 'react-router-dom';

function Home() {
  return (
    <main className="w-full">

      {/* Hero */}
      <section className="bg-blue-600 text-white py-24 px-8 text-center">
        <h1 className="text-5xl font-bold mb-4">Ve el mundo con claridad</h1>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Encuentra los lentes perfectos para ti. Atención personalizada y las mejores marcas en un solo lugar.
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/catalogo">
            <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition">
              Ver Catálogo
            </button>
          </Link>
          <Link to="/agendar">
            <button className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Agendar Hora
            </button>
          </Link>
        </div>
      </section>

      {/* Servicios */}
      <section className="py-20 px-8 bg-gray-50">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Nuestros Servicios</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          
          <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
            <div className="text-5xl mb-4">👓</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Lentes Ópticos</h3>
            <p className="text-gray-500">Las mejores marcas en armazones y lentes oftálmicos para tu comodidad.</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
            <div className="text-5xl mb-4">🔬</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Consulta Oftalmológica</h3>
            <p className="text-gray-500">Agenda una hora con nuestro oftalmólogo y cuida tu salud visual.</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
            <div className="text-5xl mb-4">🚚</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Envío a Todo Chile</h3>
            <p className="text-gray-500">Recibe tus lentes en la puerta de tu casa con envío rápido y seguro.</p>
          </div>

        </div>
      </section>

      {/* Marcas */}
      <section className="py-16 px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Marcas que trabajamos</h2>
        <div className="flex flex-wrap justify-center gap-8 text-2xl font-bold text-gray-400">
          <span>Ray-Ban</span>
          <span>Oakley</span>
          <span>Tom Ford</span>
          <span>Gucci</span>
          <span>Prada</span>
        </div>
      </section>

    </main>
  )
}

export default Home
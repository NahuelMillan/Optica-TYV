const lentes = [
  {
    id: 1,
    nombre: "Ray-Ban Aviador",
    marca: "Ray-Ban",
    precio: 89990,
    categoria: "Armazón",
    color: "Dorado",
    imagen: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
  },
  {
    id: 2,
    nombre: "Tom Ford Cuadrado",
    marca: "Tom Ford",
    precio: 149990,
    categoria: "Armazón",
    color: "Negro",
    imagen: "https://images.unsplash.com/photo-1511499767150-a4d1f942df71?w=400",
  },
  {
    id: 3,
    nombre: "Oakley Sport",
    marca: "Oakley",
    precio: 119990,
    categoria: "Sol",
    color: "Plata",
    imagen: "https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=400",
  },
  {
    id: 4,
    nombre: "Gucci Cat-Eye",
    marca: "Gucci",
    precio: 199990,
    categoria: "Armazón",
    color: "Carey",
    imagen: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400",
  },
  {
    id: 5,
    nombre: "Prada Redondo",
    marca: "Prada",
    precio: 179990,
    categoria: "Sol",
    color: "Negro",
    imagen: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=400",
  },
  {
    id: 6,
    nombre: "Acuvue Oasys",
    marca: "Acuvue",
    precio: 39990,
    categoria: "Contacto",
    color: "Transparente",
    imagen: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400",
  },
]

function Catalogo() {
  return (
    <main className="max-w-6xl mx-auto px-8 py-12">

      {/* Título */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Catálogo de Lentes</h1>
        <p className="text-gray-500 mt-2">Encuentra el lente perfecto para ti</p>
      </div>

      {/* Filtros */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {["Todos", "Armazón", "Sol", "Contacto"].map((cat) => (
          <button
            key={cat}
            className="px-4 py-2 rounded-full border border-gray-300 text-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition text-sm font-medium"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid de productos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lentes.map((lente) => (
          <div key={lente.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
            <img
              src={lente.imagen}
              alt={lente.nombre}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                {lente.categoria}
              </span>
              <h3 className="text-lg font-semibold text-gray-900 mt-2">{lente.nombre}</h3>
              <p className="text-gray-400 text-sm">{lente.marca} · {lente.color}</p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xl font-bold text-gray-900">
                  ${lente.precio.toLocaleString("es-CL")}
                </span>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
                  Agregar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </main>
  )
}

export default Catalogo
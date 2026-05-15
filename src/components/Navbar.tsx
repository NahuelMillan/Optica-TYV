import { Link } from 'react-router-dom'; // 1. Importamos la herramienta de navegación

function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-50">
      
      {/* Logo - Ahora al hacer clic te lleva al Home */}
      <Link to="/" className="flex items-center gap-2">
        <span className="text-2xl font-bold text-blue-600">👁️ ÓpticasTyV</span>
      </Link>

      {/* Links - Cambiamos texto por <Link> */}
      <ul className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
        <li className="hover:text-blue-600">
          <Link to="/">Inicio</Link>
        </li>
        <li className="hover:text-blue-600">
          <Link to="/catalogo">Catálogo</Link>
        </li>
        <li className="hover:text-blue-600">
          <Link to="/agendar">Agendar Hora</Link>
        </li>
        <li className="hover:text-blue-600">
        <Link to="/contacto">Contacto</Link></li>
      </ul>

      {/* Botones */}
      <div className="flex items-center gap-3">
        <div></div>
        <div></div>
        <Link to="/login" className="text-gray-600 hover:text-blue-600 font-medium">
          Iniciar Sesión
        </Link>
        
        {/* Envolvemos el botón con Link para que sea funcional */}
        <Link to="/agendar">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition">
            Agendar Cita
          </button>
        </Link>
      </div>

    </nav>
  )
}

export default Navbar;
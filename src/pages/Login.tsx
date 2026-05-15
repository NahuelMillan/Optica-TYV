function Login() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 w-full max-w-md">
        
        {/* Logo */}
        <div className="text-center mb-8">
          <span className="text-3xl font-bold text-blue-600">👁️ ÓpticaVista</span>
          <p className="text-gray-500 mt-2">Panel de administración</p>
        </div>

        {/* Formulario */}
        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              placeholder="tu@email.cl"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition"
          >
            Iniciar Sesión
          </button>
        </form>

        {/* Roles disponibles */}
        <div className="mt-8 border-t pt-6">
          <p className="text-xs text-gray-400 text-center mb-3">Accesos del sistema</p>
          <div className="grid grid-cols-3 gap-2">
            <div className="text-center bg-gray-50 rounded-lg p-3">
              <div className="text-xl mb-1">🛡️</div>
              <p className="text-xs font-medium text-gray-600">Admin</p>
            </div>
            <div className="text-center bg-gray-50 rounded-lg p-3">
              <div className="text-xl mb-1">🛒</div>
              <p className="text-xs font-medium text-gray-600">Vendedor</p>
            </div>
            <div className="text-center bg-gray-50 rounded-lg p-3">
              <div className="text-xl mb-1">👨‍⚕️</div>
              <p className="text-xs font-medium text-gray-600">Oftalmólogo</p>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}

export default Login
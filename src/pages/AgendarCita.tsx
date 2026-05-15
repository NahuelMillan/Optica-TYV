import React, { useState } from 'react';

const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];

const horas = [
  '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30',
];

const ocupados = [
  'Lunes-10:00', 'Lunes-11:00', 'Martes-10:00',
  'Miércoles-14:00', 'Jueves-13:30', 'Viernes-16:00',
];

function getInicioSemana(fecha: Date) {
  const d = new Date(fecha);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return d;
}

function formatFecha(fecha: Date) {
  return fecha.toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit' });
}

function sonCorrelativas(h1: string, h2: string) {
  const idx1 = horas.indexOf(h1);
  const idx2 = horas.indexOf(h2);
  return Math.abs(idx1 - idx2) === 1;
}

export default function AgendarCita() {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [semanaBase, setSemanaBase] = useState(getInicioSemana(new Date()));
  const [selecciones, setSelecciones] = useState<{ dia: string; hora: string }[]>([]);
  const [formData, setFormData] = useState({
    nombre: '', nombreSocial: '', rut: '', correo: '', telefono: '',
  });
  const [errores, setErrores] = useState<Record<string, string>>({});

  const semana = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(semanaBase);
    d.setDate(semanaBase.getDate() + i);
    return d;
  });

  const semanaAnterior = () => {
    const d = new Date(semanaBase);
    d.setDate(d.getDate() - 7);
    if (d >= getInicioSemana(new Date())) setSemanaBase(d);
  };

  const semanaSiguiente = () => {
    const d = new Date(semanaBase);
    d.setDate(d.getDate() + 7);
    setSemanaBase(d);
  };

  const handleCelda = (dia: string, hora: string) => {
    const key = `${dia}-${hora}`;
    if (ocupados.includes(key)) return;

    const yaSeleccionado = selecciones.find(s => s.dia === dia && s.hora === hora);

    if (yaSeleccionado) {
      setSelecciones(selecciones.filter(s => !(s.dia === dia && s.hora === hora)));
      return;
    }

    if (selecciones.length === 0) {
      setSelecciones([{ dia, hora }]);
      return;
    }

    // Verificar mismo día
    if (selecciones[0].dia !== dia) {
      alert('Solo puedes agendar en un mismo día');
      return;
    }

    // Verificar correlatividad
    if (selecciones.length === 1) {
      if (!sonCorrelativas(selecciones[0].hora, hora)) {
        alert('Los horarios deben ser consecutivos. Ej: 10:00 y 10:30');
        return;
      }
      setSelecciones([...selecciones, { dia, hora }]);
      return;
    }

    alert('Máximo 2 horarios consecutivos por día');
  };

  const validarFormulario = () => {
    const nuevosErrores: Record<string, string> = {};
    if (!formData.nombre.trim()) nuevosErrores.nombre = 'El nombre es obligatorio';
    if (!formData.rut.trim()) nuevosErrores.rut = 'El RUT es obligatorio';
    if (!formData.correo.trim()) nuevosErrores.correo = 'El correo es obligatorio';
    if (!formData.telefono.trim()) nuevosErrores.telefono = 'El teléfono es obligatorio';
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const abrirModal = () => {
    if (!validarFormulario()) return;
    setSelecciones([]);
    setModalAbierto(true);
  };

  const confirmarCita = () => {
    if (selecciones.length === 0) { alert('Selecciona al menos una hora'); return; }
    const horasTexto = selecciones.map(s => s.hora).join(' y ');
    alert(`✅ Cita confirmada!\n${selecciones[0].dia} a las ${horasTexto}\nNombre: ${formData.nombre}`);
    setModalAbierto(false);
    setSelecciones([]);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Agenda tu Consulta Oftalmológica</h1>
      <p className="text-gray-500 mb-8">Completa tus datos y luego elige tu horario</p>

      {/* Formulario de datos */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-5">
        <h2 className="text-xl font-bold text-gray-800">Tus datos</h2>

        {/* Nombre completo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre Completo <span className="text-red-500">*</span>
          </label>
          <input type="text"
            className={`w-full border rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 ${errores.nombre ? 'border-red-400' : 'border-gray-300'}`}
            placeholder="Juan Pérez González"
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
          />
          {errores.nombre && <p className="text-red-500 text-xs mt-1">{errores.nombre}</p>}
        </div>

        {/* Nombre social (opcional) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre Social <span className="text-gray-400 text-xs">(opcional)</span>
          </label>
          <input type="text"
            className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="¿Cómo prefieres que te llamemos?"
            onChange={(e) => setFormData({ ...formData, nombreSocial: e.target.value })}
          />
        </div>

        {/* RUT y Teléfono */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              RUT <span className="text-red-500">*</span>
            </label>
            <input type="text" placeholder="12.345.678-9"
              className={`w-full border rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 ${errores.rut ? 'border-red-400' : 'border-gray-300'}`}
              onChange={(e) => setFormData({ ...formData, rut: e.target.value })}
            />
            {errores.rut && <p className="text-red-500 text-xs mt-1">{errores.rut}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Teléfono <span className="text-red-500">*</span>
            </label>
            <input type="tel" placeholder="+56 9 1234 5678"
              className={`w-full border rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 ${errores.telefono ? 'border-red-400' : 'border-gray-300'}`}
              onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
            />
            {errores.telefono && <p className="text-red-500 text-xs mt-1">{errores.telefono}</p>}
          </div>
        </div>

        {/* Correo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Correo Electrónico <span className="text-red-500">*</span>
          </label>
          <input type="email" placeholder="juan@email.com"
            className={`w-full border rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 ${errores.correo ? 'border-red-400' : 'border-gray-300'}`}
            onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
          />
          {errores.correo && <p className="text-red-500 text-xs mt-1">{errores.correo}</p>}
        </div>

        {/* Botón abrir calendario */}
        <button
          onClick={abrirModal}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition text-lg"
        >
          📅 Agendar Hora
        </button>
      </div>

      {/* Modal calendario */}
      {modalAbierto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-screen overflow-y-auto">
            
            {/* Header modal */}
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Selecciona tu horario</h2>
                <p className="text-sm text-gray-500">Puedes elegir hasta 2 horarios consecutivos en el mismo día</p>
              </div>
              <button onClick={() => setModalAbierto(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl font-bold">✕</button>
            </div>

            <div className="p-6">
              {/* Navegación semana */}
              <div className="flex items-center justify-between mb-4">
                <button onClick={semanaAnterior}
                  className="px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-600 text-sm font-medium transition">
                  ← Anterior
                </button>
                <span className="font-semibold text-gray-700 text-sm">
                  {formatFecha(semana[0])} — {formatFecha(semana[4])}
                </span>
                <button onClick={semanaSiguiente}
                  className="px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-600 text-sm font-medium transition">
                  Siguiente →
                </button>
              </div>

              {/* Grilla */}
              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-blue-600 text-white">
                      <th className="py-3 px-3 text-left w-16 text-xs">Hora</th>
                      {semana.map((fecha, i) => (
                        <th key={i} className="py-3 px-2 text-center">
                          <div className="font-semibold text-xs">{dias[i]}</div>
                          <div className="text-blue-200 text-xs">{formatFecha(fecha)}</div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {horas.map((hora, hi) => (
                      <tr key={hora} className={hi % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="py-2 px-3 text-gray-500 font-medium border-r border-gray-100 text-xs">
                          {hora}
                        </td>
                        {dias.map((dia) => {
                          const key = `${dia}-${hora}`;
                          const ocupado = ocupados.includes(key);
                          const seleccionado = selecciones.find(s => s.dia === dia && s.hora === hora);
                          return (
                            <td key={dia} className="py-1 px-1 text-center">
                              <button
                                onClick={() => handleCelda(dia, hora)}
                                disabled={ocupado}
                                className={`w-full py-1.5 rounded-lg text-xs font-medium transition
                                  ${ocupado
                                    ? 'bg-red-100 text-red-400 cursor-not-allowed'
                                    : seleccionado
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                                  }`}
                              >
                                {ocupado ? 'Ocupado' : seleccionado ? '✓' : 'Libre'}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Leyenda */}
              <div className="flex gap-4 text-xs text-gray-500 mt-3 mb-4">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-100 inline-block"></span>Disponible</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-100 inline-block"></span>Ocupado</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-600 inline-block"></span>Seleccionado</span>
              </div>

              {/* Resumen */}
              {selecciones.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4 text-blue-800 text-sm">
                  ✅ <strong>{selecciones[0].dia}</strong> — {selecciones.map(s => s.hora).join(' y ')}
                  {selecciones.length === 1 && (
                    <span className="text-blue-400 ml-2">(puedes elegir 1 más consecutivo)</span>
                  )}
                </div>
              )}

              {/* Botones modal */}
              <div className="flex gap-3">
                <button onClick={() => setModalAbierto(false)}
                  className="flex-1 border border-gray-300 text-gray-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transition">
                  Cancelar
                </button>
                <button onClick={confirmarCita}
                  disabled={selecciones.length === 0}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-40">
                  Confirmar Cita
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
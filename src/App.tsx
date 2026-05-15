import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalogo from './pages/Catalogo';
import AgendarCita from './pages/AgendarCita';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar /> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/agendar" element={<AgendarCita />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contacto" element={<div className="text-center py-20 text-gray-500">Página de contacto próximamente</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
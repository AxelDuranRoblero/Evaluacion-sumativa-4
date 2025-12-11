import { Routes, Route, Link } from 'react-router-dom';

import ReservasList from './components/ReservasList';
import ReservaForm from './components/ReservaForm';
import MesasList from './components/MesasList';
import './App.css';

function App() {
  return (
    <div className="App">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            Sistema de Reservas
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Reservas
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/nueva-reserva">
                  Nueva Reserva
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/mesas">
                  Mesas
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<ReservasList />} />
          <Route path="/nueva-reserva" element={<ReservaForm />} />
          <Route path="/editar-reserva/:id" element={<ReservaForm />} />
          <Route path="/mesas" element={<MesasList />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
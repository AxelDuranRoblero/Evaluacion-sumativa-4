import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getReservas, deleteReserva } from '../services/api';

function ReservasList() {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchReservas();
  }, []);

  const fetchReservas = async () => {
    try {
      setLoading(true);
      const response = await getReservas();
      setReservas(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las reservas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta reserva?')) {
      try {
        await deleteReserva(id);
        fetchReservas();
      } catch (err) {
        alert('Error al eliminar la reserva');
        console.error(err);
      }
    }
  };

  const getEstadoBadge = (estado) => {
    const badges = {
      'RESERVADO': 'badge bg-primary',
      'COMPLETADA': 'badge bg-success',
      'ANULADA': 'badge bg-danger',
      'NO_ASISTEN': 'badge bg-warning text-dark',
    };
    return badges[estado] || 'badge bg-secondary';
  };

  if (loading) return <div className="text-center mt-5">Cargando...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Lista de Reservas</h2>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/nueva-reserva')}
        >
          ➕ Nueva Reserva
        </button>
      </div>

      {reservas.length === 0 ? (
        <div className="alert alert-info">No hay reservas registradas</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Teléfono</th>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Personas</th>
                <th>Mesa</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {reservas.map((reserva) => (
                <tr key={reserva.id}>
                  <td>{reserva.id}</td>
                  <td>{reserva.nombre}</td>
                  <td>{reserva.telefono}</td>
                  <td>{new Date(reserva.fechaReserva).toLocaleDateString('es-CL')}</td>
                  <td>{reserva.hora}</td>
                  <td>{reserva.cantidadPersonas}</td>
                  <td>
                    Mesa {reserva.mesaInfo?.numero} 
                    <small className="text-muted"> (Cap: {reserva.mesaInfo?.capacidad})</small>
                  </td>
                  <td>
                    <span className={getEstadoBadge(reserva.estado)}>
                      {reserva.estado.replace('_', ' ')}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => navigate(`/editar-reserva/${reserva.id}`)}
                    >
                      ✏️ Editar
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(reserva.id)}
                    >
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ReservasList;
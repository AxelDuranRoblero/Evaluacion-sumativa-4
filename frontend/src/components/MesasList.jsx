import { useState, useEffect } from 'react';
import { getMesas, createMesa, updateMesa, deleteMesa } from '../services/api';

function MesasList() {
  const [mesas, setMesas] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingMesa, setEditingMesa] = useState(null);
  const [formData, setFormData] = useState({ numero: '', capacidad: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMesas();
  }, []);

  const fetchMesas = async () => {
    try {
      setLoading(true);
      const response = await getMesas();
      setMesas(response.data);
    } catch (err) {
      alert('Error al cargar las mesas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingMesa) {
        await updateMesa(editingMesa.id, formData);
        alert('Mesa actualizada');
      } else {
        await createMesa(formData);
        alert('Mesa creada');
      }
      setShowForm(false);
      setEditingMesa(null);
      setFormData({ numero: '', capacidad: '' });
      fetchMesas();
    } catch (err) {
      alert('Error al guardar: ' + (err.response?.data?.numero || err.response?.data?.capacidad || 'Error desconocido'));
    }
  };

  const handleEdit = (mesa) => {
    setEditingMesa(mesa);
    setFormData({ numero: mesa.numero, capacidad: mesa.capacidad });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar esta mesa?')) {
      try {
        await deleteMesa(id);
        fetchMesas();
      } catch (err) {
        alert('No se puede eliminar. Puede tener reservas asociadas.');
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingMesa(null);
    setFormData({ numero: '', capacidad: '' });
  };

  if (loading) return <div className="text-center mt-5">Cargando...</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Gestión de Mesas</h2>
        {!showForm && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            ➕ Nueva Mesa
          </button>
        )}
      </div>

      {showForm && (
        <div className="card mb-4">
          <div className="card-body">
            <h5>{editingMesa ? 'Editar Mesa' : 'Nueva Mesa'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Número de Mesa *</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.numero}
                    onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Capacidad (1-15) *</label>
                  <input
                    type="number"
                    className="form-control"
                    min="1"
                    max="15"
                    value={formData.capacidad}
                    onChange={(e) => setFormData({ ...formData, capacidad: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">
                  {editingMesa ? 'Actualizar' : 'Crear'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="row">
        {mesas.map((mesa) => (
          <div key={mesa.id} className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">🪑 Mesa {mesa.numero}</h5>
                <p className="card-text">
                  <strong>Capacidad:</strong> {mesa.capacidad} personas
                </p>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => handleEdit(mesa)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(mesa.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {mesas.length === 0 && (
        <div className="alert alert-info">No hay mesas registradas</div>
      )}
    </div>
  );
}

export default MesasList;
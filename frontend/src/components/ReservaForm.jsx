import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createReserva, updateReserva, getReserva, getMesas } from '../services/api';

function ReservaForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mesas, setMesas] = useState([]);
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    fechaReserva: '',
    hora: '',
    cantidadPersonas: 1,
    estado: 'RESERVADO',
    mesa: '',
    observacion: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMesas();
    if (id) {
      fetchReserva();
    }
  }, [id]);

  const fetchMesas = async () => {
    try {
      const response = await getMesas();
      setMesas(response.data);
    } catch (err) {
      console.error('Error al cargar mesas:', err);
    }
  };

  const fetchReserva = async () => {
    try {
      const response = await getReserva(id);
      setFormData(response.data);
    } catch (err) {
      alert('Error al cargar la reserva');
      navigate('/');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    if (!formData.telefono.trim()) newErrors.telefono = 'El teléfono es obligatorio';
    if (!formData.fechaReserva) newErrors.fechaReserva = 'La fecha es obligatoria';
    if (!formData.hora) newErrors.hora = 'La hora es obligatoria';
    if (!formData.mesa) newErrors.mesa = 'Debe seleccionar una mesa';
    if (formData.cantidadPersonas < 1 || formData.cantidadPersonas > 15) {
      newErrors.cantidadPersonas = 'Debe ser entre 1 y 15 personas';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      if (id) {
        await updateReserva(id, formData);
        alert('Reserva actualizada exitosamente');
      } else {
        await createReserva(formData);
        alert('Reserva creada exitosamente');
      }
      navigate('/');
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        alert('Error al guardar: ' + JSON.stringify(err.response.data));
      } else {
        alert('Error al guardar la reserva');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3>{id ? 'Editar Reserva' : 'Nueva Reserva'}</h3>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Nombre del Cliente *</label>
              <input
                type="text"
                className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
              />
              {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Teléfono *</label>
              <input
                type="text"
                className={`form-control ${errors.telefono ? 'is-invalid' : ''}`}
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
              />
              {errors.telefono && <div className="invalid-feedback">{errors.telefono}</div>}
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Fecha de Reserva *</label>
              <input
                type="date"
                className={`form-control ${errors.fechaReserva ? 'is-invalid' : ''}`}
                name="fechaReserva"
                value={formData.fechaReserva}
                onChange={handleChange}
              />
              {errors.fechaReserva && <div className="invalid-feedback">{errors.fechaReserva}</div>}
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Hora *</label>
              <input
                type="time"
                className={`form-control ${errors.hora ? 'is-invalid' : ''}`}
                name="hora"
                value={formData.hora}
                onChange={handleChange}
              />
              {errors.hora && <div className="invalid-feedback">{errors.hora}</div>}
            </div>
          </div>

          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Cantidad de Personas *</label>
              <input
                type="number"
                className={`form-control ${errors.cantidadPersonas ? 'is-invalid' : ''}`}
                name="cantidadPersonas"
                min="1"
                max="15"
                value={formData.cantidadPersonas}
                onChange={handleChange}
              />
              {errors.cantidadPersonas && (
                <div className="invalid-feedback">{errors.cantidadPersonas}</div>
              )}
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Mesa *</label>
              <select
                className={`form-select ${errors.mesa ? 'is-invalid' : ''}`}
                name="mesa"
                value={formData.mesa}
                onChange={handleChange}
              >
                <option value="">Seleccione una mesa</option>
                {mesas.map((mesa) => (
                  <option key={mesa.id} value={mesa.id}>
                    Mesa {mesa.numero} (Capacidad: {mesa.capacidad})
                  </option>
                ))}
              </select>
              {errors.mesa && <div className="invalid-feedback">{errors.mesa}</div>}
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Estado *</label>
              <select
                className="form-select"
                name="estado"
                value={formData.estado}
                onChange={handleChange}
              >
                <option value="RESERVADO">Reservado</option>
                <option value="COMPLETADA">Completada</option>
                <option value="ANULADA">Anulada</option>
                <option value="NO_ASISTEN">No Asisten</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Observaciones</label>
            <textarea
              className="form-control"
              name="observacion"
              rows="3"
              value={formData.observacion || ''}
              onChange={handleChange}
              placeholder="Observaciones adicionales (opcional)"
            />
          </div>

          <div className="d-flex gap-2">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Guardando...' : id ? 'Actualizar' : 'Crear'} Reserva
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/')}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ReservaForm;
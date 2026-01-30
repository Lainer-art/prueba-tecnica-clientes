import { useState, useEffect } from 'react';

const ClienteForm = ({ clienteEdit, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    documento: '',
    correo: '',
    estado: 'ACTIVO'
  });
  const [errores, setErrores] = useState([]);

  // Si estamos editando, cargamos los datos del cliente [cite: 53]
  useEffect(() => {
    if (clienteEdit) {
      setFormData(clienteEdit);
    }
  }, [clienteEdit]);

  const validar = () => {
    const err = [];
    if (formData.nombre.length < 3) err.push("El nombre debe tener mínimo 3 caracteres"); 
    if (!/^\d+$/.test(formData.documento) || formData.documento.length < 6) {
      err.push("El documento debe ser solo números y mínimo 6 dígitos"); 
    }
    const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correoRegex.test(formData.correo)) err.push("Correo inválido"); 
    
    setErrores(err);
    return err.length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validar()) {
      onSave(formData);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '20px', borderRadius: '8px' }}>
      <h3>{clienteEdit ? 'Editar Cliente' : 'Nuevo Cliente'}</h3>
      
      {/* Mostrar mensajes de error de UX [cite: 57] */}
      {errores.map((error, i) => (
        <p key={i} style={{ color: 'red', fontSize: '0.8rem' }}>{error}</p>
      ))}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Nombre: </label>
          <input 
            type="text" 
            value={formData.nombre} 
            onChange={(e) => setFormData({...formData, nombre: e.target.value})} 
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Documento: </label>
          <input 
            type="text" 
            value={formData.documento} 
            onChange={(e) => setFormData({...formData, documento: e.target.value})} 
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Correo: </label>
          <input 
            type="email" 
            value={formData.correo} 
            onChange={(e) => setFormData({...formData, correo: e.target.value})} 
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Estado: </label>
          <select 
            value={formData.estado} 
            onChange={(e) => setFormData({...formData, estado: e.target.value})}
          >
            <option value="ACTIVO">ACTIVO</option>
            <option value="INACTIVO">INACTIVO</option>
          </select>
        </div>
        
        <button type="submit" style={{ backgroundColor: '#28a745', color: 'white', padding: '5px 15px' }}>
          Guardar
        </button>
        <button type="button" onClick={onCancel} style={{ marginLeft: '10px' }}>
          Cancelar
        </button>
      </form>
    </div>
  );
};

export default ClienteForm;
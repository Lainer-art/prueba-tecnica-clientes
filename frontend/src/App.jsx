import { useState, useEffect } from 'react';
import axios from 'axios';
import ClienteForm from './ClienteForm';
import './App.css'; // Asegúrate de haber creado este archivo con los estilos anteriores

function App() {
  const [clientes, setClientes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [error, setError] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [clienteAEditar, setClienteAEditar] = useState(null);

  // URL de la API configurada para el backend [cite: 33, 48]
  const API_URL = "http://localhost:3000/api/clientes";

  // Cargar la lista inicial de clientes al montar el componente [cite: 51]
  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    try {
      const res = await axios.get(API_URL);
      setClientes(res.data);
      setError(null);
    } catch (err) {
      setError("No se pudo conectar con el servidor. Verifica que el Backend esté corriendo.");
    }
  };

  // Función para crear o actualizar un cliente [cite: 36, 37, 52, 53]
  const guardarCliente = async (datos) => {
    try {
      if (datos.id) {
        // Petición PUT para editar [cite: 37]
        await axios.put(`${API_URL}/${datos.id}`, datos);
      } else {
        // Petición POST para crear [cite: 36]
        await axios.post(API_URL, datos);
      }
      fetchClientes(); // Actualiza la lista en tiempo real [cite: 92]
      setMostrarFormulario(false);
      setClienteAEditar(null);
      alert("¡Éxito! Operación realizada correctamente."); 
    } catch (err) {
      // Manejo de errores controlados (como documento duplicado) [cite: 43, 57]
      const mensaje = err.response?.data?.message || "Error al procesar la solicitud";
      alert(mensaje);
    }
  };

  // Función para eliminar con confirmación de seguridad [cite: 38, 54]
  const eliminarCliente = async (id) => {
    if (window.confirm("¿Está seguro de que desea eliminar este cliente? Esta acción no se puede deshacer.")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchClientes();
        alert("Cliente eliminado con éxito."); 
      } catch (err) {
        alert("Hubo un error al intentar eliminar el registro.");
      }
    }
  };

  // Lógica de filtrado en tiempo real por nombre o documento 
  const clientesFiltrados = clientes.filter(c => 
    c.nombre.toLowerCase().includes(busqueda.toLowerCase()) || 
    c.documento.includes(busqueda)
  );

  return (
    <div className="container">
      <header className="header">
        <h1>Gestor de Clientes</h1>
      </header>
      
      {error && <div className="error-message">{error}</div>}

      {/* Formulario que se muestra para crear o editar [cite: 52, 53] */}
      {mostrarFormulario && (
        <div className="modal-overlay">
          <ClienteForm 
            clienteEdit={clienteAEditar}
            onSave={guardarCliente}
            onCancel={() => { setMostrarFormulario(false); setClienteAEditar(null); }}
          />
        </div>
      )}

      <div className="actions-header">
        <input 
          type="text" 
          className="search-input"
          placeholder="Buscar por nombre o documento..." 
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <button 
          className="btn btn-success" 
          onClick={() => { setClienteAEditar(null); setMostrarFormulario(true); }}
        >
          + Nuevo Cliente
        </button>
      </div>

      {/* Contenedor con scroll lateral para diseño responsive  */}
      <div className="table-container">
        <table className="client-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Documento</th>
              <th>Correo</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientesFiltrados.length > 0 ? (
              clientesFiltrados.map(cliente => (
                <tr key={cliente.id}>
                  <td>{cliente.nombre}</td>
                  <td>{cliente.documento}</td>
                  <td>{cliente.correo}</td>
                  <td>
                    <span className={`status-badge ${cliente.estado.toLowerCase()}`}>
                      {cliente.estado}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="btn btn-primary btn-sm"
                      onClick={() => { setClienteAEditar(cliente); setMostrarFormulario(true); }}
                    >
                      Editar
                    </button>
                    <button 
                      className="btn btn-danger btn-sm"
                      style={{ marginLeft: '8px' }}
                      onClick={() => eliminarCliente(cliente.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>
                  No se encontraron clientes.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
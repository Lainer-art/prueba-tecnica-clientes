
const pool = require('../config/db');

// Validaciones auxiliares
const validarCliente = (nombre, documento, correo) => {
    const errores = [];
    
    // Nombre: mínimo 3 caracteres [cite: 40]
    if (!nombre || nombre.length < 3) {
        errores.push("El nombre debe tener al menos 3 caracteres.");
    }

    // Documento: solo números y mínimo 6 dígitos [cite: 41]
    const documentoRegex = /^\d+$/;
    if (!documento || !documentoRegex.test(documento) || documento.length < 6) {
        errores.push("El documento debe ser numérico y tener al menos 6 dígitos.");
    }

    // Correo: formato válido [cite: 42]
    const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correo || !correoRegex.test(correo)) {
        errores.push("El correo electrónico no es válido.");
    }

    return errores;
};

// 1. Listar clientes [cite: 33]
const getClientes = async (req, res) => {
    try {
        // Ordenamos por fecha de actualización para ver los cambios recientes primero
        const [rows] = await pool.query('SELECT * FROM clientes ORDER BY updated_at DESC');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener clientes', error });
    }
};

// 2. Obtener cliente por ID [cite: 34]
const getClienteById = async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await pool.query('SELECT * FROM clientes WHERE id = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Cliente no encontrado' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: 'Error del servidor' });
    }
};

// 3. Crear cliente [cite: 36]
const createCliente = async (req, res) => {
    const { nombre, documento, correo, estado } = req.body;

    // Ejecutar validaciones antes de tocar la BD
    const errores = validarCliente(nombre, documento, correo);
    if (errores.length > 0) {
        return res.status(400).json({ message: 'Datos inválidos', errores });
    }

    try {
        const [result] = await pool.query(
            'INSERT INTO clientes (nombre, documento, correo, estado) VALUES (?, ?, ?, ?)',
            [nombre, documento, correo, estado || 'ACTIVO']
        );
        res.status(201).json({ id: result.insertId, nombre, documento, correo });
    } catch (error) {
        // Manejo de documento duplicado [cite: 43]
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: 'El documento ya está registrado.' });
        }
        res.status(500).json({ message: 'Error al crear cliente', error });
    }
};

// 4. Editar cliente [cite: 37]
const updateCliente = async (req, res) => {
    const { id } = req.params;
    const { nombre, documento, correo, estado } = req.body;

    const errores = validarCliente(nombre, documento, correo);
    if (errores.length > 0) {
        return res.status(400).json({ message: 'Datos inválidos', errores });
    }

    try {
        const [result] = await pool.query(
            'UPDATE clientes SET nombre = ?, documento = ?, correo = ?, estado = ? WHERE id = ?',
            [nombre, documento, correo, estado, id]
        );

        if (result.affectedRows === 0) return res.status(404).json({ message: 'Cliente no encontrado' });
        
        res.json({ message: 'Cliente actualizado correctamente' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: 'El documento ya pertenece a otro cliente.' });
        }
        res.status(500).json({ message: 'Error al actualizar' });
    }
};

// 5. Eliminar cliente [cite: 38]
const deleteCliente = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM clientes WHERE id = ?', [id]);
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Cliente no encontrado' });
        res.json({ message: 'Cliente eliminado' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar' });
    }
};

module.exports = { getClientes, getClienteById, createCliente, updateCliente, deleteCliente };
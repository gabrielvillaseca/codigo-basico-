// 1. Estructura de datos inicial [cite: 18, 19]
let usuarios = [
    { nombre: "Juan", edad: 30, rol: "Administrador", activo: true }
];

// 2. Función para mostrar usuarios en el DOM [cite: 28, 57]
function mostrarUsuarios() {
    const tabla = document.getElementById("listaUsuarios");
    const filtro = document.getElementById("filtroRol").value;
    
    // Limpiar tabla antes de actualizar [cite: 52]
    tabla.innerHTML = "";

    // Aplicar filtro si es necesario [cite: 42, 48]
    const usuariosFiltrados = usuarios.filter(u => {
        return filtro === "Todos" || u.rol === filtro;
    });

    usuariosFiltrados.forEach((usuario, index) => {
        const fila = document.createElement("tr"); // [cite: 50]

        fila.innerHTML = `
            <td>${usuario.nombre}</td>
            <td>${usuario.edad}</td>
            <td>${usuario.rol}</td>
            <td>${usuario.activo ? 'Activo' : 'Inactivo'}</td>
            <td>
                <button onclick="cambiarEstado(${index})">Alternar Estado</button>
            </td>
        `;
        
        tabla.appendChild(fila); // [cite: 51]
    });
}

// 3. Función para agregar un nuevo usuario [cite: 35, 56]
function agregarUsuario() {
    const nombre = document.getElementById("nombre").value;
    const edad = parseInt(document.getElementById("edad").value);
    const rol = document.getElementById("rol").value;

    // Validación básica [cite: 14, 15, 16, 60]
    if (nombre === "" || isNaN(edad) || edad <= 0) {
        alert("Por favor, complete todos los campos correctamente.");
        return;
    }

    const nuevoUsuario = {
        nombre: nombre,
        edad: edad,
        rol: rol,
        activo: true
    };

    usuarios.push(nuevoUsuario);
    
    // Limpiar campos y actualizar vista [cite: 52]
    document.getElementById("nombre").value = "";
    document.getElementById("edad").value = "";
    mostrarUsuarios();
}

// 4. Función para cambiar estado (Activo/Inactivo) [cite: 37, 59]
function cambiarEstado(index) {
    usuarios[index].activo = !usuarios[index].activo;
    mostrarUsuarios();
}

// Carga inicial
mostrarUsuarios();
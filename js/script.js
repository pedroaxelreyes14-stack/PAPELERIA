// --------------------------
// Funciones para Realizar Venta
// --------------------------
function cargarPrecioProducto(sel) {
    const precio = sel.options[sel.selectedIndex].dataset.precio || 0;
    sel.parentElement.querySelector('.precio-prod').value = precio;
    calcularTotal();
}

function cargarPrecioServicio(sel) {
    const precio = sel.options[sel.selectedIndex].dataset.precio || 0;
    sel.parentElement.querySelector('.precio-serv').value = precio;
    calcularTotal();
}

function agregarProducto() {
    const filaOriginal = document.querySelector('#bloque_prod .fila');
    if (!filaOriginal) return;
    const nuevaFila = filaOriginal.cloneNode(true);
    nuevaFila.querySelector('select').value = "";
    nuevaFila.querySelector('input[name="cant_prod[]"]').value = 1;
    nuevaFila.querySelector('.precio-prod').value = 0;
    document.getElementById('bloque_prod').appendChild(nuevaFila);
}

function agregarServicio() {
    const filaOriginal = document.querySelector('#bloque_serv .fila');
    if (!filaOriginal) return;
    const nuevaFila = filaOriginal.cloneNode(true);
    nuevaFila.querySelector('select').value = "";
    nuevaFila.querySelector('input[name="cant_serv[]"]').value = 1;
    nuevaFila.querySelector('.precio-serv').value = 0;
    document.getElementById('bloque_serv').appendChild(nuevaFila);
}

function quitarFila(boton) {
    const contenedor = boton.closest('div[id^="bloque_"]');
    if (contenedor && contenedor.querySelectorAll('.fila').length > 1) {
        boton.parentElement.remove();
        calcularTotal();
    }
}

function calcularTotal() {
    let total = 0;
    document.querySelectorAll('#bloque_prod .fila').forEach(fila => {
        const cantidad = parseFloat(fila.querySelector('input[name="cant_prod[]"]')?.value) || 0;
        const precio = parseFloat(fila.querySelector('.precio-prod')?.value) || 0;
        total += cantidad * precio;
    });
    document.querySelectorAll('#bloque_serv .fila').forEach(fila => {
        const cantidad = parseFloat(fila.querySelector('input[name="cant_serv[]"]')?.value) || 0;
        const precio = parseFloat(fila.querySelector('.precio-serv')?.value) || 0;
        total += cantidad * precio;
    });
    const elementoTotal = document.getElementById('total');
    const inputTotal = document.getElementById('input_total');
    if (elementoTotal) elementoTotal.textContent = `Total: $${total.toFixed(2)} MXN`;
    if (inputTotal) inputTotal.value = total.toFixed(2);
}

// --------------------------
// Validación de Formularios
// --------------------------
function validarFormularioUsuario(e) {
    e.preventDefault();
    let valido = true;
    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const usuario = document.getElementById('usuario').value.trim();

    if (nombre === "") valido = false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) valido = false;
    if (!/^\d{10}$/.test(telefono)) valido = false;
    if (usuario === "") valido = false;

    mostrarMensaje(valido ? "✅ Usuario registrado correctamente" : "❌ Completa todos los campos correctamente", valido);
    return valido;
}

function validarFormularioProducto(e) {
    e.preventDefault();
    let valido = true;
    const nombre = document.getElementById('nombre_prod').value.trim();
    const precio = parseFloat(document.getElementById('precio').value);
    const stock = parseInt(document.getElementById('stock').value);

    if (nombre === "") valido = false;
    if (isNaN(precio) || precio <= 0) valido = false;
    if (isNaN(stock) || stock < 0) valido = false;

    mostrarMensaje(valido ? "✅ Producto registrado correctamente" : "❌ Completa todos los campos correctamente", valido);
    return valido;
}

// NUEVA validación para servicios
function validarFormularioServicio(e) {
    e.preventDefault();
    let valido = true;
    const nombre = document.getElementById('nombre_serv').value.trim();
    const precio = parseFloat(document.getElementById('precio_serv').value);
    const unidad = document.getElementById('unidad').value.trim();

    if (nombre === "") valido = false;
    if (isNaN(precio) || precio <= 0) valido = false;
    if (unidad === "") valido = false;

    mostrarMensaje(valido ? "✅ Servicio registrado correctamente" : "❌ Completa todos los campos correctamente", valido);
    return valido;
}

function mostrarMensaje(texto, esExito) {
    const contenedor = document.getElementById('mensaje');
    contenedor.textContent = texto;
    contenedor.className = `mensaje ${esExito ? 'exito' : 'error'}`;
    setTimeout(() => contenedor.textContent = "", 4000);
}

// --------------------------
// Asignar eventos al cargar la página
// --------------------------
window.addEventListener('load', () => {
    const formUsuario = document.getElementById('formUsuario');
    if (formUsuario) formUsuario.addEventListener('submit', validarFormularioUsuario);

    const formProducto = document.getElementById('formProducto');
    if (formProducto) formProducto.addEventListener('submit', validarFormularioProducto);

    const formServicio = document.getElementById('formServicio');
    if (formServicio) formServicio.addEventListener('submit', validarFormularioServicio);

    const formVenta = document.getElementById('formVenta');
    if (formVenta) {
        formVenta.addEventListener('submit', function(e) {
            e.preventDefault();
            const total = document.getElementById('input_total').value;
            if (parseFloat(total) > 0) {
                mostrarMensaje("✅ Venta registrada correctamente", true);
                formVenta.reset();
                calcularTotal();
            } else {
                mostrarMensaje("❌ Agrega al menos un producto o servicio", false);
            }
        });
    }
});
// Función para previsualizar la imagen seleccionada
function previsualizarImagen(input) {
    const vista = document.getElementById('vista_previa');
    vista.innerHTML = "";

    if (input.files && input.files[0]) {
        const lector = new FileReader();
        lector.onload = function(e) {
            const img = document.createElement('img');
            img.src = e.target.result;
            vista.appendChild(img);
        };
        lector.readAsDataURL(input.files[0]);
    } else {
        vista.textContent = "Vista previa de la imagen";
    }
}

// Validación del formulario
function validarFormularioProducto(e) {
    e.preventDefault();
    let valido = true;

    const nombre = document.getElementById('nombre_producto').value.trim();
    const precio = parseFloat(document.getElementById('precio_unitario').value);
    const stock = parseInt(document.getElementById('stock_actual').value);
    const unidad = document.getElementById('unidad_medida').value.trim();

    if (nombre === "") valido = false;
    if (isNaN(precio) || precio <= 0) valido = false;
    if (isNaN(stock) || stock < 0) valido = false;
    if (unidad === "") valido = false;

    const mensaje = document.getElementById('mensaje');
    if (valido) {
        mensaje.textContent = "✅ Producto registrado correctamente";
        mensaje.className = "mensaje exito";
        mensaje.style.display = "block";
        // Limpiar formulario después de 3 segundos
        setTimeout(() => {
            document.getElementById('formProducto').reset();
            document.getElementById('vista_previa').innerHTML = "Vista previa de la imagen";
            mensaje.style.display = "none";
        }, 3000);
    } else {
        mensaje.textContent = "❌ Completa todos los campos correctamente";
        mensaje.className = "mensaje error";
        mensaje.style.display = "block";
    }
}

// Asignar eventos al cargar la página
window.addEventListener('load', () => {
    const formProducto = document.getElementById('formProducto');
    if (formProducto) {
        formProducto.addEventListener('submit', validarFormularioProducto);
    }

    const inputImagen = document.getElementById('imagen');
    if (inputImagen) {
        inputImagen.addEventListener('change', function() {
            previsualizarImagen(this);
        });
    }
});
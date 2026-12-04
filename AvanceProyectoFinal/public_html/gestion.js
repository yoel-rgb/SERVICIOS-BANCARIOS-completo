/* ============================================================
   🏦 GESTIÓN BANCARIA DINÁMICA - BANCO DEX
   Archivo: gestion.js
   La tabla 2D inicia vacía y solo se llena al presionar "Mostrar"
   ============================================================ */

/* --- CLASE 1: ProductoGestion --- */
class ProductoGestion {
    constructor(id, nombre, tasa, tipo) {
        this.id = id;
        this.nombre = nombre;
        this.tasa = tasa;
        this.tipo = tipo;
    }
}

/* --- CLASE 2: BancoGestion (Arreglos 1D y 2D + localStorage) --- */
class BancoGestion {
    constructor() {
        const datosGuardados = localStorage.getItem('bancodex_productos');
        
        if (datosGuardados) {
            const arrayDatos = JSON.parse(datosGuardados);
            this.listaProductos = arrayDatos.map(p => new ProductoGestion(p.id, p.nombre, p.tasa, p.tipo));
        } else {
            this.listaProductos = [
                new ProductoGestion(1, "Cuenta Ahorro Fijo", 6.50, "Ahorro"),
                new ProductoGestion(2, "Tarjeta Gold Vino", 38.50, "Tarjeta"),
                new ProductoGestion(3, "Préstamo Personal", 14.20, "Crédito"),
                new ProductoGestion(4, "Cuenta Sueldo Express", 4.00, "Ahorro")
            ];
            this.guardarEnMemoria();
        }

        this.matrizTasas = [
            ["Ahorro", 3.00, 7.00],
            ["Crédito", 12.00, 25.00],
            ["Tarjeta", 35.00, 45.00]
        ];
    }

    guardarEnMemoria() {
        localStorage.setItem('bancodex_productos', JSON.stringify(this.listaProductos));
    }
}

/* --- CLASE 3: GestorCRUD (6 operaciones + Tabla 2D) --- */
class GestorCRUD {
    constructor(datos, bancoRef) {
        this.datos = datos;
        this.bancoRef = bancoRef;
    }

    // Dibujar Tabla 2D (ahora con opción de mostrar mensaje vacío)
    dibujarTabla2D(mostrarVacio = false) {
        const tabla = document.getElementById("tabla-resultado");
        if (!tabla) return;

        // Si no hay datos o se pide mostrar vacío
        if (this.datos.length === 0 || mostrarVacio) {
            tabla.innerHTML = `
                <thead>
                    <tr>
                        <th>Índice</th>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Tasa</th>
                        <th>Tipo</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td colspan="5" style="text-align:center; padding:20px; color:#999;">
                            📋 Presiona "Mostrar Todos los Productos" para ver los datos
                        </td>
                    </tr>
                </tbody>
            `;
            return;
        }

        let html = `
            <thead>
                <tr>
                    <th>Índice</th>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Tasa</th>
                    <th>Tipo</th>
                </tr>
            </thead>
            <tbody>
        `;

        for (let i = 0; i < this.datos.length; i++) {
            let p = this.datos[i];
            html += `
                <tr>
                    <td>[${i}]</td>
                    <td>${p.id}</td>
                    <td>${p.nombre}</td>
                    <td>${p.tasa}%</td>
                    <td>${p.tipo}</td>
                </tr>
            `;
        }

        html += `</tbody>`;
        tabla.innerHTML = html;
    }

    // 1. INSERTAR
    insertar(id, nombre, tasa, tipo) {
        const nuevo = new ProductoGestion(id, nombre, tasa, tipo);
        this.datos.push(nuevo);
        this.bancoRef.guardarEnMemoria();
        alert(`✅ Insertado: "${nombre}" | Total: ${this.datos.length} productos`);
    }

    // 2. BUSCAR
    buscar(idBuscado) {
        const encontrado = this.datos.find(p => p.id == idBuscado);
        if (encontrado) {
            alert(`🔍 Encontrado: "${encontrado.nombre}" | Tasa: ${encontrado.tasa}% | Tipo: ${encontrado.tipo}`);
        } else {
            alert(`❌ No existe producto con ID ${idBuscado}`);
        }
    }

    // 3. EDITAR
    editar(idBuscado, nuevaTasa) {
        const producto = this.datos.find(p => p.id == idBuscado);
        if (producto) {
            producto.tasa = nuevaTasa;
            this.bancoRef.guardarEnMemoria();
            alert(`✏️ Editado: "${producto.nombre}" | Nueva tasa: ${producto.tasa}%`);
        } else {
            alert(`❌ No existe producto con ID ${idBuscado}`);
        }
    }

    // 4. ELIMINAR
    eliminar(idBuscado) {
        const index = this.datos.findIndex(p => p.id == idBuscado);
        if (index !== -1) {
            const eliminado = this.datos.splice(index, 1)[0];
            this.bancoRef.guardarEnMemoria();
            alert(`🗑️ Eliminado: "${eliminado.nombre}" | Quedan: ${this.datos.length} productos`);
        } else {
            alert(`❌ No existe producto con ID ${idBuscado}`);
        }
    }

    // 5. ORDENAR
    ordenar() {
        this.datos.sort((a, b) => a.tasa - b.tasa);
        this.bancoRef.guardarEnMemoria();
        alert(`📊 Ordenado por tasa ascendente: ${this.datos[0].tasa}% → ${this.datos[this.datos.length - 1].tasa}%`);
    }

    // 6. MOSTRAR (ÚNICO que dibuja la tabla)
    mostrar() {
        this.dibujarTabla2D(false);
        alert(`📋 Mostrando ${this.datos.length} productos en la tabla 2D`);
    }
}

/* --- CONEXIÓN CON EL DOM --- */
document.addEventListener("DOMContentLoaded", function () {
    const miBanco = new BancoGestion();
    const miGestor = new GestorCRUD(miBanco.listaProductos, miBanco);

    // ⚠️ IMPORTANTE: Tabla vacía al cargar (no se dibuja automáticamente)
    miGestor.dibujarTabla2D(true);

    // Botón INSERTAR
    document.getElementById("btn-insertar").addEventListener("click", function () {
        const id = parseInt(document.getElementById("inp-id").value);
        const nombre = document.getElementById("inp-nombre").value;
        const tasa = parseFloat(document.getElementById("inp-tasa").value);
        const tipo = document.getElementById("inp-tipo").value;

        if (id && nombre && !isNaN(tasa) && tipo) {
            miGestor.insertar(id, nombre, tasa, tipo);
            document.getElementById("inp-id").value = "";
            document.getElementById("inp-nombre").value = "";
            document.getElementById("inp-tasa").value = "";
            document.getElementById("inp-tipo").value = "";
        } else {
            alert("⚠️ Completa todos los campos");
        }
    });

    // Botón BUSCAR
    document.getElementById("btn-buscar").addEventListener("click", function () {
        const id = document.getElementById("inp-buscar").value;
        if (id) miGestor.buscar(id);
        else alert("⚠️ Ingresa un ID");
    });

    // Botón EDITAR
    document.getElementById("btn-editar").addEventListener("click", function () {
        const id = document.getElementById("inp-editar-id").value;
        const tasa = parseFloat(document.getElementById("inp-editar-tasa").value);
        if (id && !isNaN(tasa)) {
            miGestor.editar(id, tasa);
            document.getElementById("inp-editar-id").value = "";
            document.getElementById("inp-editar-tasa").value = "";
        } else {
            alert("⚠️ Ingresa ID y nueva tasa");
        }
    });

    // Botón ELIMINAR
    document.getElementById("btn-eliminar").addEventListener("click", function () {
        const id = document.getElementById("inp-eliminar").value;
        if (id) {
            miGestor.eliminar(id);
            document.getElementById("inp-eliminar").value = "";
        } else {
            alert("⚠️ Ingresa un ID");
        }
    });

    // Botón ORDENAR
    document.getElementById("btn-ordenar").addEventListener("click", function () {
        miGestor.ordenar();
    });

    // Botón MOSTRAR (ÚNICO que llena la tabla)
    document.getElementById("btn-mostrar").addEventListener("click", function () {
        miGestor.mostrar();
    });
});
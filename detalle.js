function cargar() {
        let producto = localStorage.getItem("producto")
        let productojson = JSON.parse(producto)
        let parrafo = document.createElement("div")
        parrafo.id= "boxproducto"
        parrafo.innerHTML=`<h2 id="nombre">${productojson.nombre}</h2>
                        <img src="${productojson.imagen}" alt="" id="" width="200">
                        <p id="detalle">${productojson.descripcion}</p>
                        <h3 id="precio">$ ${productojson.precio}</h3>
                        <p id="stock">${productojson.stock}</p>
                        <div id="boxcontador">
                        <button id="btnrestar" onclick="restar()">-</button>
                        <button id="btnsumar" onclick="sumar()">+</button>
                        </div>`

        document.getElementById("boxproductos").appendChild(parrafo)
    
}
cargar()
function cargarCarrito() {

    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const contenedor = document.getElementById("boxproductos");

    contenedor.innerHTML = "";

    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <h2 style="text-align:center">
                🛒 Tu carrito está vacío
            </h2>
        `;
        return;
    }

    carrito.forEach(producto => {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("producto");

        tarjeta.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" class="imgproducto">

            <div class="producto-info">
                <h2>${producto.nombre}</h2>

                <h3 class="precio">
                    $${producto.precio.toFixed(2)}
                </h3>

                <p>
                    Stock disponible: ${producto.stock}
                </p>

                <button onclick="verdetalle(${producto.id})" class="btn-agregar">
                    Ver detalle
                </button>
            </div>
        `;

        contenedor.appendChild(tarjeta);
    });
}

cargarCarrito();

function verdetalle(id) {

    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const producto = carrito.find(p => p.id === id);

    if (!producto) return;

    localStorage.setItem(
        "productoSeleccionado",
        JSON.stringify(producto)
    );

    window.location.href = "detalle.html";
}









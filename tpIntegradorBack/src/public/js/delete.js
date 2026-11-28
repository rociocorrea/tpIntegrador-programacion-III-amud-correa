const urlBase = "http://localhost:3000";
const contenedorProducto = document.getElementById("contenedor-producto");
const getProductForm = document.getElementById("product-form");
const updateProductForm = document.getElementById("update-form");
const errorContainer = document.getElementById("errors");
const limiteCaracteres = 30;

let productIdFound = null;

getProductForm.addEventListener("submit", async (event) => {

    event.preventDefault();
    productIdFound = null;
    errorContainer.innerHTML = "";
    const idProd = event.target.idProduct.value.trim();

    if (!idProd) {
        return mostrarError("Ingresar Id válido");
    }

    try {
        const response = await fetch(`${urlBase}/api/products/${idProd}`);
        console.log(response); //Borrar

        const data = await response.json();

        if (!response.ok) {
            contenedorProducto.innerHTML = "";
            console.error(data.message);
            return mostrarError(data.message);
        }

        contenedorProducto.innerHTML = "";
        const producto = data.payload[0];
        productIdFound = idProd;

        renderizarProducto(producto);

    } catch (error) {
        console.error("Error al obtener producto: ", error);
        return mostrarError("Error de conexión con el servidor");
    }
});

async function eliminarProducto(id) {
    try {
        const response = await fetch(`${urlBase}/api/products/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            console.error(data.message);
            return mostrarError(data.message);
        }

        alert(data.message);
        contenedorProducto.innerHTML = "";

    } catch (error) {
        console.error("Error al eliminar producto: ", error);
        return mostrarError("Error de conexión con el servidor");
    }
}

function renderizarProducto(producto) {
    let htmlProductos = `
                    <div class="card-producto">
                        <img class="card-img" src="${producto.image}" alt="${producto.name}">
                            <h4 title="${producto.name}">${producto.name.length > limiteCaracteres ? `${producto.name.slice(0, limiteCaracteres)}...` : producto.name}</h4>
                            <p>$ ${producto.price}</p>
                            <p>Id: ${producto.id}</p>
                            <p>Estado: ${producto.active}</p>
                            <i id="btn-eliminar" class="fa-solid fa-trash-can iconos"></i>
                    </div>
                `;

    contenedorProducto.innerHTML = htmlProductos;
    const btnEliminar = document.getElementById("btn-eliminar");

    btnEliminar.addEventListener("click", async (event) => {

        if (!productIdFound) {
            return mostrarError("Ingresar Id válido");
        }

        const confirmacion = confirm("Está seguro que quiere eliminar el producto?");

        if (!confirmacion) {
            alert("Eliminación cancelada")
        }
        else {
            await eliminarProducto(productIdFound);
        }
    });
}

function armarError(mensaje) {
    return `<p class="error">${mensaje}</p>`;
}

function mostrarError(mensaje) {
    errorContainer.innerHTML = armarError(mensaje)
}

function mostrarListaErrores(array) {
    let htmlErrores = "";

    array.forEach(error => {
        htmlErrores += armarError(error);
    });

    errorContainer.innerHTML = htmlErrores;
}

// *********** Gestión de Lista de Compras *************/

// 1. Crea un arreglo vacío llamado 'listaDeCompras'
let listaDeCompras = [];
// 2. Implementa una función agregarProducto(producto) que agregue un nuevo producto al final de la lista.
const agregarProducto = (producto) => {
    // 5. Asegúrate de que no haya productos duplicados en la lista.
    if (!listaDeCompras.includes(producto)){
        listaDeCompras.push(producto);
        console.log(`${producto} agregado a la lista.`);
    } else {
        console.log(`El producto "${producto}" ya está en la lista.`);
    }
};

// 3. Implementa una función eliminarProducto(producto) que elimine un producto de la lista.
const eliminarProducto = (producto) => {
    listaDeCompras = listaDeCompras.filter(item => item !== producto);
    console.log(`${producto} eliminado de la lista`);
};

// 4. Implementa una función mostrarLista() que imprima todos los productos de la lista.
const mostrarLista = () => {
    console.log("---- Mi Lista de Compras ----");
    if (listaDeCompras.length === 0) {
        console.log("La lista de compras se encuentra vacía")
    } else {
        listaDeCompras.forEach((item, index) =>{
            console.log(`${index + 1}. ${item}`);
        });
    }
};

// 6. Puedes usar arrow functions para la funcionalidad solicitada así como otras características del estandar ECMAScript.

// Agregando productos
agregarProducto("Agua de coco");
agregarProducto("Aguacates");
agregarProducto("Quesillo");
agregarProducto("Aguacates");  //Agregando otra vez Aguacates
console.log("***********************");

// Mostrando la lista de productos
mostrarLista();
console.log("***********************");

// Eliminando productos
eliminarProducto("Agua de coco")
console.log("***********************");

// Mostrando la lista de productos por segunda vez
mostrarLista();
console.log("***********************");


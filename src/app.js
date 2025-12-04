// Este script contiene la función de suma y la lógica de ejecución simple.

/**
 * Función que suma dos números.
 * Muestra el resultado de la operación en la consola.
 * @param {number} a El primer número a sumar.
 * @param {number} b El segundo número a sumar.
 * @returns {number} El resultado de la suma.
 */
function sumar(a, b) {
    // Realiza la operación de suma
    const resultado = a + b;
    
    // Muestra el resultado de la suma en la consola, como se solicitó
    console.log(`Resultado de la suma: ${resultado}`);
    
    return resultado;
}

// --- Lógica de ejecución ---

// Llama a la función con valores de ejemplo
sumar(45, 12); 

// Función requerida: agregarItem
const agregarItem = (texto) => {
    const lista = document.getElementById('lista');
    if (lista) {
        const nuevoItem = document.createElement('li');
        nuevoItem.textContent = texto;
        lista.appendChild(nuevoItem);
    }
};

// Muestra el mensaje de estado final
console.log("App lista");
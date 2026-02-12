// Mensaje inicial
window.alert("Para el conjunto de los enteros. Adivine el número del 1 al 10. Tienes 3 oportunidades");

// Paso 1: Número aleatorio entre 1 y 10
let numAzar = (Math.floor(Math.random() * 10)) + 1;

// Paso 2: Lista para guardar números ya elegidos
let lista = [];

// Función para revisar si el número ya fue elegido
function revisarLista(lista, numero) {
    if (lista.length === 0) {
        lista.push(numero);
        return true;
    }
    for (let i = 0; i < lista.length; i++) {
        if (lista[i] == numero) {
            window.alert("Ya has elegido este número.");
            return false;
        } else if (i == (lista.length - 1) && lista[i] != numero) {
            lista.push(numero);
            return true;
        }
    }
}

// Paso 3: Ciclo de intentos (máximo 3)
for (let i = 0; i < 3; i++) {
    let verificador = 0;
    let contador = i + 1;

    while (verificador == 0) {
        let num = parseInt(prompt("Intento número " + contador + ":"));

        // Validación de rango
        if (num > 10) {
            window.alert("El número es mayor que 10");
        } else if (num <= 0) {
            window.alert("El número es menor o igual que 0");
        } else {
            // Revisar si ya fue elegido y comparar con el número aleatorio
            if (num == numAzar && revisarLista(lista, num) === true) {
                window.alert("¡Has acertado!");
                document.write("GANASTE!");
                i = 3; // Forzar salida del ciclo for
                verificador = 1;
            } else if (num != numAzar && revisarLista(lista, num) === true) {
                window.alert("No has acertado!");
                if (i == 2) {
                    document.write("Se acabaron los intentos");
                    document.write("<br/>El número era " + numAzar);
                    verificador = 1;
                } else {
                    verificador = 1;
                }
            }
        }
    }
}
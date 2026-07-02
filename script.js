function calcular() {
    const inputElement = document.getElementById('numeroInput');
    const resultadoDiv = document.getElementById('resultado');
    
    
    const numero = Number(inputElement.value);

    if (inputElement.value.trim() === "" || isNaN(numero) || numero < 0 || !Number.isInteger(numero)) {
        resultadoDiv.textContent = "⚠️ Ingresa un número entero positivo.";
        resultadoDiv.className = "error";
        resultadoDiv.style.display = "block";
        return;
    }
    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }


    resultadoDiv.textContent = `El factorial de ${numero} es ${factorial}`;
    resultadoDiv.className = "exito";
    resultadoDiv.style.display = "block";
}
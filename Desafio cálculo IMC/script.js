document.getElementById('calcular').addEventListener('click', function() {
    const nome = document.getElementById('nome').value;
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const genero = document.querySelector('input[name="genero"]:checked') ? document.querySelector('input[name="genero"]:checked').value : null;
    const resultado = document.getElementById('resultado');

    if (!nome || isNaN(peso) || isNaN(altura) || !genero) {
        resultado.textContent = 'Por favor, preencha todos os campos corretamente.';
        return;
    }

    const imc = peso / (altura * altura);
    let classificacao = '';

    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
    } else if (imc < 24.9) {
        classificacao = 'Peso normal';
    } else if (imc < 29.9) {
        classificacao = 'Sobrepeso';
    } else {
        classificacao = 'Obesidade';
    }

    resultado.textContent = `${nome}, seu IMC é ${imc.toFixed(2)} (${classificacao}).`;
});
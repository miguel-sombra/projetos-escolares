function calcularIMC() {
    const peso= parseFloat(document.getElementById('peso').value);
    const altura= parseFloat(document.getElementById('altura').value);
    const imc= peso/(altura*altura);

    const IMCfinal= document.getElementById('IMCfinal');
    IMCfinal.innerHTML= "Seu IMC é: " + imc.toFixed(2);

if (imc < 18.5) {
    document.getElementById('mensagem').innerText = 
    "Você está abaixo do peso. Procure um médico.";

    document.getElementById('imagemIMC').src =
    "abaixo.png"
}
else if (imc >= 18.5 && imc <= 24.9) {
    document.getElementById('mensagem').innerText =
    "Você está no peso ideal. Parabéns!";

    document.getElementById('imagemIMC').src =
    "normal.png";
}
else if (imc >= 25 && imc <= 29.9) {
    document.getElementById('mensagem').innerText =
    "Você está acima do peso. Procure um médico.";

    document.getElementById('imagemIMC').src =
    "sobrepeso.png";
}
else if (imc >= 30 && imc <= 34.9) {
    document.getElementById('mensagem').innerText =
    "Você possui Obesidade grau I. Por poder se agravar. procure tratamento já!";

    document.getElementById('imagemIMC').src =
    "grau1.png";
}
else if (imc >= 35 && imc <= 39.9) {
    document.getElementById('mensagem').innerText =
    "Você possui Obesidade grau II. Busque tratamento o quanto antes!";

    document.getElementById('imagemIMC').src =
    "grau2.png";
}
else if (imc >= 40) {
    document.getElementById('mensagem').innerText =
    "Você possui Obesidade grau III. Procure ajuda agora!";

    document.getElementById('imagemIMC').src =
    "grau3.png";
}
}
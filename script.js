function questão1() {
    let ce = parseFloat(prompt("Digite uma temperatura em Celsius:"));
    let fa = (ce*9/5) + 32;
    alert("A temperatura em Fahrenheit é: " + fa);
}

function questão2() {
    let number = parseFloat(prompt("Digite um número:"));
    if (number > 0) {
        alert("O número é positivo.");
    } else if (number < 0) {
        alert("O número é negativo.");
    } else {
        alert("O número é zero.");
    }
}

function questão3() {
    let raio = parseFloat(prompt("Digite o valor do raio da circunferência:"));
    let area = 3.14 * (raio * raio);
    alert("A área da circunferência é: " + area);
}

function questão4() {
    let x = prompt("Digite um texto: ");
    let num_letras = x.split(" ").length;
    alert("O texto tem " + num_letras + " palavras.");
}

function questão5() {
    let num1 = parseFloat(prompt("Digite o primeiro número:"));
    let num2 = parseFloat(prompt("Digite o segundo número:"));
    let aleatorio = (Math.floor(Math.random() * (num1 - num2 + 1) + num2));
    alert("O número aleatório é: " + aleatorio);
}

function questão6(){
    let texto = prompt("digite um texto para separar as palavras com letras maiusculas:");
    let palavras = texto.split(" ");
    let lista_palavras = [];

    palavras.forEach(palavra => {
        if (palavra[0] === palavra[0].toUpperCase() ) {
            lista_palavras.push(palavra);
        }

    });
    alert("As palavras com letras maiusculas são: " + lista_palavras);
}

function questão7() {
    let entrada= prompt("Digite os numeros");
    
    let numeros = entrada.split(" ").map(num => parseFloat(num));
    
    let soma = 0;
    
    numeros.forEach(num => {
        soma += num;
    });
    
    let media = soma / numeros.length;
    alert("A média dos números é: " + media);
}

function questão8() {
    let texto = prompt("Digite o texto");

    let palavra_antiga = prompt("Digite a palavra que deseja substituir:");
    let palavra_nova = "palavra";

    alert("O novo texto é: " + texto.replaceAll(palavra_antiga, palavra_nova));
    
}

function questão9() {
    
}
let amigos = [];

function adicionarAmigo() {
    let input = document.getElementById("amigo");
    let nome = input.value;

    if (nome === "") {
        alert("Por favor, insira um nome!")
        return;
    }
    
    amigos.push(nome);
    input.value = "";
}

function atualizarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
}

for (let contador = 0; contador < amigos.length; contador++) {
    let li = document.createElement("li");
    li.textContent = amigos[contador];
    lista.appendChild(li);
}

function sortearAmigo() {
    let resultadoSorteio = document.getElementById("resultado");
    
    if (amigos.length === 0) {
        alert("Não há amigos para sortear.");
        return;
    }
    
    let contadorAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[contadorAleatorio];

    resultadoSorteio.innerHTML = `O amigo sorteado é: ${amigoSorteado}`;
}
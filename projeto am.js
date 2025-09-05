//o principal objetivo deste desafio é  frotalecer suas habilidades em lógica de programação 

let amigo[]


//Função para exibir a lista de amigos na tela
function atualizarLista() {
   // Obter o elemento da lista (<ul>)
    const listaUI = documento. getElementById('listaAmigos');

    //Limpar a lista existente para evitar duplicados
    listaUI.innerHTML = '';

    //Percorrer o array de amigos
    for (let i = 0; i < amigos.length; i++) {
        //Criar um elemento de lista (<li>) para cada amigo
        const amigoElemento = documento. createElement('li');
        amigoElemento.textContent = amigos[i];
        
        //Adicionar o <li> criado à lista <ul> na tela
        listaUI. appendChild(amigoElemento);
    }
}


//Função para adicionar amigos
function adicionarAmigo() {
    //Capturar o valor do campo de entrada
    const campoNome = documento. getElementById('amigo');
    const nomeAmigo = campoNome.value. aparar();

   // Validar a entrada (campo não vazio)
    if (nomeAmigo === '') {
        alert("Por favor, insira um nome.");
        retornar;
    }

    //Validação extra: Nomes duplicados
    if (amigos.map(amigo => amigo.toLowerCase()). includes(nomeAmigo.para Minúsculas())) {
        alert("Este nome já foi adicionado! Por favor, insira um nome diferente.");
        campoNome.value = '';
        retornar;
    }

   // Atualizar o array de amigos
 amigos. push(nomeAmigo);
    
    //Chama a função para atualizar a tela após adicionar.
    atualizarLista();

   // Limpar o campo de entrada
    campoNome.value = '';
    campoNome. foco();
}


//Função para sortear um amigo
function sortearAmigo() {
    //Validar que há amigos disponíveis (pelo menos 2 para um sorteio)
    if (amigos.length < 2) {
        alert('Adicione pelo menos 2 amigos para realizar o sorteio.');
        retornar;
    }

   // Gerar um índice aleatório
    const indiceSorteado = Math. piso (matemática.random() * amigos.length);
    
   // Obter o nome sorteado
    const amigoSorteado = amigos[indiceSorteado];

    //Mostrar o resultado
    const resultadoUI = document. getElementById('resultado');
    resultadoUI.innerHTML = '<p class="resultado-sorteio">O amigo secreto sorteado é: <strong>${amigoSorteado}!</strong></p>';
}


//FUNÇÃO EXTRA: Reiniciar o jogo
//função reiniciar() {
   // Limpa o array de amigos
    amigos = [];
    
    //Limpa o resultado do sorteio
    documento. getElementById('resultado').innerHTML = '';
    
    //Limpa o campo de input
    documento. getElementById('amigo').value = '';

   // Chama a função de atualização para garantir que a lista na tela fique vazia.
    atualizarLista();
}

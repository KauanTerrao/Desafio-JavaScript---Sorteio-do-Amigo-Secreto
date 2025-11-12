// Lista para armazenar os nomes dos participantes
let listaDeNomes = [];

/** Descrição da função:
 * 
 * Recebe o nome do amigo secreto a partir do campo, verifica se o nome é vazio ou já
 * 
 * existe na lista `listaDeNomes`. Se não existir, inclui o nome.
 * 
 * e inclui o nome na exibição da lista de amigos.
 * 
 * @param {void} | Não aplicável
 * @returns {void} | Não há retorno
 */
function adicionar() {
    let nomeDoAmigo = document.getElementById('nome-amigo');
    let listaAmigos = document.getElementById('lista-amigos');
    // Verifica se o campo está vazio
    if (nomeDoAmigo.value.trim() === "") {
        alert('Por favor, insira um nome válido.');
        return; // evita adicionar vazio
    }
    // Verifica se o nome já existe na lista
    if (listaDeNomes.includes(nomeDoAmigo.value)) {
        alert('Nome já existe na lista!');
        return;
    } else {
        // Adiciona o nome à lista
        listaDeNomes.push(nomeDoAmigo.value);
        // limpa o campo após adicionar
        nomeDoAmigo.value = ""; 
    }
    // Atualiza a exibição da lista de amigos
    listaAmigos.innerText = listaDeNomes.join(" - ");
}
/** Descrição da função:
 * 
 * Coleta os objetos DOM das listas de amigos e resultados, 
 * 
 * limpa a lista de nomes e atualiza as exibições para refletir a lista vazia.
 * 
 * @param {void} | Não aplicável
 * @returns {void} | Não há retorno
 */
 function reiniciar() {
    let listaAmigos = document.getElementById('lista-amigos');
    let listaResultado = document.getElementById('lista-sorteio');
    listaDeNomes.length = 0;
    listaAmigos.innerText = listaDeNomes;
    listaResultado.innerText = listaDeNomes;
 }
/** Descrição da função:
 * 
 * Recebe uma lista e embaralha seus elementos usando o algoritmo de Fisher-Yates.
 * 
 * @param {list} lista 
 * @returns {void} | Não há retorno
 */
function embaralhar(lista) {
    for (let i = lista.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lista[i], lista[j]] = [lista[j], lista[i]];
    }
}
/** Descrição da função:
 * 
 * Verifica se há pelo menos três nomes na lista `listaDeNomes`.
 * 
 * Embaralha a lista e atribui cada participante a um amigo secreto,
 * atualizando a exibição dos resultados.
 * 
 * @param {void} | Não aplicável
 * @returns {void} | Não há retorno
 */
function sortear() {
    // Verifica se há pelo menos três nomes na lista
    if (listaDeNomes.length < 3) {
        alert('Adicione pelo menos três nomes para sortear!');
        return;
    }
    // Cria uma cópia da lista e embaralha
    let sorteados = [...listaDeNomes];
    embaralhar(sorteados);
    let resultado = '';
    // Atribui cada participante a um amigo secreto
    for (let i = 0; i < sorteados.length; i++) {
        let amigo = sorteados[i];
        let amigoSecreto = sorteados[(i + 1) % sorteados.length];
        resultado += amigo + ' - ' + amigoSecreto + '\n';
    }
    // Atualiza a exibição dos resultados
    document.getElementById('lista-sorteio').innerText = resultado;
}
const visor = document.querySelector('#visor');


// Nao preciso de um escutador pois o atributo 'onclick' da tag button faz tipo:
// Ei girlll!! Apertaram-me aquiiiii!
// Basta o onlick ter o mesmo nome da funcao do JS!

function adicionar (valor) { // O valor tem o VALOR de dentro do botao
    visor.value += valor;
}

function limpar () {
    visor.vaule = '';
}
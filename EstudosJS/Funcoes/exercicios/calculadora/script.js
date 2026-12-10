const visor = document.querySelector('#visor');
const operador = document.querySelector('.operador');
const calcular = document.querySelector('.calcular');

// Nao preciso de um escutador pois o atributo 'onclick' da tag button faz tipo:
// Ei girlll!! Apertaram-me aquiiiii!
// Basta o onlick ter o mesmo nome da funcao do JS!

function adicionar(valor) { // O valor tem o VALOR de dentro do botao
    visor.value += valor;
};

function limpar() {
    visor.value = '';
};

function igual() {
    if (visor.value === '') {
        visor.value = 0;
    }

    visor.value = eval(visor.value);

    if (visor.value === '5') {
        document.getElementById('modal-fundo').classList.add('ativo');
    }
};

function fecharModal() {
    document.getElementById('modal-fundo').classList.remove('ativo');
}


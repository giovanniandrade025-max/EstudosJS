function criaPessoa (nome, altura, peso) {
    return {

    nome: nome,
    altura: altura,
    peso: peso,
    //getter (semelhante a @propriety em PY)
    get apresentar() {
        return 'Ola, meu nome é ' + this.nome + '\n' +
               'Peso: ' + this.peso + 'm' + '\n' +
               'Altura: ' + this.altura + 'Kg' // O this vai servir para o JS olhar para o proprio objeto
    },
    set nomeCompleto(valor) {
        valor = valor.split(' ');
        this.nome = valor.shift(); // Seta o nome do OBJ para o escolhido
    }

    }
};

const p1 = criaPessoa('Giovanni Ramos Andrade', 1.75, 80);
// console.log(p1.apresentar()) // --> Exibe ser for FUNCTION

// GET em frente a uma FUNCTION transforma essa funcao em um metodo (como p1.nome que exibe o nome)
console.log(p1.apresentar) // --> Transformado em metodo

p1.nomeCompleto = 'Ronan Andrade Esteves';
console.log(p1.apresentar)
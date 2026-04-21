export class Cliente {
    constructor(id, nome, email) {
        this.id = id;
        this.nome = nome;
        this.email = email;
    }

    // Exemplo de método na classe
    get info() {
        return `${this.nome} (${this.email})`;
    }
}
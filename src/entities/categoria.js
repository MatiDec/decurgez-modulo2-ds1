export class Categoria {
    tipo;
    minimoReferidos;
    costoAdhesion;
    multiplicadorChance;
    constructor(tipo, minimoReferidos, costoAdhesion, multiplicadorChance) {
        this.tipo = tipo;
        this.minimoReferidos = minimoReferidos;
        this.costoAdhesion = costoAdhesion;
        this.multiplicadorChance = multiplicadorChance;
    }
}
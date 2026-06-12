import { Participante } from './participante.js';

export class Referencia {
    dniReferido;
    mailReferido;
    aceptado;
    fechaAceptado;
    tipoReferido;
    referente;
    instanciaParticipante;

    constructor(referente) {
        this.referente = referente;
    }

    aceptarSolicitud() {
        this.instanciaParticipante = new Participante();
        return this.instanciaParticipante;
    }
}
import { Notificacion } from './notificacion.js';

export class Referencia {
    dniReferido;
    mailReferido;
    aceptado;
    fechaAceptado;
    tipoReferido;
    referente;

    constructor(referente) {
        this.referente = referente;
    }

    aceptarSolicitud() {
        this.aceptado = true;
        this.fechaAceptado = new Date();

        if (this.referente) {
            const notificador = new Notificacion();
            notificador.enviarNotificacion(this.referente, this);
        }

        return this;
    }
}
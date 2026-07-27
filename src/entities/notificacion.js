export class Notificacion {
    enviarNotificacion(participante, referencia) {
        const medios = participante.medioContactoPreferido || [];
        const mensajes = [];

        for (let i = 0; i < medios.length; i++) {
            let medio = medios[i];
            mensajes.push('Notificación enviada por ' + medio.medio + ' a ' + participante.nombre);
        }

        return mensajes;
    }
}

import { Institucion } from './institucion.js';

export class APIRest {
    instituciones = [
        new Institucion('ITBA', 'tecnologica'),
        new Institucion('Sistemas IT', 'ahk'),
        new Institucion('Data Science', 'ahk'),
        new Institucion('Ingenieria en sistemas UTN', 'tecnologica'),
        new Institucion('Fotografia y artes visuales UNTREF', 'otro')
    ];

    verificarParticipante(dni) {
        if (!dni) {
            const indice = Math.floor(Math.random() * this.instituciones.length);
            return this.instituciones[indice];
        }

        const esPar = dni % 2 === 0;

        if (esPar) {
            for (let i = 0; i < this.instituciones.length; i = i + 1) {
                if (this.instituciones[i].tipo === 'ahk') {
                    return this.instituciones[i];
                }
            }
            return this.instituciones[0];
        }

        for (let j = 0; j < this.instituciones.length; j = j + 1) {
            if (this.instituciones[j].tipo === 'tecnologica') {
                return this.instituciones[j];
            }
        }

        return this.instituciones[1];
    }
}

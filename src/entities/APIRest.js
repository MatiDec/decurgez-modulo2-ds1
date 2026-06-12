import { Institucion } from './institucion.js';

export class APIRest {
    
    instituciones = [
        new Institucion("ITBA", "tecnologica"),
        new Institucion("Sistemas IT", "ahk"),
        new Institucion("Data Science", "ahk"),
        new Institucion("Ingenieria en sistemas UTN", "tecnologica"),
        new Institucion("Fotografia y artes visuales UNTREF", "otro")
    ];

    verificarParticipante() {
        return random(instituciones);
    }
}

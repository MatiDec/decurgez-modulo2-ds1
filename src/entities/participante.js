import { Contacto } from './contacto.js';
import { Referencia } from './referencia.js';
import { APIRest } from './APIRest.js';
import { CalculadorProbabilidad } from './calculador_probabilidad.js';

export class Participante {
    nombre;
    apellido;
    edad;
    dni;
    mail;
    medioContactoPreferido = [];
    categoriaActual;
    categoriaAnterior;
    fechaRegistro;
    institucion;
    referencias = [];
    cantReferidos;
    materias = [];
    listaParticipantes = [];

    calcularMateriasRegularizadas() {
        let total = 0;

        for (let i = 0; i < this.materias.length; i = i + 1) {
            if (this.materias[i].regularizada) {
                total = total + 1;
            }
        }

        return total;
    }

    calcularMateriasAprobadas() {
        let total = 0;

        for (let i = 0; i < this.materias.length; i = i + 1) {
            const materia = this.materias[i];
            if (materia.aprobada) {
                total = total + (materia.nota * 0.5);
            }
        }

        return total;
    }

    contarMateriasAprobadas() {
        let total = 0;

        for (let i = 0; i < this.materias.length; i = i + 1) {
            if (this.materias[i].aprobada) {
                total = total + 1;
            }
        }

        return total;
    }

    contarMateriasCursadas() {
        return this.calcularMateriasRegularizadas();
    }

    actualizarCategoriaActual(categorias) {
        if (this.categoriaActual) {
            this.categoriaAnterior = this.categoriaActual;
        }

        let categoriaElegida = this.categoriaActual;

        for (let i = 0; i < categorias.length; i = i + 1) {
            const categoria = categorias[i];
            if (this.referencias.length >= categoria.minimoReferidos) {
                categoriaElegida = categoria;
            }
        }

        this.categoriaActual = categoriaElegida;
    }

    esAlumnoAHK() {
        return this.institucion && this.institucion.tipo === 'ahk';
    }

    calcularDetalleChances() {
        const chancesCategoria = this.categoriaActual ? this.categoriaActual.multiplicadorChance : 1;
        const esAhk = this.esAlumnoAHK();
        const chancesMateriasAprobadas = esAhk ? this.calcularMateriasAprobadas() : 0;
        const chancesMateriasRegularizadas = esAhk ? this.calcularMateriasRegularizadas() * 0.5 : 0;
        let chancesReferidos = 0;

        if (esAhk) {
            for (let i = 0; i < this.referencias.length; i = i + 1) {
                const referencia = this.referencias[i];
                if (referencia.aceptado) {
                    if (referencia.tipoReferido === 'ahk') {
                        chancesReferidos = chancesReferidos + 2;
                    } else if (referencia.tipoReferido === 'tecnologica') {
                        chancesReferidos = chancesReferidos + 1;
                    } else {
                        chancesReferidos = chancesReferidos + 0.5;
                    }
                }
            }
        } else {
            for (let i = 0; i < this.referencias.length; i = i + 1) {
                if (this.referencias[i].aceptado) {
                    chancesReferidos = chancesReferidos + 1;
                }
            }
        }

        return {
            categoria: chancesCategoria,
            materiasAprobadas: chancesMateriasAprobadas,
            materiasRegularizadas: chancesMateriasRegularizadas,
            referidos: chancesReferidos,
            total: chancesCategoria * (chancesMateriasAprobadas + chancesMateriasRegularizadas + chancesReferidos)
        };
    }

    agregarMedioContacto(medio, detalle) {
        if (medio === 'mail') {
            this.mail = detalle;
        }

        this.medioContactoPreferido.push(new Contacto(medio, detalle));
    }

    consultarProbabilidad(participantes = this.listaParticipantes) {
        const calculador = new CalculadorProbabilidad();
        return calculador.calcularProbabilidad(this, participantes || []);
    }

    existeEnReferidosGlobales(dni) {
        if (!Participante.referidosGlobales) {
            return false;
        }

        for (let i = 0; i < Participante.referidosGlobales.length; i = i + 1) {
            if (Participante.referidosGlobales[i] === dni) {
                return true;
            }
        }

        return false;
    }

    existeReferenciaConDni(dni) {
        for (let i = 0; i < this.referencias.length; i = i + 1) {
            if (this.referencias[i].dniReferido === dni) {
                return true;
            }
        }

        return false;
    }

    agregarReferidoGlobal(dni) {
        if (!this.existeEnReferidosGlobales(dni)) {
            Participante.referidosGlobales.push(dni);
        }
    }

    referir(dni, mail) {
        const yaReferido = this.existeEnReferidosGlobales(dni) || this.existeReferenciaConDni(dni);

        if (yaReferido) {
            return null;
        }

        const api = new APIRest();
        const institucionVerificada = api.verificarParticipante(dni);

        const referencia = new Referencia(this);
        referencia.dniReferido = dni;
        referencia.mailReferido = mail;
        referencia.aceptado = false;
        referencia.tipoReferido = institucionVerificada ? institucionVerificada.tipo : 'otro';
        this.referencias.push(referencia);
        this.agregarReferidoGlobal(dni);
        return referencia;
    }
}

Participante.referidosGlobales = [];
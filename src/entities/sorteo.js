export class Sorteo {
    participantes = [];

    agregarParticipante(participante) {
        this.participantes.push(participante);
    }

    obtenerCantidadParticipantes() {
        return this.participantes.length;
    }

    contarAscensosCategoria() {
        let cantidad = 0;
        const orden = ['BRONCE', 'PLATA', 'ORO'];

        for (let i = 0; i < this.participantes.length; i = i + 1) {
            const participante = this.participantes[i];
            if (participante.categoriaActual && participante.categoriaAnterior) {
                const indiceActual = this.obtenerIndiceCategoria(participante.categoriaActual.tipo, orden);
                const indiceAnterior = this.obtenerIndiceCategoria(participante.categoriaAnterior.tipo, orden);

                if (indiceActual > indiceAnterior) {
                    cantidad = cantidad + 1;
                }
            }
        }
        return cantidad;
    }

    obtenerIndiceCategoria(tipo, orden) {
        for (let i = 0; i < orden.length; i = i + 1) {
            if (orden[i] === tipo) {
                return i;
            }
        }
        return -1;
    }

    contarParticipantesPorCategoria() {
        const conteo = {
            BRONCE: 0,
            PLATA: 0,
            ORO: 0
        };

        for (let i = 0; i < this.participantes.length; i = i + 1) {
            const participante = this.participantes[i];
            if (participante.categoriaActual) {
                const tipo = participante.categoriaActual.tipo;
                conteo[tipo] = conteo[tipo] + 1;
            }
        }
        return conteo;
    }

    obtenerParticipanteMayorChances() {
        let ganador = null;
        let maxChances = -1;

        for (let i = 0; i < this.participantes.length; i = i + 1) {
            const participante = this.participantes[i];
            const detalle = participante.calcularDetalleChances();
            if (detalle.total > maxChances) {
                maxChances = detalle.total;
                ganador = participante;
            }
        }
        return ganador;
    }

    contarReferidosAceptadosPorPeriodo(fechaInicio, fechaFin) {
        let cantidad = 0;

        for (let i = 0; i < this.participantes.length; i = i + 1) {
            const participante = this.participantes[i];
            for (let j = 0; j < participante.referencias.length; j = j + 1) {
                const referencia = participante.referencias[j];
                if (referencia.aceptado && referencia.fechaAceptado) {
                    const fechaAceptada = new Date(referencia.fechaAceptado);
                    if (fechaAceptada >= fechaInicio && fechaAceptada <= fechaFin) {
                        cantidad = cantidad + 1;
                    }
                }
            }
        }
        return cantidad;
    }

    contarParticipantesPorInstitucion() {
        const conteo = {
            ahk: 0,
            otras: 0
        };

        for (let i = 0; i < this.participantes.length; i = i + 1) {
            const participante = this.participantes[i];
            if (participante.esAlumnoAHK()) {
                conteo.ahk = conteo.ahk + 1;
            } else {
                conteo.otras = conteo.otras + 1;
            }
        }
        return conteo;
    }

    calcularPromedioChancesPorCategoria(categoriaTipo) {
        const filtrados = [];

        for (let i = 0; i < this.participantes.length; i = i + 1) {
            const participante = this.participantes[i];
            if (participante.categoriaActual && participante.categoriaActual.tipo === categoriaTipo) {
                filtrados.push(participante);
            }
        }

        if (filtrados.length === 0) {
            return 0;
        }

        let total = 0;
        for (let j = 0; j < filtrados.length; j = j + 1) {
            total = total + filtrados[j].calcularDetalleChances().total;
        }
        return total / filtrados.length;
    }

    obtenerEvolucionDiariaInscriptos() {
        const inscriptosPorDia = {};

        for (let i = 0; i < this.participantes.length; i = i + 1) {
            const participante = this.participantes[i];
            if (participante.fechaRegistro) {
                const fechaDeRegistro = new Date(participante.fechaRegistro);
                const claveDelDia = fechaDeRegistro.getFullYear() + '-' + (fechaDeRegistro.getMonth() + 1) + '-' + fechaDeRegistro.getDate();

                if (!inscriptosPorDia[claveDelDia]) {
                    inscriptosPorDia[claveDelDia] = 0;
                }
                inscriptosPorDia[claveDelDia] = inscriptosPorDia[claveDelDia] + 1;
            }
        }
        return inscriptosPorDia;
    }
}
export class CalculadorProbabilidad {
    calcularProbabilidad(participante, participantes) {
        const detalleParticipante = participante.calcularDetalleChances();
        const chancesParticipante = detalleParticipante.total;

        let totalChances = 0;

        for (let i = 0; i < participantes.length; i = i + 1) {
            const p = participantes[i];
            if (p.categoriaActual) {
                const detalle = p.calcularDetalleChances();
                totalChances = totalChances + detalle.total;
            }
        }

        if (totalChances === 0) {
            return 0;
        }

        return (chancesParticipante / totalChances) * participantes.length;
    }
}
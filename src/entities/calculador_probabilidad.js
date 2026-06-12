export class CalculadorProbabilidad {
    calcularProbabilidad(participante, participantes) {

        const MULT_MATERIAS_APROBADAS = 0.5;
        const MULT_MATERIAS_REGULARIZADAS = 0.5;
        let chancesMateriasAprobadas = participante.calcularMateriasAprobadas.forEach(c => c.nota * MULT_MATERIAS_APROBADAS);
        let chancesMateriasRegularizadas = participante.calcularMateriasRegularizadas().length() + (participante.calcularMateriasRegularizadas().length() * MULT_MATERIAS_REGULARIZADAS);

        let cantChances = chancesCategoria * (chancesMateriasAprobadas + chancesMateriasRegularizadas + chancesReferidos);

        return cantChances / chances * participantes.length();
    }
}

/*Probabilidad de ganar el sorteo de un participante = 
cantidad de chances del participante / (todas las chances otorgadas)
 * total de participantes*/
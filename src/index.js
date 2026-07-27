import { Participante } from './entities/participante.js';
import { APIRest } from './entities/APIRest.js';
import { Categoria } from './entities/categoria.js';
import { Materia } from './entities/materia.js';
import { Sorteo } from './entities/sorteo.js';

const api = new APIRest();
const sorteo = new Sorteo();

const CANT_REFER_BRONCE = 0;
const COSTO_BRONCE = 0;
const MULT_BRONCE = 2;
const CANT_REFER_PLATA = 50;
const COSTO_PLATA = 2000;
const MULT_PLATA = 3;
const CANT_REFER_ORO = 200;
const COSTO_ORO = 3000;
const MULT_ORO = 5;
const CATEGORIAS = [
    new Categoria('BRONCE', CANT_REFER_BRONCE, COSTO_BRONCE, MULT_BRONCE),
    new Categoria('PLATA', CANT_REFER_PLATA, COSTO_PLATA, MULT_PLATA),
    new Categoria('ORO', CANT_REFER_ORO, COSTO_ORO, MULT_ORO)
];
const MEDIOS = ['mail', 'whatsapp', 'telefono'];

const participante = new Participante();
sorteo.agregarParticipante(participante);
participante.listaParticipantes = sorteo.participantes;

participante.nombre = 'Matías';
participante.apellido = 'Decurgez';
participante.edad = 19;
participante.dni = 40000000;
participante.mail = 'decurgezmatias@gmail.com';
participante.agregarMedioContacto(MEDIOS[0], participante.mail);
participante.categoriaActual = CATEGORIAS[0];
participante.fechaRegistro = '2026-07-26';
participante.institucion = api.verificarParticipante(participante.dni);
participante.materias = [
    new Materia('Desarrollo de Software', true, false, 10),
    new Materia('Base de datos', true, true, 9)
];
participante.referencias = [];
participante.cantReferidos = participante.referencias.length;
participante.actualizarCategoriaActual(CATEGORIAS);

const otroParticipante = new Participante();
sorteo.agregarParticipante(otroParticipante);
otroParticipante.listaParticipantes = sorteo.participantes;

otroParticipante.nombre = 'Francisco';
otroParticipante.apellido = 'Sosa';
otroParticipante.edad = 19;
otroParticipante.dni = 40404040;
otroParticipante.mail = 'franciscos@gmail.com';
otroParticipante.agregarMedioContacto('whatsapp', otroParticipante.mail);
otroParticipante.institucion = { nombre: 'UTN', tipo: 'tecnologica' };
otroParticipante.categoriaActual = CATEGORIAS[1];
otroParticipante.materias = [];
otroParticipante.referencias = [];

const referencia = participante.referir(otroParticipante.dni, otroParticipante.mail);
referencia.aceptarSolicitud();
referencia.instanciaParticipante = otroParticipante;
participante.cantReferidos = participante.referencias.length;

const probabilidad = participante.consultarProbabilidad(sorteo.participantes);
const detalleChances = participante.calcularDetalleChances();

console.log('Participante:', participante.nombre, participante.apellido);
console.log('Categoría actual:', participante.categoriaActual.tipo);
console.log('Materias regularizadas:', participante.calcularMateriasRegularizadas());
console.log('Materias aprobadas:', participante.contarMateriasAprobadas());
console.log('Referidos aceptados:', participante.referencias.filter(r => r.aceptado).length);
console.log('Detalle de chances:', detalleChances);
console.log('Probabilidad de ganar:', probabilidad.toFixed(2) + '%');
console.log('Participantes inscriptos:', sorteo.obtenerCantidadParticipantes());

console.log('Informes');
console.log('Ascensos de categoría:', sorteo.contarAscensosCategoria());
console.log('Referidos convertidos:', participante.referencias.filter(r => r.aceptado).length);
console.log('Participantes por categoría:', sorteo.contarParticipantesPorCategoria());
console.log('Participante con mayor chances:', sorteo.obtenerParticipanteMayorChances().nombre);
console.log('Referidos aceptados en el periodo:', sorteo.contarReferidosAceptadosPorPeriodo(new Date('2022-01-01'), new Date('2026-12-31')));
console.log('Participantes por institución:', sorteo.contarParticipantesPorInstitucion());
console.log('Promedio de chances por categoría BRONCE:', sorteo.calcularPromedioChancesPorCategoria('BRONCE'));
console.log('Evolución diaria de inscriptos:', sorteo.obtenerEvolucionDiariaInscriptos());

const resumenMaterias = {
    aprobadas: participante.contarMateriasAprobadas(),
    cursadas: participante.contarMateriasCursadas()
};
console.log('Resumen materias AHK:', resumenMaterias);
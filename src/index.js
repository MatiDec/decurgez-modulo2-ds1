import { Participante } from './entities/participante.js';
import { APIRest } from './entities/APIRest.js';
import { CalculadorProbabilidad } from './calculador_probabilidad.js';
import { Categoria } from './categorias.js';

const api = new APIRest();

let participantes = [];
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
    new Categoria("BRONCE", CANT_REFER_BRONCE, COSTO_BRONCE, MULT_BRONCE),
    new Categoria("PLATA", CANT_REFER_PLATA, COSTO_PLATA, MULT_PLATA),
    new Categoria("ORO", CANT_REFER_ORO, COSTO_ORO, MULT_ORO)
]
const MEDIOS = ["mail", "whatsapp", "telefono"];
let participante = new Participante();
participantes.push(participante);
let calculadorProbabilidad = new CalculadorProbabilidad();

participante.nombre = "a";
participante.apellido = "ae";
participante.edad = 20;
participante.dni = 48849442;
participante.medioContactoPreferido.medio = MEDIOS[0];
participante.medioContactoPreferido.detalle = "a@gmail.com";

participante.categoriaActual = CATEGORIAS[0];
participante.fechaRegistro = "02-02-2022";
participante.institucion = api.verificarParticipante();
participante.referencias = [];
participante.cantReferidos = participante.referencias.length();
participante.materias = [
    new Materia("coso", false, false, 6),
    new Materia("a", true, true, 8)
];

calculadorProbabilidad.calcularProbabilidad(participante);
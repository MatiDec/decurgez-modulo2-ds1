import { APIRest } from './APIRest.js';
import { Categoria } from './categoria.js';
import { Contacto } from './contacto.js';
import { Referencia } from './referencia.js';

export class Participante {
    nombre;
    apellido;
    edad;
    dni;
    medioContactoPreferido;
    categoriaActual;
    fechaRegistro;
    institucion;
    referencias = [];
    cantReferidos;
    materias = [];

    calcularMateriasRegularizadas() {

    }

    calcularMateriasAprobadas() {
        
    }

    actualizarCategoriaActual() {
        
    }

    referir(dni, mail) {

    }

}
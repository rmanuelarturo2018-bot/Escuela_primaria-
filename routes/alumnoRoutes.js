import { Router } from 'express';
import {
  crearAlumno,
  obtenerAlumnos,
  obtenerAlumnoPorId,
  obtenerAlumnosPorGrado,
  actualizarAlumno,
  eliminarAlumno,
} from '../controllers/alumnoController.js';

const router = Router();

router.post('/', crearAlumno);              // POST /alumnos
router.get('/', obtenerAlumnos);            // GET /alumnos
router.get('/grado/:grado', obtenerAlumnosPorGrado); // GET /alumnos/grado/:grado
router.get('/:id', obtenerAlumnoPorId);     // GET /alumnos/:id
router.put('/:id', actualizarAlumno);       // PUT /alumnos/:id
router.delete('/:id', eliminarAlumno);      // DELETE /alumnos/:id (extra)

export default router;

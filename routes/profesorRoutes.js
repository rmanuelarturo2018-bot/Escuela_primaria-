import { Router } from 'express';
import {
  crearProfesor,
  obtenerProfesores,
  obtenerProfesorPorId,
  obtenerProfesoresPorGrado,
  obtenerProfesoresDobleTurno,
  actualizarProfesor,
  eliminarProfesor,
} from '../controllers/profesorController.js';

const router = Router();

router.post('/', crearProfesor);                    // POST /profesores
router.get('/', obtenerProfesores);                 // GET /profesores
router.get('/grado/:grado', obtenerProfesoresPorGrado); // GET /profesores/grado/:grado
// OJO: /doble-turno debe ir ANTES de /:id, o Express lo interpretaría como un id
router.get('/doble-turno', obtenerProfesoresDobleTurno); // GET /profesores/doble-turno
router.get('/:id', obtenerProfesorPorId);           // GET /profesores/:id
router.put('/:id', actualizarProfesor);             // PUT /profesores/:id
router.delete('/:id', eliminarProfesor);            // DELETE /profesores/:id (extra)

export default router;

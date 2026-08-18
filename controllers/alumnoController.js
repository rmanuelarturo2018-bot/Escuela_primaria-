import mongoose from 'mongoose';
import Alumno, { GRADOS } from '../models/Alumno.js';

// POST /alumnos — Registrar un alumno
export const crearAlumno = async (req, res, next) => {
  try {
    const alumno = new Alumno(req.body);
    await alumno.save();
    res.status(201).json(alumno);
  } catch (error) {
    next(error); // validación / cédula duplicada → los responde el manejador global
  }
};

// GET /alumnos — Devolver todos los alumnos
export const obtenerAlumnos = async (req, res, next) => {
  try {
    const alumnos = await Alumno.find();
    res.json(alumnos);
  } catch (error) {
    next(error);
  }
};

// GET /alumnos/:id — Devolver un alumno por su id
export const obtenerAlumnoPorId = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ mensaje: 'El id no tiene un formato válido' });
    }
    const alumno = await Alumno.findById(id);
    if (!alumno) {
      return res.status(404).json({ mensaje: 'Alumno no encontrado' });
    }
    res.json(alumno);
  } catch (error) {
    next(error);
  }
};

// GET /alumnos/grado/:grado — Devolver alumnos de un mismo grado
export const obtenerAlumnosPorGrado = async (req, res, next) => {
  try {
    const { grado } = req.params;
    if (!GRADOS.includes(grado)) {
      return res.status(400).json({
        mensaje: `Grado inválido. Valores permitidos: ${GRADOS.join(', ')}`,
      });
    }
    const alumnos = await Alumno.find({ grado });
    res.json(alumnos);
  } catch (error) {
    next(error);
  }
};

// PUT /alumnos/:id — Actualizar la información de un alumno
export const actualizarAlumno = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ mensaje: 'El id no tiene un formato válido' });
    }
    const alumno = await Alumno.findByIdAndUpdate(id, req.body, {
      new: true,           // devuelve el documento YA actualizado
      runValidators: true, // aplica las validaciones del esquema al actualizar
    });
    if (!alumno) {
      return res.status(404).json({ mensaje: 'Alumno no encontrado' });
    }
    res.json(alumno);
  } catch (error) {
    next(error);
  }
};

// DELETE /alumnos/:id — Eliminar un alumno (extra: no es parte de los 10 originales)
export const eliminarAlumno = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ mensaje: 'El id no tiene un formato válido' });
    }
    const alumno = await Alumno.findByIdAndDelete(id);
    if (!alumno) {
      return res.status(404).json({ mensaje: 'Alumno no encontrado' });
    }
    res.json({ mensaje: 'Alumno eliminado correctamente', alumno });
  } catch (error) {
    next(error);
  }
};

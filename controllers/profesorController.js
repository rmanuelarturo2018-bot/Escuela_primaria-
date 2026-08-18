import mongoose from 'mongoose';
import Profesor, { GRADOS } from '../models/Profesor.js';

// POST /profesores — Registrar un profesor
export const crearProfesor = async (req, res, next) => {
  try {
    const profesor = new Profesor(req.body);
    await profesor.save();
    res.status(201).json(profesor);
  } catch (error) {
    next(error); // validación / cédula duplicada → los responde el manejador global
  }
};

// GET /profesores — Devolver todos los profesores
export const obtenerProfesores = async (req, res, next) => {
  try {
    const profesores = await Profesor.find();
    res.json(profesores);
  } catch (error) {
    next(error);
  }
};

// GET /profesores/:id — Devolver un profesor por su id
export const obtenerProfesorPorId = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ mensaje: 'El id no tiene un formato válido' });
    }
    const profesor = await Profesor.findById(id);
    if (!profesor) {
      return res.status(404).json({ mensaje: 'Profesor no encontrado' });
    }
    res.json(profesor);
  } catch (error) {
    next(error);
  }
};

// GET /profesores/grado/:grado — Devolver profesores de un mismo grado
export const obtenerProfesoresPorGrado = async (req, res, next) => {
  try {
    const { grado } = req.params;
    if (!GRADOS.includes(grado)) {
      return res.status(400).json({
        mensaje: `Grado inválido. Valores permitidos: ${GRADOS.join(', ')}`,
      });
    }
    const profesores = await Profesor.find({ grado });
    res.json(profesores);
  } catch (error) {
    next(error);
  }
};

// GET /profesores/doble-turno — Devolver profesores con doble turno = true
export const obtenerProfesoresDobleTurno = async (req, res, next) => {
  try {
    const profesores = await Profesor.find({ dobleTurno: true });
    res.json(profesores);
  } catch (error) {
    next(error);
  }
};

// PUT /profesores/:id — Actualizar la información de un profesor
export const actualizarProfesor = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ mensaje: 'El id no tiene un formato válido' });
    }
    const profesor = await Profesor.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!profesor) {
      return res.status(404).json({ mensaje: 'Profesor no encontrado' });
    }
    res.json(profesor);
  } catch (error) {
    next(error);
  }
};

// DELETE /profesores/:id — Eliminar un profesor (extra: no es parte de los 10 originales)
export const eliminarProfesor = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ mensaje: 'El id no tiene un formato válido' });
    }
    const profesor = await Profesor.findByIdAndDelete(id);
    if (!profesor) {
      return res.status(404).json({ mensaje: 'Profesor no encontrado' });
    }
    res.json({ mensaje: 'Profesor eliminado correctamente', profesor });
  } catch (error) {
    next(error);
  }
};

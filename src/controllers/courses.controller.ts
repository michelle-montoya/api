import { Request, Response } from "express";
import { Course } from "../models/course.model.js";

let courses: Course[] = [];

export const getCourses = (req: Request, res: Response) => {
    let result = courses;

    const { id, title, description, durationHours, level } = req.query;

    if (id) result = result.filter(c => c.id === Number(id));
    if (title) result = result.filter(c => c.title.toLowerCase().includes(String(title).toLowerCase()));
    if (description) result = result.filter(c => c.description.toLowerCase().includes(String(description).toLowerCase()));
    if (durationHours) result = result.filter(c => c.durationHours === Number(durationHours));
    if (level) result = result.filter(c => c.level === level);

    res.status(200).json(result);
};

export const getCourseById = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const course = courses.find(c => c.id === id);

    if (!course) return res.status(404).json({ message: "Curso no encontrado" });

    res.status(200).json(course);
};

export const createCourse = (req: Request, res: Response) => {
    const { id, title, description, durationHours, level } = req.body;

    if (
        typeof id !== "number" ||
        typeof title !== "string" ||
        typeof description !== "string" ||
        typeof durationHours !== "number" ||
        !["basico", "intermedio", "avanzado"].includes(level)
    ) {
        return res.status(400).json({ message: "Datos inválidos." });
    }

    const exists = courses.some(c => c.id === id);
    if (exists) return res.status(409).json({ message: "ID ya existe." });

    const newCourse: Course = { id, title, description, durationHours, level };
    courses.push(newCourse);

    res.status(201).json(newCourse);
};

export const updateCourse = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const index = courses.findIndex(c => c.id === id);

    if (index === -1) return res.status(404).json({ message: "Curso no encontrado" });

    const { title, description, durationHours, level } = req.body;

    if (
        typeof title !== "string" ||
        typeof description !== "string" ||
        typeof durationHours !== "number" ||
        !["basico", "intermedio", "avanzado"].includes(level)
    ) {
        return res.status(400).json({ message: "Datos inválidos." });
    }

    courses[index] = { id, title, description, durationHours, level };

    res.status(200).json(courses[index]);
};

export const deleteCourse = (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const index = courses.findIndex(c => c.id === id);

    if (index === -1) return res.status(404).json({ message: "Curso no encontrado" });

    const deleted = courses.splice(index, 1);
    res.status(200).json({ message: "Curso eliminado", deleted: deleted[0] });
};

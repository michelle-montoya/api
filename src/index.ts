import express, { Express, Request, Response } from "express";

const app: Express = express();
const PORT: number = 3000;

// Middleware para usar JSON
app.use(express.json());

// --------------------------------------
//   INTERFAZ DEL CURSO
// --------------------------------------
interface Course {
    id: number;
    title: string;
    description: string;
    durationHours: number;
    level: "basico" | "intermedio" | "avanzado";
}

// Base de datos en memoria
let courses: Course[] = [];

// --------------------------------------
//   1. GET /courses (listar y filtrar)
// --------------------------------------
app.get("/courses", (req: Request, res: Response) => {
    let result = courses;

    const { id, title, description, durationHours, level } = req.query;

    // Filtros dinámicos
    if (id) result = result.filter(c => c.id === Number(id));
    if (title) result = result.filter(c => c.title.toLowerCase().includes(String(title).toLowerCase()));
    if (description) result = result.filter(c => c.description.toLowerCase().includes(String(description).toLowerCase()));
    if (durationHours) result = result.filter(c => c.durationHours === Number(durationHours));
    if (level) result = result.filter(c => c.level === level);

    res.status(200).json(result);
});

// --------------------------------------
//   2. GET /courses/:id (obtener por id)
// --------------------------------------
app.get("/courses/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const course = courses.find(c => c.id === id);

    if (!course) {
        return res.status(404).json({ message: "Curso no encontrado" });
    }

    res.status(200).json(course);
});

// --------------------------------------
//   3. POST /courses (crear curso)
// --------------------------------------
app.post("/courses", (req: Request, res: Response) => {
    const { id, title, description, durationHours, level } = req.body;

    // Validación básica
    if (
        typeof id !== "number" ||
        typeof title !== "string" ||
        typeof description !== "string" ||
        typeof durationHours !== "number" ||
        !["basico", "intermedio", "avanzado"].includes(level)
    ) {
        return res.status(400).json({
            message: "Datos inválidos. Verifica los campos."
        });
    }

    // Evitar IDs repetidos
    const exists = courses.some(c => c.id === id);
    if (exists) {
        return res.status(409).json({ message: "Ya existe un curso con ese ID" });
    }

    const newCourse: Course = { id, title, description, durationHours, level };
    courses.push(newCourse);

    res.status(201).json(newCourse);
});

// --------------------------------------
//   4. PUT /courses/:id (actualizar curso)
// --------------------------------------
app.put("/courses/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const index = courses.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Curso no encontrado" });
    }

    const { title, description, durationHours, level } = req.body;

    // Validaciones mínimas
    if (
        typeof title !== "string" ||
        typeof description !== "string" ||
        typeof durationHours !== "number" ||
        !["basico", "intermedio", "avanzado"].includes(level)
    ) {
        return res.status(400).json({ message: "Datos inválidos." });
    }

    const updatedCourse: Course = {
        id,
        title,
        description,
        durationHours,
        level
    };

    courses[index] = updatedCourse;

    res.status(200).json(updatedCourse);
});

// --------------------------------------
//   5. DELETE /courses/:id (eliminar curso)
// --------------------------------------
app.delete("/courses/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const index = courses.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Curso no encontrado" });
    }

    const deleted = courses.splice(index, 1);

    res.status(200).json({
        message: "Curso eliminado",
        deleted: deleted[0]
    });
});

// --------------------------------------
//   Servidor
// --------------------------------------
app.listen(PORT, () => {
    console.log(`El servidor está corriendo en el puerto ${PORT}`);
});


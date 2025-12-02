export interface Course {
    id: number;
    title: string;
    description: string;
    durationHours: number;
    level: "basico" | "intermedio" | "avanzado";
}

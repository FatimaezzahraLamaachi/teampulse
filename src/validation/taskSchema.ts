import { z } from "zod";

export const taskSchema = z.object({
    title : z.string().min(3,"Title trop court"),
    description : z.string().optional(),
    deadline : z.string().optional(),
    assigneeId : z.string().optional(),

});

export type TaskSchema = z.infer<typeof taskSchema>;
import express from "express";
import type { Express, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import cors from 'cors'
const app: Express = express()
;

const PORT = 8000;

const prisma = new PrismaClient();
app.use(express.json());
app.use(cors());

app.get("/allTodos", async (req: Request, res: Response) => {
  const allTodos = await prisma.todo.findMany();
  return res.json(allTodos);
});

app.post("/createTodo", async (req: Request, res: Response) => {
  try {
    const { title, isCompleted } = req.body;
    const createTodo = await prisma.todo.create({
      data: {
        title,
        isCompleted,
      },
    });
    return res.json(createTodo);
  } catch (err) {
    console.log(err);
    return err;
  }
});
app.put("/editTodo/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { title, isCompleted } = req.body;
    const editedTodo = await prisma.todo.update({
      where: { id },
      data: {
        title,
        isCompleted,
      },
    });
    return res.json(editedTodo);
  } catch (err) {
       return res.status(400).json(err);
  }
});

app.delete("/deleteTodo/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { title, isCompleted } = req.body;
    const deletedTodo = await prisma.todo.delete({
      where: { id },
    });
    return res.json(deletedTodo);
  } catch (err) {
       return res.status(400).json(err);
  }
});

app.listen(PORT, () => {
  console.log(`server is running on ${PORT} `);
});

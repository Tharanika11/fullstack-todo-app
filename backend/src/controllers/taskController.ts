import { Request, Response } from "express"
import { prisma } from "../prisma"
import { Prisma } from "@prisma/client";

export const createTask = async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body

    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description
      }
    })

    res.status(201).json(task)

  } catch (error) {
    res.status(500).json({ error: "Failed to create task" })
  }
}

export const getTasks = async (req: Request, res: Response) => {
  try {

    const tasks = await prisma.task.findMany({
      where: { completed: false },
      orderBy: { createdAt: "desc" },
      take: 5
    })

    res.json(tasks)

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch tasks" })
  }
}

// export const completeTask = async (req: Request, res: Response) => {
//   try {

//     const id = req.params.id as string
//     const task = await prisma.task.update({
//       where: { id },
//       data: { completed: true }
//     })

//     res.json(task)

//   } catch (error) {
//     res.status(500).json({ error: "Failed to complete task" })
//   }
// }

export const completeTask = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string
    const task = await prisma.task.update({
      where: { id },
      data: { completed: true }
    })
    res.json(task)

  } catch (error) {
    // ← replace the old catch with this
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return res.status(404).json({ error: "Task not found" })
    }
    res.status(500).json({ error: "Failed to complete task" })
  }
}
import type { Task } from "../types/task"

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000"

// GET all tasks
export const getTasks = async (): Promise<Task[]> => {
  const res = await fetch(`${API_BASE}/tasks`)

  if (!res.ok) {
    throw new Error("Failed to fetch tasks")
  }

  return res.json()
}

// CREATE task
export const createTask = async (
  title: string,
  description: string
): Promise<Task> => {
  const res = await fetch(`${API_BASE}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title,
      description
    })
  })

  if (!res.ok) {
    throw new Error("Failed to create task")
  }

  return res.json()
}

// COMPLETE task
export const completeTask = async (id: string): Promise<Task> => {
  const res = await fetch(`${API_BASE}/tasks/${id}/complete`, {
    method: "PATCH"
  })

  if (!res.ok) {
    throw new Error("Failed to update task")
  }

  return res.json()
}
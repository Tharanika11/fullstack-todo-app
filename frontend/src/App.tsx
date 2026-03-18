import { useEffect, useState } from "react"
import TaskForm from "./components/TaskForm"
import TaskList from "./components/TaskList"
import { getTasks, createTask, completeTask } from "./services/api"
import type { Task } from "./types/task"

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [toast, setToast] = useState<{ message: string; type: "success" | "complete" | "error" } | null>(null)

  const showToast = (message: string, type: "success" | "complete" | "error") => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const loadTasks = async () => {
    try {
      const data = await getTasks()
      setTasks(data)
    } catch {
      showToast("Failed to load tasks. Please refresh.", "error")
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  const handleAdd = async (title: string, description: string) => {
    try {
      await createTask(title, description)
      await loadTasks()
      showToast("Task added successfully!", "success")
    } catch {
      showToast("Failed to add task. Please try again.", "error")
    }
  }

  const handleComplete = async (id: string) => {
    try {
      await completeTask(id)
      await loadTasks()
      showToast("Task completed!", "complete")
    } catch {
      showToast("Failed to complete task. Please try again.", "error")
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {toast && (
        <div
          className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold text-white transition-all
            ${toast.type === "success"
              ? "bg-indigo-500"
              : toast.type === "complete"
              ? "bg-green-500"
              : "bg-red-500"
            }`}
        >
          <span>
            {toast.type === "success" ? "✓" : toast.type === "complete" ? "🎉" : "✕"}
          </span>
          {toast.message}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <TaskForm onAdd={handleAdd} />
        <TaskList tasks={tasks} onComplete={handleComplete} />
      </div>
    </div>
  )
}

export default App
// import { useEffect, useState } from "react"
// import TaskForm from "./components/TaskForm"
// import TaskList from "./components/TaskList"
// import { getTasks, createTask, completeTask } from "./services/api"
// import type { Task } from "./types/task"

// function App() {
//   const [tasks, setTasks] = useState<Task[]>([])
//   const [toast, setToast] = useState<{ message: string; type: "success" | "complete" } | null>(null)

//   const showToast = (message: string, type: "success" | "complete") => {
//     setToast({ message, type })
//     setTimeout(() => setToast(null), 3000)
//   }

//   const loadTasks = async () => {
//     const data = await getTasks()
//     setTasks(data)
//   }

//   useEffect(() => {
//     loadTasks()
//   }, [])

//   const handleAdd = async (title: string, description: string) => {
//     await createTask(title, description)
//     await loadTasks()
//     showToast("Task added successfully!", "success")
//   }

//   const handleComplete = async (id: string) => {
//     await completeTask(id)
//     await loadTasks()
//     showToast("Task completed!", "complete")
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">
//       {toast && (
//         <div
//           className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold text-white transition-all
//             ${toast.type === "success" ? "bg-indigo-500" : "bg-green-500"}`}
//         >
//           <span>{toast.type === "success" ? "✓" : "🎉"}</span>
//           {toast.message}
//         </div>
//       )}

//       <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
//         <TaskForm onAdd={handleAdd} />
//         <TaskList tasks={tasks} onComplete={handleComplete} />
//       </div>
//     </div>
//   )
// }

// export default App
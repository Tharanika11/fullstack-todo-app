import type { Task } from "../types/task"
import TaskCard from "./TaskCard"
import { useState } from "react"

interface Props {
  tasks: Task[]
  onComplete: (id: string) => void
}

const PAGE_SIZE = 5

export default function TaskList({ tasks, onComplete }: Props) {
  const [page, setPage] = useState(1)

  const totalPages = Math.ceil(tasks.length / PAGE_SIZE)
  const paginated = tasks.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div>
      <div className="flex items-center justify-between mb-2.5 px-0.5">
        <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest">
          Pending
        </span>
        <span className="text-[11px] text-zinc-400">
          {tasks.length} total
        </span>
      </div>

      {tasks.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-zinc-200
          flex flex-col items-center justify-center py-10 gap-3">
          <div className="w-9 h-9 rounded-full bg-zinc-50 border border-zinc-200
            flex items-center justify-center text-zinc-300 text-lg">
            +
          </div>
          <p className="text-sm text-zinc-400">No tasks yet — add your first one!</p>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-1.5">
            {paginated.map((task, i) => (
              <TaskCard
                key={task.id}
                task={task}
                index={i}
                onComplete={onComplete}
              />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4 px-0.5">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg border
                  border-zinc-200 text-zinc-500 hover:bg-zinc-50
                  disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                ← Prev
              </button>

              <span className="text-xs text-zinc-400">
                Page {page} of {totalPages}
              </span>

              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                disabled={page === totalPages}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg border
                  border-zinc-200 text-zinc-500 hover:bg-zinc-50
                  disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
import type { Task } from "../types/task"

const COLORS = [
  { bg: "bg-indigo-50",  text: "text-indigo-700"  },
  { bg: "bg-teal-50",    text: "text-teal-700"    },
  { bg: "bg-amber-50",   text: "text-amber-700"   },
  { bg: "bg-orange-50",  text: "text-orange-700"  },
  { bg: "bg-pink-50",    text: "text-pink-700"    },
]

interface Props {
  task: Task
  index: number
  onComplete: (id: string) => void
}

export default function TaskCard({ task, index, onComplete }: Props) {
  const color = COLORS[index % 5]
  const initial = task.title.trim().charAt(0).toUpperCase()

  return (
    <div className="group bg-white rounded-2xl border border-zinc-200/80
      px-4 py-3.5 flex items-center gap-3.5
      hover:border-indigo-200 hover:-translate-y-px transition-all duration-150">

      <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center
        justify-center ${color.bg}`}>
        <span className={`text-xs font-semibold ${color.text}`}>
          {initial}
        </span>
      </div>

      <div className="flex-1 min-w-0 text-left">
        <p className="text-sm font-semibold text-zinc-900 truncate tracking-tight">
          {task.title}
        </p>
        <p className="text-[11px] text-zinc-400 truncate mt-0.5">
          {task.description || "No description"}
        </p>
      </div>

      <button
        onClick={() => onComplete(task.id)}
        className="flex-shrink-0 flex items-center gap-1.5 border border-zinc-200
          bg-zinc-50 hover:bg-green-50 hover:border-green-300 hover:text-green-700
          active:scale-95 text-zinc-500 text-[11px] font-semibold rounded-lg
          px-3 py-1.5 transition-all duration-150"
      >
        <span className="w-3 h-3 rounded-full border-[1.5px] border-current" />
        Done
      </button>
    </div>
  )
}
// import { useState } from "react"

// interface Props {
//   onAdd: (title: string, description: string) => void
// }

// export default function TaskForm({ onAdd }: Props) {
//   const [title, setTitle] = useState("")
//   const [description, setDescription] = useState("")
//   const [error, setError] = useState(false)

//   const handleSubmit = () => {
//     if (!title.trim()) {
//       setError(true)
//       setTimeout(() => setError(false), 1200)
//       return
//     }
//     onAdd(title.trim(), description.trim())
//     setTitle("")
//     setDescription("")
//   }

//   return (
//     <div className="bg-white rounded-2xl border border-zinc-200/80 p-6">
//       <div className="flex items-center gap-2 mb-5">
//         <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
//         <h2 className="text-sm font-semibold text-zinc-900 tracking-tight">
//           Add a task
//         </h2>
//       </div>

//       <div className="mb-4">
//         <label className="block text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-1.5">
//           Title
//         </label>
//         {/* <input
//           className={`w-full rounded-xl border px-3 py-2.5 text-sm text-zinc-900
//             bg-zinc-50 placeholder:text-zinc-300 outline-none transition-all
//             focus:bg-white focus:ring-[3px]
//             ${error
//               ? "border-red-400 ring-red-100"
//               : "border-zinc-200 focus:border-indigo-400 focus:ring-indigo-100"
//             }`}
//           placeholder="What needs to be done?"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
//         />
//         {error && (
//           <p className="text-red-500 text-xs mt-1">
//             Title is required
//           </p>
//         )} */}

// <input
//           className={`w-full rounded-xl border px-3 py-2.5 text-sm text-zinc-900
//             bg-zinc-50 placeholder:text-zinc-300 outline-none transition-all
//             focus:bg-white focus:ring-[3px]
//             ${error
//               ? "border-red-400 ring-red-100"
//               : "border-zinc-200 focus:border-indigo-400 focus:ring-indigo-100"
//             }`}
//           placeholder="What needs to be done?"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
//         />
//         {error && (
//           <p className="mt-1.5 text-xs text-red-500 font-medium">
//             Title is required.
//           </p>
//         )}
        
//       </div>

//       <div className="mb-5">
//         <label className="block text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-1.5">
//           Description
//         </label>
//         <textarea
//           className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm
//             text-zinc-900 bg-zinc-50 placeholder:text-zinc-300 outline-none resize-none
//             h-20 transition-all focus:bg-white focus:border-indigo-400
//             focus:ring-[3px] focus:ring-indigo-100"
//           placeholder="Add a short description..."
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />
//       </div>

//       <button
//         onClick={handleSubmit}
//         className="w-full flex items-center justify-center gap-2 bg-indigo-500
//           hover:bg-indigo-600 active:scale-[0.98] text-white text-sm font-semibold
//           rounded-xl py-2.5 transition-all"
//       >
//         <span className="flex items-center justify-center w-4 h-4 rounded-full bg-white/20 text-base leading-none">
//           +
//         </span>
//         Add task
//       </button>
//     </div>
//   )
// }

import { useState } from "react"

interface Props {
  onAdd: (title: string, description: string) => void
}

export default function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [error, setError] = useState(false)

  const handleSubmit = () => {
    if (!title.trim()) {
      setError(true)
      setTimeout(() => setError(false), 1200)
      return
    }
    onAdd(title.trim(), description.trim())
    setTitle("")
    setDescription("")
  }

  return (
    <div className="bg-white rounded-2xl border border-zinc-200/80 p-6">
      <div className="flex items-center gap-2 mb-5">
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
        <h2 className="text-sm font-semibold text-zinc-900 tracking-tight">
          Add a task
        </h2>
      </div>

      <div className="mb-4">
        <label className="block text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-1.5">
          Title
        </label>
        <input
          className={`w-full rounded-xl border px-3 py-2.5 text-sm text-zinc-900
            bg-zinc-50 placeholder:text-zinc-300 outline-none transition-all
            focus:bg-white focus:ring-[3px]
            ${error
              ? "border-red-400 ring-red-100"
              : "border-zinc-200 focus:border-indigo-400 focus:ring-indigo-100"
            }`}
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
        {error && (
          <p className="mt-1.5 text-xs text-red-500 font-medium">
            Title is required.
          </p>
        )}
      </div>

      <div className="mb-5">
        <label className="block text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-1.5">
          Description
        </label>
        <textarea
          className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm
            text-zinc-900 bg-zinc-50 placeholder:text-zinc-300 outline-none resize-none
            h-20 transition-all focus:bg-white focus:border-indigo-400
            focus:ring-[3px] focus:ring-indigo-100"
          placeholder="Add a short description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <button
        onClick={handleSubmit}
        className="w-full flex items-center justify-center gap-2 bg-indigo-500
          hover:bg-indigo-600 active:scale-[0.98] text-white text-sm font-semibold
          rounded-xl py-2.5 transition-all"
      >
        <span className="flex items-center justify-center w-4 h-4 rounded-full bg-white/20 text-base leading-none">
          +
        </span>
        Add task
      </button>
    </div>
  )
}
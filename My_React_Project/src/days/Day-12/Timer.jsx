import { useEffect, useState } from 'react'

const Timer = () => {
  const [count, setCount] = useState(0)
  const [running, setRunning] = useState(true)

  useEffect(() => {
    if (!running) return undefined

    const timeId = setInterval(() => {
      setCount((p) => p + 1)
    }, 1000)

    return () => {
      clearInterval(timeId)
    }
  }, [running])

  return (
    <div className="flex min-h-[340px] items-center justify-center">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg">
        <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700">
          useEffect Cleanup • 1s
        </span>
        <h2 className="mt-3 text-xl font-bold text-slate-800">Live Timer</h2>
        <p className="mt-1 text-xs text-slate-500">
          Starts automatically on mount and clears the interval on unmount.
        </p>

        <div className="my-6 rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-teal-50 py-7">
          <h1 className="text-5xl font-extrabold text-emerald-700">
            Timer: {count}s
          </h1>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            {running ? 'Counting every second' : 'Paused'}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setRunning((prev) => !prev)}
            className={`flex-1 cursor-pointer rounded-xl px-5 py-3 text-sm font-bold text-white shadow-sm transition active:scale-95 ${
              running
                ? 'bg-amber-500 hover:bg-amber-600'
                : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            {running ? 'Pause' : 'Resume'}
          </button>
          <button
            type="button"
            onClick={() => setCount(0)}
            className="cursor-pointer rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default Timer

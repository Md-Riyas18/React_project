import { useEffect, useState } from 'react'

const State = () => {
  const [count, setCount] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return undefined

    const id = setInterval(() => {
      setCount((p) => p + 1)
    }, 1600)

    return () => clearInterval(id)
  }, [running])

  const handleToggle = () => {
    setRunning((prev) => !prev)
  }

  const handleReset = () => {
    setRunning(false)
    setCount(0)
  }

  return (
    <div className="flex min-h-[340px] items-center justify-center">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg">
        <span className="inline-block rounded-full bg-violet-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-700">
          setInterval • 1.6s
        </span>
        <h2 className="mt-3 text-xl font-bold text-slate-800">State Counter</h2>
        <p className="mt-1 text-xs text-slate-500">
          Click Count to start or pause the 1600ms interval counter.
        </p>

        <div className="my-6 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-purple-50 py-7">
          <h1 className="text-6xl font-extrabold text-violet-700">{count}</h1>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Status:{' '}
            <span className={running ? 'text-emerald-600' : 'text-amber-600'}>
              {running ? 'Running' : 'Paused'}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleToggle}
            className={`flex-1 cursor-pointer rounded-xl px-5 py-3 text-sm font-bold text-white shadow-sm transition active:scale-95 ${
              running
                ? 'bg-amber-500 hover:bg-amber-600'
                : 'bg-violet-600 hover:bg-violet-700'
            }`}
          >
            {running ? 'Pause' : 'Count'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-95"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default State

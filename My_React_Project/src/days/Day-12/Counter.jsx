import { useEffect, useState } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log('Count value:', count)
  }, [count])

  const handleClick = () => {
    setCount((p) => p + 1)
  }

  return (
    <div className="flex min-h-[340px] items-center justify-center">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg">
        <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
          useEffect Dependency
        </span>
        <h2 className="mt-3 text-xl font-bold text-slate-800">Counter</h2>
        <p className="mt-1 text-xs text-slate-500">
          Logs every updated count value to the browser console.
        </p>

        <div className="my-6 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 py-7">
          <h1 className="text-6xl font-extrabold text-blue-700">{count}</h1>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleClick}
            className="flex-1 cursor-pointer rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
          >
            + Increment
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

export default Counter

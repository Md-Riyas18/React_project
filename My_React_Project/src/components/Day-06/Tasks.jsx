import React, { useState } from 'react'

const Tasks = () => {
  let [incre, setIncre] = useState(0)

  const handleClick = () => {
    setIncre(0)
  }

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-[480px] rounded-2xl bg-gradient-to-br from-blue-100 to-purple-200 p-5">
        <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-2xl text-center w-full max-w-sm">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">
            Counter App
          </h1>

          <div className="bg-gray-100 rounded-xl py-6 mb-8">
            <h1 className="text-6xl font-bold text-blue-700">
              {incre}
            </h1>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setIncre((prev) => prev + 1)}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg font-semibold shadow-md transition duration-300 active:scale-95"
            >
              + Increment
            </button>

            <button
              type="button"
              onClick={() => setIncre((prev) => prev - 1)}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg font-semibold shadow-md transition duration-300 active:scale-95"
            >
              - Decrement
            </button>
          </div>

          <button
            type="button"
            onClick={handleClick}
            className="mt-5 w-full bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-lg font-semibold shadow-md transition duration-300 active:scale-95"
          >
            Reset
          </button>
        </div>
      </div>
    </>
  )
}

export default Tasks

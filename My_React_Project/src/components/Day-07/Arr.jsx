import React, { useState } from 'react'

const Arr = () => {
  const [arrdatas, setArrDatas] = useState([10, 12, 45, 66])

  const HandleAdd = () => {
    setArrDatas((p) => [...p, 18, 100])
  }

  const HandleUpdate = () => {
    setArrDatas((p) => [...p].map((e, i) => (3 == i ? '60' : e)))
  }

  const HandleDelete = () => {
    setArrDatas((p) => [...p].filter((e, i) => e !== 12))
  }

  return (
    <div className="min-h-[460px] bg-gray-100 rounded-xl flex flex-col items-center justify-center p-6">
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-blue-800 mb-6">
          Array Operations
        </h1>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            type="button"
            onClick={HandleAdd}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-semibold transition"
          >
            Add
          </button>

          <button
            type="button"
            onClick={HandleUpdate}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition"
          >
            Update
          </button>

          <button
            type="button"
            onClick={HandleDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg font-semibold transition"
          >
            Delete
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {arrdatas.map((e, i) => (
            <div
              key={i}
              className="bg-blue-50 border border-blue-200 rounded-xl p-5 text-center shadow-sm"
            >
              <h1 className="text-2xl font-bold text-blue-800">
                {e}
              </h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Arr

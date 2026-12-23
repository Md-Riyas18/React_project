import React, { useState } from 'react'

const ArrofObj = () => {
  const [arrofobjdatas, setArrOfObjDatas] = useState([
    {
      Name: 'Mugunthee',
      Age: 80,
      Department: 'MERN',
    },
    {
      Name: 'Gayuu ma',
      Age: 22,
      Department: 'Cloude',
    },
    {
      Name: 'Vennilaa',
      Age: 21,
      Department: 'Python',
    },
  ])

  const HandleAdd = () => {
    setArrOfObjDatas((p) => [
      ...p,
      {
        Name: 'Nathiyaa',
        Age: 20,
        Department: 'JAVA',
      },
    ])
  }

  const HandleUpdate = () => {
    setArrOfObjDatas((p) =>
      [...p].map((e, i) => (i === 2 ? { ...e, Name: 'Janani' } : e))
    )
  }

  const HandleDelete = () => {
    setArrOfObjDatas((p) => [...p].filter((e, i) => e.Name !== 'Mugunthee'))
  }

  return (
    <div className="min-h-[460px] bg-gray-100 rounded-xl p-6">
      <div className="max-w-5xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-blue-800 mb-6">
          Array Of Objects Operations
        </h1>

        {/* All Three Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            type="button"
            onClick={HandleAdd}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition"
          >
            Add
          </button>

          <button
            type="button"
            onClick={HandleUpdate}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
          >
            Update
          </button>

          <button
            type="button"
            onClick={HandleDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition"
          >
            Delete
          </button>
        </div>

        {/* Student Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {arrofobjdatas.map((e, i) => (
            <div
              key={i}
              className="bg-blue-50 border border-blue-200 rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >
              <h2 className="text-xl font-bold text-blue-800 text-center mb-5">
                Student {i + 1}
              </h2>

              <div className="space-y-3">
                <div className="bg-white p-3 rounded-lg">
                  <h3 className="font-semibold text-gray-700">
                    Name: <span className="text-blue-700">{e.Name}</span>
                  </h3>
                </div>

                <div className="bg-white p-3 rounded-lg">
                  <h3 className="font-semibold text-gray-700">
                    Age: <span className="text-blue-700">{e.Age}</span>
                  </h3>
                </div>

                <div className="bg-white p-3 rounded-lg">
                  <h3 className="font-semibold text-gray-700">
                    Department: <span className="text-blue-700">{e.Department}</span>
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ArrofObj

import React, { useState } from 'react'

const Obj = () => {
  const [objdatas, setObjDatas] = useState({
    Name: 'Riyas',
    City: 'Trichy',
    Course: 'MERN',
  })

  const HandleAdd = () => {
    setObjDatas((p) => ({ ...p, Id: 2323 }))
  }

  const HandleUpdate = () => {
    setObjDatas((p) => ({ ...p, Name: 'Nathi' }))
  }

  const HandleDelete = () => {
    setObjDatas((p) => {
      const newObj = { ...p }
      delete newObj.Id
      return newObj
    })
  }

  return (
    <div className="min-h-[460px] bg-gray-100 rounded-xl flex flex-col items-center justify-center p-6">
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-md">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-blue-800 mb-6">
          Object Operations
        </h1>

        {/* Buttons */}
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

        {/* Object Data */}
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h2 className="text-lg font-bold text-blue-800">
              Name: {objdatas.Name}
            </h2>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h2 className="text-lg font-bold text-blue-800">
              City: {objdatas.City}
            </h2>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h2 className="text-lg font-bold text-blue-800">
              Course: {objdatas.Course}
            </h2>
          </div>

          {objdatas.Id && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <h2 className="text-lg font-bold text-green-800">
                Id: {objdatas.Id}
              </h2>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Obj

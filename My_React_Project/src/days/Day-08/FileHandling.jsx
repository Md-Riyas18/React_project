import React, { useState } from 'react'

const FileHandling = () => {
  const [datas, setDatas] = useState('')
  const [store, setStore] = useState([])
  const [edit, setEdit] = useState(null)

  const HandleShow = () => {
    setStore((p) => [...p, datas])
    setDatas('')
  }

  const HandleEdit = (e, i) => {
    setDatas(e)
    setEdit(i)
  }

  const handleUpdate = () => {
    setStore((p) => p.map((e, i) => (i === edit ? datas : e)))
    setDatas('')
    setEdit(null)
  }

  const HandleDelete = (index) => {
    setStore((p) => p.filter((e, i) => i !== index))
  }

  return (
    <div className="min-h-[500px] rounded-2xl bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 flex items-center justify-center p-5">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-6 sm:p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
            📄
          </div>

          <h1 className="text-3xl font-extrabold text-gray-800">
            File Handling
          </h1>

          <p className="text-gray-500 mt-2">
            Add, Edit and Delete Your Data
          </p>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Enter Your Data
          </label>

          <input
            type="text"
            value={datas}
            onChange={(e) => setDatas(e.target.value)}
            placeholder="Enter your text here..."
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition duration-200"
          />
        </div>

        {edit === null ? (
          <button
            type="button"
            onClick={HandleShow}
            className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white py-3 rounded-xl font-bold shadow-md transition duration-200"
          >
            + Add Data
          </button>
        ) : (
          <button
            type="button"
            onClick={handleUpdate}
            className="w-full bg-green-600 hover:bg-green-700 active:scale-95 text-white py-3 rounded-xl font-bold shadow-md transition duration-200"
          >
            ✓ Update Data
          </button>
        )}

        <div className="mt-9">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-gray-800">
              Display Data
            </h2>

            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
              {store.length} Items
            </span>
          </div>

          <div className="space-y-4">
            {store.map((e, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center justify-between gap-3 bg-gray-50 border border-gray-200 rounded-xl p-4 hover:shadow-md hover:border-blue-300 transition duration-200"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 shrink-0 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center font-bold">
                    {i + 1}
                  </div>

                  <h2 className="text-gray-800 font-semibold break-all">
                    {e}
                  </h2>
                </div>

                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => HandleEdit(e, i)}
                    className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => HandleDelete(i)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {store.length === 0 && (
              <div className="text-center bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl py-10">
                <div className="text-4xl mb-3">
                  📂
                </div>

                <p className="text-gray-500 font-medium">
                  No data available
                </p>

                <p className="text-gray-400 text-sm mt-1">
                  Add your first data above
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FileHandling

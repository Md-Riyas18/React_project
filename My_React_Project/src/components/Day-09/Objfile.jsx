import React, { useState } from 'react'

const Objfile = () => {
  const [objdatas, setObjDatas] = useState({
    username: '',
    userage: '',
    useremail: '',
  })

  const [arr, setArr] = useState([])
  const [edit, setEdit] = useState(null)

  const HandleType = (e) => {
    setObjDatas({
      ...objdatas,
      [e.target.name]: e.target.value,
    })
  }

  const Handledatas = (e) => {
    e.preventDefault()

    setArr((p) => [...p, objdatas])

    setObjDatas({
      username: '',
      userage: '',
      useremail: '',
    })
  }

  const HandleEdit = (e, i) => {
    setObjDatas(e)
    setEdit(i)
  }

  const HandleUpdate = () => {
    setArr((p) => [...p].map((e, i) => (i == edit ? objdatas : e)))
    setObjDatas({
      username: '',
      userage: '',
      useremail: '',
    })

    setEdit(null)
  }

  const HandleDelete = (index) => {
    setArr((p) => [...p].filter((e, i) => i !== index))
    setObjDatas({
      username: '',
      userage: '',
      useremail: '',
    })

    setEdit(null)
  }

  return (
    <div className="min-h-[500px] rounded-2xl bg-slate-50 p-4 sm:p-8">
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-800">
            User Object CRUD Form
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Add, edit, update, and delete user object records using controlled inputs.
          </p>

          <form onSubmit={Handledatas} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Name
                </label>
                <input
                  type="text"
                  name="username"
                  placeholder="Enter Name"
                  onChange={HandleType}
                  value={objdatas.username}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Age
                </label>
                <input
                  type="number"
                  name="userage"
                  placeholder="Enter Age"
                  onChange={HandleType}
                  value={objdatas.userage}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  name="useremail"
                  placeholder="Enter Email"
                  onChange={HandleType}
                  value={objdatas.useremail}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {edit == null ? (
              <input
                type="submit"
                value="Submit"
                className="w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              />
            ) : (
              <button
                type="button"
                onClick={HandleUpdate}
                className="w-full rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                Update
              </button>
            )}
          </form>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800">
              Saved Records
            </h2>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              {arr.length} {arr.length === 1 ? 'Record' : 'Records'}
            </span>
          </div>

          {arr.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white py-10 text-center text-sm text-slate-500">
              No records added yet. Submit the form above to add one.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {arr.map((e, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="space-y-1">
                    <h2 className="text-lg font-bold text-slate-800 break-words">
                      {e.username}
                    </h2>
                    <h2 className="text-sm text-slate-600">
                      Age: <span className="font-medium text-slate-800">{e.userage}</span>
                    </h2>
                    <h2 className="text-sm text-slate-600 break-all">
                      Email: <span className="font-medium text-slate-800">{e.useremail}</span>
                    </h2>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => HandleEdit(e, i)}
                      className="flex-1 rounded-lg bg-amber-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => HandleDelete(i)}
                      className="flex-1 rounded-lg bg-red-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Objfile

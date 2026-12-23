
import React, { useState } from 'react'

export const ControlledState = () => {

    const [datas, setDatas] = useState({
        username: "",
        userage: "",
        useremail: ""
    })

    const [store, setStore] = useState([])
    const [edit, setEdit] = useState(null)

    const HandleType = (e) => {
        setDatas({ ...datas, [e.target.name]: e.target.value })
    }

    const HandleAdd = (e) => {
        e.preventDefault()
        setStore((p) => [...p, datas])
        setDatas({ username: "", userage: "", useremail: "" })
    }

    const HandleEdit = (e, i) => {
        setDatas(e)
        setEdit(i)
    }

    const Handleupdate = (e) => {
        e.preventDefault()
        setStore((p) => [...p].map((e, i) => i === edit ? datas : e))
        setDatas({ username: "", userage: "", useremail: "" })
        setEdit(null)
    }

    const HandleDelete = (index) => {
        setStore((p) => [...p].filter((e, i) => i !== index))
    }

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-10">

            <div className="max-w-4xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-10">
                    <h1 className="text-3xl md:text-4xl font-bold text-blue-800">
                        User CRUD Operations
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Create, Read, Update and Delete User Details
                    </p>
                </div>

                {/* Form Section */}
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg mb-10">

                    <h2 className="text-xl font-semibold text-gray-800 mb-6">
                        {edit === null ? "Add New User" : "Update User Details"}
                    </h2>

                    <form
                        onSubmit={edit === null ? HandleAdd : Handleupdate}
                        className="space-y-5"
                    >

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                User Name
                            </label>

                            <input
                                type="text"
                                name="username"
                                onChange={HandleType}
                                value={datas.username}
                                placeholder="Enter your name"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                User Age
                            </label>

                            <input
                                type="number"
                                name="userage"
                                onChange={HandleType}
                                value={datas.userage}
                                placeholder="Enter your age"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                User Email
                            </label>

                            <input
                                type="email"
                                name="useremail"
                                onChange={HandleType}
                                value={datas.useremail}
                                placeholder="Enter your email"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            />
                        </div>

                        <button
                            type="submit"
                            className={`w-full py-3 rounded-lg text-white font-semibold transition duration-200 ${
                                edit === null
                                    ? "bg-blue-700 hover:bg-blue-800"
                                    : "bg-green-600 hover:bg-green-700"
                            }`}
                        >
                            {edit === null ? "Add User" : "Update User"}
                        </button>

                    </form>
                </div>

                {/* User List Section */}
                <div>

                    <div className="flex justify-between items-center mb-5">
                        <h2 className="text-2xl font-bold text-gray-800">
                            User Details
                        </h2>

                        <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                            Total Users: {store.length}
                        </span>
                    </div>

                    {store.length === 0 ? (

                        <div className="bg-white rounded-xl shadow p-10 text-center">
                            <h3 className="text-lg font-semibold text-gray-500">
                                No Users Found
                            </h3>
                            <p className="text-gray-400 mt-2">
                                Add your first user using the form above.
                            </p>
                        </div>

                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {store.map((e, i) => (

                                <div
                                    key={i}
                                    className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition"
                                >

                                    <div className="flex justify-between items-center mb-4">

                                        <h3 className="text-xl font-bold text-blue-800">
                                            {e.username}
                                        </h3>

                                        <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                                            User {i + 1}
                                        </span>

                                    </div>

                                    <div className="space-y-3 text-gray-600">

                                        <p>
                                            <span className="font-semibold text-gray-800">
                                                Age:
                                            </span>{" "}
                                            {e.userage}
                                        </p>

                                        <p className="break-all">
                                            <span className="font-semibold text-gray-800">
                                                Email:
                                            </span>{" "}
                                            {e.useremail}
                                        </p>

                                    </div>

                                    <div className="flex gap-3 mt-6">

                                        <button
                                            type="button"
                                            onClick={() => HandleEdit(e, i)}
                                            className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg font-medium transition"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => HandleDelete(i)}
                                            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-medium transition"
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

export default ControlledState;

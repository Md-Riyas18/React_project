import { useNavigate } from 'react-router-dom'

const Login = () => {
  const nav = useNavigate()

  return (
    <>
      <div className="min-h-[480px] flex justify-center items-center bg-gray-100 p-5 rounded-xl">
        <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">
          {/* Heading */}
          <div className="text-center mb-7">
            <h1 className="text-3xl font-bold text-blue-800">
              Student Login
            </h1>
            <p className="text-gray-500 mt-2">
              Enter your details to continue
            </p>
          </div>

          {/* Input Fields */}
          <div className="flex flex-col gap-5">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Student Name
              </label>
              <input
                type="text"
                placeholder="Enter the name"
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                UID
              </label>
              <input
                type="text"
                placeholder="Enter the UID"
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter the email"
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="button"
              className="w-full bg-blue-800 text-white font-bold py-3 rounded-lg hover:bg-blue-900 transition duration-300"
              onClick={() => nav('/day-04')}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login

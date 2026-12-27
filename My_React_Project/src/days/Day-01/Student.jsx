import React from 'react'

const Student = () => {
  return (
    <>
      <div>
        {/* Student Details Card */}
        <div className="p-5">
          <div className="w-full max-w-xs bg-gray-200 p-5 rounded-xl shadow-lg">
            <div className="border-b border-blue-400 pb-3 mb-4">
              <h1 className="text-2xl font-bold text-center text-blue-400">
                Student Details
              </h1>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-semibold">
                Bala Mugundhan
              </h2>

              <p>
                <span className="font-bold">Course:</span> MERN
              </p>

              <p>
                <span className="font-bold">Class Time:</span> 12 - 02
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Student

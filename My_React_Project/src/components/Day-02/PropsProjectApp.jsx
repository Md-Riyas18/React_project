import Navbar from './Navbar'

const PropsProjectApp = () => {
  return (
    <div className="flex flex-wrap gap-4 p-5">
      <Navbar
        title="Student Details"
        name="Name : Bala"
        course="Course: Full Stack Development"
      />

      <Navbar
        title="Class Timing"
        content="Time :12 PM to 2 PM"
      />
    </div>
  )
}

export default PropsProjectApp

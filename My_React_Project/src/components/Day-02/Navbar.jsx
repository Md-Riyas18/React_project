const Navbar = ({ title, name, course, content }) => {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-md">
      <h1 className="text-xl font-bold text-slate-800">{title}</h1>
      <p className="text-slate-600">{name}</p>
      <p className="text-slate-600">{course}</p>
      <p className="text-slate-600">{content}</p>
    </div>
  )
}

export default Navbar

import ProgramShell from '../../components/common/ProgramShell'
import Mainrouter from '../../components/Day-04/Mainrouter'

const Day04 = () => {
  return (
    <ProgramShell
      dayLabel="Day-04"
      title="Router Project App"
      componentName="Day-04/routerproject/src/App.jsx"
      description="Main App.jsx with Mainrouter Outlet layout (Home, Students, About, Contact) and Login route."
    >
      <Mainrouter />
    </ProgramShell>
  )
}

export default Day04

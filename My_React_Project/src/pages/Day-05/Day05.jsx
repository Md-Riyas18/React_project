import ProgramShell from '../../components/common/ProgramShell'
import Mainrouter from '../../components/Day-05/Mainrouter'

const Day05 = () => {
  return (
    <ProgramShell
      dayLabel="Day-05"
      title="Infotech Navigation App"
      componentName="Day-05/myapp/src/App.jsx"
      description="Main App.jsx with Navbar and Home, Contact, and About routes using useNavigate."
    >
      <Mainrouter />
    </ProgramShell>
  )
}

export default Day05

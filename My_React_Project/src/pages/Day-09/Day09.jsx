import ProgramShell from '../../components/common/ProgramShell'
import Objfile from '../../components/Day-09/Objfile'

const Day09 = () => {
  return (
    <ProgramShell
      dayLabel="Day-09"
      title="User Object CRUD Form"
      componentName="Day-09/project/src/App.jsx"
      description="Main App.jsx with controlled Name, Age, and Email CRUD form."
    >
      <Objfile />
    </ProgramShell>
  )
}

export default Day09

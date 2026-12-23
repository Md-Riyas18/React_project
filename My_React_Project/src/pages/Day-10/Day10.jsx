import ProgramShell from '../../components/common/ProgramShell'
import ControlledState  from '../../components/Day-10/ControlledState'

const Day10 = () => {
  return (
    <ProgramShell
      dayLabel="Day-10"
      title="Object CRUD Form-Pratices"
      componentName="Day-10/project/src/App.jsx"
      description="Main App.jsx with controlled Name, Age, and Email CRUD form."
    >
      <ControlledState/>
    </ProgramShell>
  )
}

export default Day10
import ProgramShell from '../../components/common/ProgramShell'
import Tasks from '../../components/Day-06/Tasks'

const Day06 = () => {
  return (
    <ProgramShell
      dayLabel="Day-06"
      title="Counter App (useState)"
      componentName="Day-06/usestate/src/App.jsx"
      description="Main App.jsx rendering Counter App with Increment, Decrement, and Reset."
    >
      <Tasks />
    </ProgramShell>
  )
}

export default Day06

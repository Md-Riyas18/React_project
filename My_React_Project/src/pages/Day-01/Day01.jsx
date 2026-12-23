import ProgramShell from '../../components/common/ProgramShell'
import Task1App from '../../components/Day-01/Task1App'

const Day01 = () => {
  return (
    <ProgramShell
      dayLabel="Day-01"
      title="React Fundamentals — Task 1"
      componentName="Day-01/task1/src/App.jsx"
      description="Main App.jsx rendering Welcome banner and Student Details card."
    >
      <Task1App />
    </ProgramShell>
  )
}

export default Day01

import ProgramShell from '../../components/common/ProgramShell'
import FileHandling from '../../components/Day-08/FileHandling'

const Day08 = () => {
  return (
    <ProgramShell
      dayLabel="Day-08"
      title="File Handling CRUD App"
      componentName="Day-08/fileupdate/src/App.jsx"
      description="Main App.jsx managing Add, Edit, Update, and Delete text items."
    >
      <FileHandling />
    </ProgramShell>
  )
}

export default Day08

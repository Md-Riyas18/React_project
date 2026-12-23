import ProgramShell from '../../components/common/ProgramShell'
import Render from '../../components/Day-07/Render'

const Day07 = () => {
  return (
    <ProgramShell
      dayLabel="Day-07"
      title="Non-Primitive Rendering App"
      componentName="Day-07/updatingphase/src/App.jsx"
      description="Main App.jsx rendering NavBar with Home, Arr, Obj, and Arr Of Obj routes."
    >
      <Render />
    </ProgramShell>
  )
}

export default Day07

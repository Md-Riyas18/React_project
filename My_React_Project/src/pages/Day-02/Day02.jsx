import ProgramShell from '../../components/common/ProgramShell'
import PropsProjectApp from '../../components/Day-02/PropsProjectApp'

const Day02 = () => {
  return (
    <ProgramShell
      dayLabel="Day-02"
      title="Props & Reusable Cards"
      componentName="Day-02/propsproject/src/App.jsx"
      description="Main App.jsx passing Student Details and Class Timing props to Navbar."
    >
      <PropsProjectApp />
    </ProgramShell>
  )
}

export default Day02

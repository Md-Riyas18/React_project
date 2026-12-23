import ProgramShell from '../../components/common/ProgramShell'
import ReactTestNotes from '../../components/Day-03/ReactTestNotes'

const Day03 = () => {
  return (
    <ProgramShell
      dayLabel="Day-03"
      title="React Test Notes & PDF"
      componentName="Day-03/React_test.pdf"
      description="Embedded React_test.pdf viewer with downloadable file and 10 transcribed Q&A notes."
    >
      <ReactTestNotes />
    </ProgramShell>
  )
}

export default Day03

import { getDayById } from '../data/daysData'
import DayProgramGrid from '../components/common/DayProgramGrid'

const Day03Links = () => {
  const day = getDayById('day-03')
  return <DayProgramGrid programs={day.programs} />
}

export default Day03Links

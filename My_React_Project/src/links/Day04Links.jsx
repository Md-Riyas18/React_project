import { getDayById } from '../data/daysData'
import DayProgramGrid from '../components/common/DayProgramGrid'

const Day04Links = () => {
  const day = getDayById('day-04')
  return <DayProgramGrid programs={day.programs} />
}

export default Day04Links

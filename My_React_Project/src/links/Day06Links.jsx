import { getDayById } from '../data/daysData'
import DayProgramGrid from '../components/common/DayProgramGrid'

const Day06Links = () => {
  const day = getDayById('day-06')
  return <DayProgramGrid programs={day.programs} />
}

export default Day06Links

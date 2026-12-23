import { getDayById } from '../data/daysData'
import DayProgramGrid from '../components/common/DayProgramGrid'

const Day10Links = () => {
  const day = getDayById('day-10')
  return <DayProgramGrid programs={day.programs} />
}

export default Day10Links

import { getDayById } from '../data/daysData'
import DayProgramGrid from '../components/common/DayProgramGrid'

const Day09Links = () => {
  const day = getDayById('day-09')
  return <DayProgramGrid programs={day.programs} />
}

export default Day09Links

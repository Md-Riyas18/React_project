import { getDayById } from '../data/daysData'
import DayProgramGrid from '../components/common/DayProgramGrid'

const Day01Links = () => {
  const day = getDayById('day-01')
  return <DayProgramGrid programs={day.programs} />
}

export default Day01Links

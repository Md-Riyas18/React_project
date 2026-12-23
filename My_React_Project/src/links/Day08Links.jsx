import { getDayById } from '../data/daysData'
import DayProgramGrid from '../components/common/DayProgramGrid'

const Day08Links = () => {
  const day = getDayById('day-08')
  return <DayProgramGrid programs={day.programs} />
}

export default Day08Links

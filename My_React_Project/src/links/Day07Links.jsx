import { getDayById } from '../data/daysData'
import DayProgramGrid from '../components/common/DayProgramGrid'

const Day07Links = () => {
  const day = getDayById('day-07')
  return <DayProgramGrid programs={day.programs} />
}

export default Day07Links

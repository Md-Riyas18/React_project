import { getDayById } from '../data/daysData'
import DayProgramGrid from '../components/common/DayProgramGrid'

const Day05Links = () => {
  const day = getDayById('day-05')
  return <DayProgramGrid programs={day.programs} />
}

export default Day05Links

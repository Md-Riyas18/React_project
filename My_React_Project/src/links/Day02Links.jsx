import { getDayById } from '../data/daysData'
import DayProgramGrid from '../components/common/DayProgramGrid'

const Day02Links = () => {
  const day = getDayById('day-02')
  return <DayProgramGrid programs={day.programs} />
}

export default Day02Links

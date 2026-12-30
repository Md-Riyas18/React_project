import DayRouter from '../../../components/DayRouter'

const MainRouter = () => {
  return (
    <DayRouter
      title="useEffect & Timers"
      subtitle="Day-12 • Counter, Interval State & Live Timer"
      links={[
        { to: '/day-12', label: 'Home', end: true },
        { to: '/day-12/counter', label: 'Counter' },
        { to: '/day-12/state', label: 'State' },
        { to: '/day-12/timer', label: 'Timer' },
      ]}
    />
  )
}

export default MainRouter

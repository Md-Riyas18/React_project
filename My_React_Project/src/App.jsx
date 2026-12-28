import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ProgramShell from './components/ProgramShell'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { DAYS_LIST } from './Cardadding/daysList'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        {/* Every day (and its nested sub-pages!) in daysList.js gets routes automatically */}
        {DAYS_LIST.map((day) => {
          const DayComponent = day.component
          return (
            <Route
              key={day.path}
              path={day.path.replace(/^\//, '')}
              element={
                <ProgramShell
                  dayLabel={day.shortLabel}
                  title={day.title}
                  componentName={day.sourceFile}
                  description={day.description}
                >
                  <DayComponent />
                </ProgramShell>
              }
            >
              {day.children?.map((child) => {
                const ChildComponent = child.component
                return child.index ? (
                  <Route key="index" index element={<ChildComponent />} />
                ) : (
                  <Route
                    key={child.path}
                    path={child.path}
                    element={<ChildComponent />}
                  />
                )
              })}
            </Route>
          )
        })}

        {/* Optional standalone routes outside a day's nested Outlet (e.g. Day-04 /login) */}
        {DAYS_LIST.flatMap((day) =>
          (day.standaloneRoutes || []).map((route) => {
            const RouteComponent = route.component
            return (
              <Route
                key={route.path}
                path={route.path}
                element={
                  <ProgramShell
                    dayLabel={day.shortLabel}
                    dayPath={day.path}
                    title={route.title}
                    componentName={route.sourceFile}
                    description={route.description}
                  >
                    <RouteComponent />
                  </ProgramShell>
                }
              />
            )
          }),
        )}

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App

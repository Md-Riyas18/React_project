import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ProgramShell from './components/ProgramShell'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { DAYS_LIST } from './Cardadding/daysList'

// Nested child pages for Day-04, Day-05, and Day-07 (multi-page router apps)
import Day04Home from './days/Day-04/Home'
import Day04Student from './days/Day-04/Student'
import Day04About from './days/Day-04/About'
import Day04Content from './days/Day-04/Content'
import Day04Login from './days/Day-04/Login'

import Day05Home from './days/Day-05/Home'
import Day05Contact from './days/Day-05/Contact'
import Day05About from './days/Day-05/About'

import Day07Home from './days/Day-07/Home'
import Day07Arr from './days/Day-07/Arr'
import Day07Obj from './days/Day-07/Obj'
import Day07ArrofObj from './days/Day-07/ArrofObj'

const NESTED_ROUTES = {
  '/day-04': (
    <>
      <Route index element={<Day04Home />} />
      <Route path="students" element={<Day04Student />} />
      <Route path="about" element={<Day04About />} />
      <Route path="contact" element={<Day04Content />} />
    </>
  ),
  '/day-05': (
    <>
      <Route index element={<Day05Home />} />
      <Route path="contact" element={<Day05Contact />} />
      <Route path="about" element={<Day05About />} />
    </>
  ),
  '/day-07': (
    <>
      <Route index element={<Day07Home />} />
      <Route path="arr" element={<Day07Arr />} />
      <Route path="obj" element={<Day07Obj />} />
      <Route path="arrofobj" element={<Day07ArrofObj />} />
    </>
    ),
  
  '/day-11': (
    <>
      <Route index element={<Day07Home />} />
      <Route path="arr" element={<Day07Arr />} />
      <Route path="obj" element={<Day07Obj />} />
      <Route path="arrofobj" element={<Day07ArrofObj />} />
    </>
  ),
}

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        {/* Every item in daysList.js automatically gets a working route! */}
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
              {NESTED_ROUTES[day.path]}
            </Route>
          )
        })}

        {/* Day-04 standalone Login route (outside Mainrouter, as in original App.jsx) */}
        <Route
          path="day-04/login"
          element={
            <ProgramShell
              dayLabel="Day-04"
              dayPath="/day-04"
              title="Student Login"
              componentName="Day-04/routerproject/src/assets/pages/Login.jsx"
              description="Standalone login route defined outside Mainrouter in original App.jsx."
            >
              <Day04Login />
            </ProgramShell>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App

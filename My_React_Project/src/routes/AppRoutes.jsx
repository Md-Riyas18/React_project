import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import ProgramShell from '../components/common/ProgramShell'

// Main Pages
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'

// Day Main Project Pages (each renders that day's App.jsx directly)
import Day01 from '../pages/Day-01/Day01'
import Day02 from '../pages/Day-02/Day02'
import Day03 from '../pages/Day-03/Day03'
import Day04 from '../pages/Day-04/Day04'
import Day05 from '../pages/Day-05/Day05'
import Day06 from '../pages/Day-06/Day06'
import Day07 from '../pages/Day-07/Day07'
import Day08 from '../pages/Day-08/Day08'
import Day09 from '../pages/Day-09/Day09'
import Day10 from '../pages/Day-10/Day10'

// Day-04 Nested Route Components (matching original Day-04/routerproject/src/App.jsx)
import Day04Home from '../components/Day-04/Home'
import Day04Student from '../components/Day-04/Student'
import Day04About from '../components/Day-04/About'
import Day04Content from '../components/Day-04/Content'
import Day04Login from '../components/Day-04/Login'

// Day-05 Nested Route Components (matching original Day-05/myapp/src/App.jsx)
import Day05Home from '../components/Day-05/Home'
import Day05Contact from '../components/Day-05/Contact'
import Day05About from '../components/Day-05/About'

// Day-07 Nested Route Components (matching original Day-07/updatingphase/src/App.jsx)
import Day07Home from '../components/Day-07/Home'
import Day07Arr from '../components/Day-07/Arr'
import Day07Obj from '../components/Day-07/Obj'
import Day07ArrofObj from '../components/Day-07/ArrofObj'


const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* Home Dashboard (3x3 Day Cards) */}
        <Route index element={<Home />} />

        {/* Day-01: task1/src/App.jsx (Welcome + Student) */}
        <Route path="day-01" element={<Day01 />} />

        {/* Day-02: propsproject/src/App.jsx */}
        <Route path="day-02" element={<Day02 />} />

        {/* Day-03: React_test.pdf Notes & Viewer */}
        <Route path="day-03" element={<Day03 />} />

        {/* Day-04: routerproject/src/App.jsx (Mainrouter + Outlet routes, plus standalone /login) */}
        <Route path="day-04" element={<Day04 />}>
          <Route index element={<Day04Home />} />
          <Route path="students" element={<Day04Student />} />
          <Route path="about" element={<Day04About />} />
          <Route path="contact" element={<Day04Content />} />
        </Route>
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

        {/* Day-05: myapp/src/App.jsx (Infotech Mainrouter + routes) */}
        <Route path="day-05" element={<Day05 />}>
          <Route index element={<Day05Home />} />
          <Route path="contact" element={<Day05Contact />} />
          <Route path="about" element={<Day05About />} />
        </Route>

        {/* Day-06: usestate/src/App.jsx (Counter App) */}
        <Route path="day-06" element={<Day06 />} />

        {/* Day-07: updatingphase/src/App.jsx (Render + NavBar + routes) */}
        <Route path="day-07" element={<Day07 />}>
          <Route index element={<Day07Home />} />
          <Route path="arr" element={<Day07Arr />} />
          <Route path="obj" element={<Day07Obj />} />
          <Route path="arrofobj" element={<Day07ArrofObj />} />
        </Route>

        {/* Day-08: fileupdate/src/App.jsx (FileHandling) */}
        <Route path="day-08" element={<Day08 />} />

        {/* Day-09: project/src/App.jsx (Objfile) */}
              <Route path="day-09" element={<Day09 />} />
              
              <Route path="day-10" element={<Day10/>} />

        {/* 404 Catch-All Route */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes

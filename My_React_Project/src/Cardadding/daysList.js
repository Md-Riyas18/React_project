import Day01App from '../days/Day-01/Task1App'
import Day02App from '../days/Day-02/PropsProjectApp'
import Day03App from '../days/Day-03/ReactTestNotes'

import Day04Mainrouter from '../days/Day-04/Mainrouter'
import Day04Home from '../days/Day-04/Home'
import Day04Student from '../days/Day-04/Student'
import Day04About from '../days/Day-04/About'
import Day04Content from '../days/Day-04/Content'
import Day04Login from '../days/Day-04/Login'

import Day05Mainrouter from '../days/Day-05/Mainrouter'
import Day05Home from '../days/Day-05/Home'
import Day05Contact from '../days/Day-05/Contact'
import Day05About from '../days/Day-05/About'

import Day06App from '../days/Day-06/Tasks'

import Day07Render from '../days/Day-07/Render'
import Day07Home from '../days/Day-07/Home'
import Day07Arr from '../days/Day-07/Arr'
import Day07Obj from '../days/Day-07/Obj'
import Day07ArrofObj from '../days/Day-07/ArrofObj'

import Day08App from '../days/Day-08/FileHandling'
import Day09App from '../days/Day-09/Objfile'
import Day10App from '../days/Day-10/ControlledState'

import Day11MainRouter from '../days/Day-11/router/MainRouter'
import Day11Home from '../days/Day-11/files/Home'
import Day11Register from '../days/Day-11/files/LocalStorage'
import Day11Login from '../days/Day-11/files/Login'
import Day11Dashboard from '../days/Day-11/files/Dashboard'

import Day12MainRouter from '../days/Day-12/router/MainRouter'
import Day12Home from '../days/Day-12/Home'
import Day12Counter from '../days/Day-12/Counter'
import Day12State from '../days/Day-12/State'
import Day12Timer from '../days/Day-12/Timer'

/**
 * ⭐ ALL YOUR DAYS IN ONE SIMPLE LIST — NO NEED TO EDIT App.jsx!
 *
 * 1) Single-page Day (Day-12):
 *    {
 *      dayNumber: 'DAY - 12',
 *      shortLabel: 'Day-12',
 *      path: '/day-12',
 *      title: 'My New Project',
 *      description: 'Short description.',
 *      icon: 'zap',
 *      badgeLabel: 'App.jsx',
 *      sourceFile: 'Day-12/MyApp.jsx',
 *      component: Day12App,
 *    }
 *
 * 2) Multi-page Day with sub-routes (use reusable <DayRouter />!):
 *    {
 *      dayNumber: 'DAY - 12',
 *      shortLabel: 'Day-12',
 *      path: '/day-12',
 *      title: 'My Multi-Page App',
 *      description: 'Short description.',
 *      icon: 'route',
 *      badgeLabel: 'App.jsx',
 *      sourceFile: 'Day-12/router/MainRouter.jsx',
 *      component: Day12MainRouter,
 *      children: [
 *        { index: true, component: Day12Home },
 *        { path: 'about', component: Day12About },
 *        { path: 'contact', component: Day12Contact },
 *      ],
 *    }
 */
export const DAYS_LIST = [
  {
    dayNumber: 'DAY - 01',
    shortLabel: 'Day-01',
    path: '/day-01',
    title: 'React Fundamentals',
    description: 'Main App.jsx rendering Welcome banner and Student Details card.',
    icon: 'blocks',
    badgeLabel: 'App.jsx',
    sourceFile: 'Day-01/task1/src/App.jsx',
    component: Day01App,
  },
  {
    dayNumber: 'DAY - 02',
    shortLabel: 'Day-02',
    path: '/day-02',
    title: 'Props & Reusable Cards',
    description: 'Main App.jsx passing Student Details and Class Timing props to Navbar.',
    icon: 'layers',
    badgeLabel: 'App.jsx',
    sourceFile: 'Day-02/propsproject/src/App.jsx',
    component: Day02App,
  },
  {
    dayNumber: 'DAY - 03',
    shortLabel: 'Day-03',
    path: '/day-03',
    title: 'React Test & Study Notes',
    description: 'Embedded React_test.pdf viewer with downloadable file and 10 transcribed Q&A notes.',
    icon: 'file',
    badgeLabel: 'PDF Notes',
    sourceFile: 'Day-03/React_test.pdf',
    component: Day03App,
  },
  {
    dayNumber: 'DAY - 04',
    shortLabel: 'Day-04',
    path: '/day-04',
    title: 'React Router & Outlet',
    description: 'Main App.jsx with Mainrouter Outlet layout (Home, Students, About, Contact) and Login route.',
    icon: 'route',
    badgeLabel: 'App.jsx',
    sourceFile: 'Day-04/routerproject/src/App.jsx',
    component: Day04Mainrouter,
    children: [
      { index: true, component: Day04Home },
      { path: 'students', component: Day04Student },
      { path: 'about', component: Day04About },
      { path: 'contact', component: Day04Content },
    ],
    standaloneRoutes: [
      {
        path: 'day-04/login',
        title: 'Student Login',
        sourceFile: 'Day-04/routerproject/src/assets/pages/Login.jsx',
        description: 'Standalone login route defined outside Mainrouter in original App.jsx.',
        component: Day04Login,
      },
    ],
  },
  {
    dayNumber: 'DAY - 05',
    shortLabel: 'Day-05',
    path: '/day-05',
    title: 'Multi-Page Navigation',
    description: 'Main App.jsx with Navbar and Home, Contact, and About routes using useNavigate.',
    icon: 'compass',
    badgeLabel: 'App.jsx',
    sourceFile: 'Day-05/myapp/src/App.jsx',
    component: Day05Mainrouter,
    children: [
      { index: true, component: Day05Home },
      { path: 'contact', component: Day05Contact },
      { path: 'about', component: Day05About },
    ],
  },
  {
    dayNumber: 'DAY - 06',
    shortLabel: 'Day-06',
    path: '/day-06',
    title: 'useState Hook',
    description: 'Main App.jsx rendering Counter App with Increment, Decrement, and Reset.',
    icon: 'zap',
    badgeLabel: 'App.jsx',
    sourceFile: 'Day-06/usestate/src/App.jsx',
    component: Day06App,
  },
  {
    dayNumber: 'DAY - 07',
    shortLabel: 'Day-07',
    path: '/day-07',
    title: 'Non-Primitive State',
    description: 'Main App.jsx rendering NavBar with Home, Arr, Obj, and Arr Of Obj routes.',
    icon: 'database',
    badgeLabel: 'App.jsx',
    sourceFile: 'Day-07/updatingphase/src/App.jsx',
    component: Day07Render,
    children: [
      { index: true, component: Day07Home },
      { path: 'arr', component: Day07Arr },
      { path: 'obj', component: Day07Obj },
      { path: 'arrofobj', component: Day07ArrofObj },
    ],
  },
  {
    dayNumber: 'DAY - 08',
    shortLabel: 'Day-08',
    path: '/day-08',
    title: 'CRUD File Handling',
    description: 'Main App.jsx managing Add, Edit, Update, and Delete text items.',
    icon: 'folder',
    badgeLabel: 'App.jsx',
    sourceFile: 'Day-08/fileupdate/src/App.jsx',
    component: Day08App,
  },
  {
    dayNumber: 'DAY - 09',
    shortLabel: 'Day-09',
    path: '/day-09',
    title: 'Object Form CRUD',
    description: 'Main App.jsx with controlled Name, Age, and Email CRUD form.',
    icon: 'clipboard',
    badgeLabel: 'App.jsx',
    sourceFile: 'Day-09/project/src/App.jsx',
    component: Day09App,
  },
  {
    dayNumber: 'DAY - 10',
    shortLabel: 'Day-10',
    path: '/day-10',
    title: 'CRUD Operations Practice',
    description: 'Main App.jsx with controlled Name, Age, and Email CRUD form.',
    icon: 'clipboard',
    badgeLabel: 'App.jsx',
    sourceFile: 'Day-10/project/src/App.jsx',
    component: Day10App,
  },
  {
    dayNumber: 'DAY - 11',
    shortLabel: 'Day-11',
    path: '/day-11',
    title: 'Auth Local Storage',
    description: 'Register, Login, and Dashboard authentication flow using browser localStorage.',
    icon: 'clipboard',
    badgeLabel: 'App.jsx',
    sourceFile: 'Day-11/router/MainRouter.jsx',
    component: Day11MainRouter,
    children: [
      { index: true, component: Day11Home },
      { path: 'register', component: Day11Register },
      { path: 'login', component: Day11Login },
      { path: 'dashboard', component: Day11Dashboard },
    ],
    },
  
  {
    dayNumber: 'DAY - 12',
    shortLabel: 'Day-12',
    path: '/day-12',
    title: 'useEffect & Timers',
    description: 'Nested router practice with Home, Counter, Interval State, and Live Timer pages.',
    icon: 'zap',
    badgeLabel: 'App.jsx',
    sourceFile: 'Day-12/router/MainRouter.jsx',
    component: Day12MainRouter,
    children: [
      { index: true, component: Day12Home },
      { path: 'counter', component: Day12Counter },
      { path: 'state', component: Day12State },
      { path: 'timer', component: Day12Timer },
    ],
  },
]

import Day01App from '../days/Day-01/Task1App'
import Day02App from '../days/Day-02/PropsProjectApp'
import Day03App from '../days/Day-03/ReactTestNotes'
import Day04Mainrouter from '../days/Day-04/Mainrouter'
import Day05Mainrouter from '../days/Day-05/Mainrouter'
import Day06App from '../days/Day-06/Tasks'
import Day07Render from '../days/Day-07/Render'
import Day08App from '../days/Day-08/FileHandling'
import Day09App from '../days/Day-09/Objfile'
import Day10App from '../days/Day-10/ControlledState'
import Day11 from '../days/Day-11/file/LocalStorage'

/**
 * ⭐ ALL YOUR DAYS IN ONE SIMPLE LIST!
 *
 * To add a NEW card (for example DAY - 11):
 *   1. Create your component file:  src/days/Day-11/MyApp.jsx
 *   2. Import it at the top:       import Day11App from './days/Day-11/MyApp'
 *   3. Add ONE object below:
 *
 *      {
 *        dayNumber: 'DAY - 11',
 *        shortLabel: 'Day-11',
 *        path: '/day-11',
 *        title: 'My New Project',
 *        description: 'Short description of Day-11.',
 *        icon: 'zap', // blocks | layers | file | route | compass | zap | database | folder | clipboard
 *        badgeLabel: 'App.jsx',
 *        sourceFile: 'Day-11/MyApp.jsx',
 *        component: Day11App,
 *      },
 *
 *   That's it! The Home card AND the route /day-11 work automatically!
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
    title: 'Auth Local Storage ',
    description: 'Main App.js with Login and Register using Email and Password',
    icon: 'clipboard',
    badgeLabel: 'App.jsx',
    sourceFile: 'Day-11/project/src/App.jsx',
    component: Day11,
  },
]

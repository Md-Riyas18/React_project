import { useState } from 'react'

const REACT_TEST_NOTES = [
  {
    number: 1,
    question: 'What is React, and why do we use it to build UIs?',
    points: [
      'React is a JavaScript library created by Meta.',
      'It uses reusable components that can be used anywhere.',
      'It uses a Virtual DOM process for efficient updates.',
      'React makes it easier to build fast, interactive, and dynamic web applications.',
    ],
  },
  {
    number: 2,
    question: 'What is JSX?',
    points: [
      'JSX stands for JavaScript XML.',
      'It allows us to write HTML-like code inside JavaScript.',
      'JSX makes React code easier to read and understand.',
      'We use curly braces { } to display JavaScript variables/expressions inside JSX.',
    ],
  },
  {
    number: 3,
    question: 'What is a React Component?',
    points: [
      'A component is a reusable piece of UI in React.',
      'Functional components are JavaScript functions that return JSX.',
      'Class components are JavaScript classes that extend React.Component.',
      'Functional components use hooks like useState and useEffect.',
      'Class components use lifecycle methods and this.state to manage state.',
    ],
  },
  {
    number: 4,
    question: 'What is the difference between Default Export and Named Export?',
    points: [
      'Default export allows exporting one main value from a file.',
      'Named export allows exporting multiple values from a file.',
      'Default exports can be imported using any valid name.',
      'Named exports must be imported using the same exported name.',
      'Default imports do not require curly braces, while named imports do.',
    ],
  },
  {
    number: 5,
    question: 'What are Props?',
    points: [
      'Props stands for Properties.',
      'Props are used to pass data from a parent component to a child component.',
      'Props are read-only and should not be modified by the child.',
      'We can pass strings, numbers, arrays, objects, and functions as props.',
      'We access props inside the child using the props parameter or destructuring.',
    ],
  },
  {
    number: 6,
    question: 'What is props.children?',
    points: [
      'props.children is a special prop in React.',
      'It contains the content written between the opening and closing component tags.',
      'It allows passing different content into the same component wrapper.',
      'It helps create reusable wrapper/layout components.',
    ],
  },
  {
    number: 7,
    question: 'Difference between Props and State',
    points: [
      'Props pass data from parent to child; State manages data inside a component.',
      'Props are read-only; State can be updated.',
      'Props are controlled by the parent component; State is managed by the component itself.',
    ],
  },
  {
    number: 8,
    question: 'How would you render a list?',
    points: [
      'map() is a JavaScript array method used to loop through an array and return a new array.',
      'In React, we use map() to display multiple components dynamically.',
      'Each object item in the list can contain properties such as name, rate, etc.',
    ],
  },
  {
    number: 9,
    question: 'Why does React need key?',
    points: [
      'Keys help React identify each element in a list.',
      'Keys help React track which items are added, removed, or updated.',
      'Each key should be unique among its siblings.',
      'Using array index as a key can cause incorrect UI updates when items are added, removed, or reordered.',
    ],
  },
  {
    number: 10,
    question: 'What is a Wrapper Component?',
    points: [
      'A wrapper component receives another component through props.children.',
      'When a wrapper’s state changes, React normally re-renders the wrapper.',
      'When the parent creates the child element and passes it into the wrapper via children, it can help avoid unnecessary child re-renders (though it is not a guarantee against all re-renders).',
    ],
  },
]

const ReactTestNotes = () => {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="space-y-6">
      {/* Header / Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            React_test.pdf — Handwritten Assessment & Study Notes
          </h2>
          <p className="text-sm text-slate-500">
            4-page PDF from Day-03 covering 10 core React theory questions.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/assets/Day-03/React_test.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Open PDF in New Tab
          </a>
          <a
            href="/assets/Day-03/React_test.pdf"
            download="React_test.pdf"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Download PDF
          </a>
        </div>
      </div>

      {/* Embedded PDF Viewer */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700">
          Embedded Document Preview
        </div>
        <iframe
          src="/assets/Day-03/React_test.pdf"
          title="Day-03 React Test PDF"
          className="h-[460px] w-full"
        />
      </div>

      {/* Transcribed Study Notes Accordion */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-slate-800">
          Transcribed Q&amp;A Notes (10 Questions)
        </h3>
        {REACT_TEST_NOTES.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div
              key={item.number}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
              >
                <span className="font-semibold text-slate-800">
                  <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                    {item.number}
                  </span>
                  {item.question}
                </span>
                <span className="shrink-0 text-sm font-bold text-blue-600">
                  {isOpen ? 'Hide' : 'Show'}
                </span>
              </button>
              {isOpen && (
                <ul className="space-y-2 border-t border-slate-100 bg-slate-50 px-6 py-4 text-sm text-slate-700 list-disc list-inside">
                  {item.points.map((point, pIdx) => (
                    <li key={pIdx}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ReactTestNotes

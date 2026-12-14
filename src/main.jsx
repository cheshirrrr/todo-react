import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// eslint-disable-next-line react-refresh/only-export-components
const DATA = [
  { id: "todo-0", name: "Eat", completed: true, priority: "high" },
  { id: "todo-1", name: "Sleep", completed: false, priority: "medium" },
  { id: "todo-2", name: "Repeat", completed: false, priority: "low" },
];

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App tasks={DATA} />
  </React.StrictMode>,
)
